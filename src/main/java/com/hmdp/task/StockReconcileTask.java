package com.hmdp.task;

import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.hmdp.entity.SeckillVoucher;
import com.hmdp.entity.StockCompensation;
import com.hmdp.entity.VoucherOrder;
import com.hmdp.mapper.StockCompensationMapper;
import com.hmdp.service.ISeckillVoucherService;
import com.hmdp.service.IVoucherOrderService;
import com.hmdp.utils.RedisConstants;
import com.hmdp.utils.RedisIdWorker;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ClassPathResource;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.data.domain.Range;
import org.springframework.data.redis.connection.stream.MapRecord;
import org.springframework.data.redis.connection.stream.PendingMessages;
import org.springframework.data.redis.connection.stream.RecordId;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import javax.annotation.Resource;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * <p>
 * 秒杀库存对账与幂等补偿任务（少卖治理）
 * </p>
 * <p>
 * 核心思路：秒杀链路为"Lua 原子预扣 Redis 库存并写入订单事件 → 消费者异步落库"，
 * 事件授予（Redis 扣减）与订单落库（MySQL 写入）无法用同一个事务保证，存在中间态。
 * 消费失败、事务回滚、消息丢失都会造成"Redis 库存已扣、MySQL 订单不存在"的少卖问题，
 * 库存被永久占用。本任务按订单号逐条比对流中已授予事件与数据库订单，找出确认无法落库的
 * 订单，先写入唯一补偿流水（order_id 唯一索引兜底），再通过 Lua 脚本原子完成幂等占位、
 * 撤销用户资格、回补 Redis 库存，防止补偿重复执行导致超额回补（超卖）。
 * </p>
 */
@Slf4j
@Component
public class StockReconcileTask {

    /**
     * 确认丢失容忍窗口：订单事件早于该时间且仍未落库，才认定为"确认无法落库"，
     * 避免把消费在途的正常订单误判为丢失而提前回补库存
     */
    private static final long CONFIRM_LOST_AGE_MS = 5 * 60 * 1000L;

    private static final DefaultRedisScript<Long> RELEASE_SCRIPT;
    static {
        RELEASE_SCRIPT = new DefaultRedisScript<>();
        RELEASE_SCRIPT.setLocation(new ClassPathResource("stock_release.lua"));
        RELEASE_SCRIPT.setResultType(Long.class);
    }

    @Resource
    private ISeckillVoucherService seckillVoucherService;
    @Resource
    private IVoucherOrderService voucherOrderService;
    @Resource
    private StockCompensationMapper compensationMapper;
    @Resource
    private StringRedisTemplate stringRedisTemplate;
    @Resource
    private RedisIdWorker redisIdWorker;

    @Scheduled(fixedDelay = 60_000L, initialDelay = 60_000L)
    public void reconcile() {
        List<SeckillVoucher> vouchers = seckillVoucherService.list();
        for (SeckillVoucher sv : vouchers) {
            try {
                reconcileVoucher(sv.getVoucherId());
            } catch (Exception e) {
                log.error("库存对账任务异常，voucherId={}", sv.getVoucherId(), e);
            }
        }
    }

    private void reconcileVoucher(Long voucherId) {
        // 1.读取流中全部已授予的订单事件（XRANGE 从头读取）
        List<MapRecord<String, Object, Object>> records = stringRedisTemplate.opsForStream()
                .range(RedisConstants.STREAM_ORDER_KEY, Range.closed("-", "+"));
        // 2.查询数据库中该券已成功落库的订单id集合
        Set<Long> landedIds = new HashSet<>();
        List<VoucherOrder> orders = voucherOrderService.list(new QueryWrapper<VoucherOrder>()
                .eq("voucher_id", voucherId));
        for (VoucherOrder order : orders) {
            landedIds.add(order.getId());
        }
        // 3.查询消费组 Pending 消息，仍在重试中的事件不算丢失，不做补偿
        PendingMessages pendingMessages = stringRedisTemplate.opsForStream()
                .pending(RedisConstants.STREAM_ORDER_KEY, "g1", Range.unbounded(), 10_000L);
        Set<String> pendingIds = new HashSet<>();
        pendingMessages.forEach(pm -> pendingIds.add(pm.getId().getValue()));
        // 4.逐条比对：未落库 + 非Pending + 超过容忍窗口 → 确认丢失，执行补偿
        long nowMs = System.currentTimeMillis();
        int grantedCount = 0;
        int missingCount = 0;
        if (records != null) {
            for (MapRecord<String, Object, Object> record : records) {
                Map<Object, Object> value = record.getValue();
                if (!voucherId.toString().equals(value.get("voucherId"))) {
                    continue;
                }
                grantedCount++;
                Long orderId = Long.valueOf((String) value.get("id"));
                if (landedIds.contains(orderId) || pendingIds.contains(record.getId().getValue())) {
                    continue;
                }
                long entryAgeMs = nowMs - parseEntryTimestampMs(record.getId());
                if (entryAgeMs < CONFIRM_LOST_AGE_MS) {
                    continue;
                }
                Long userId = Long.valueOf((String) value.get("userId"));
                log.warn("发现确认无法落库的订单事件，执行库存补偿，orderId={}, voucherId={}, userId={}",
                        orderId, voucherId, userId);
                releaseStock(voucherId, userId, orderId);
                missingCount++;
            }
        }
        // 对账结果摘要：授予数、落库数、Pending数、本次补偿数，可作为监控指标上报
        log.info("库存对账完成，voucherId={}, granted={}, landed={}, pending={}, compensated={}",
                voucherId, grantedCount, landedIds.size(), pendingIds.size(), missingCount);
    }

    /**
     * 幂等释放库存：先插入唯一补偿流水（order_id 唯一索引兜底，重复对账直接跳过），
     * 再通过 Lua 脚本原子完成 SETNX 幂等占位、撤销用户资格、回补 Redis 库存
     */
    private void releaseStock(Long voucherId, Long userId, Long orderId) {
        StockCompensation compensation = new StockCompensation()
                .setId(redisIdWorker.nextId("compensation"))
                .setOrderId(orderId)
                .setVoucherId(voucherId)
                .setUserId(userId)
                .setStatus(0);
        try {
            compensationMapper.insert(compensation);
        } catch (DuplicateKeyException e) {
            log.info("补偿流水已存在，幂等跳过本次补偿，orderId={}", orderId);
            return;
        }
        // Lua 原子执行：SETNX 占位成功才允许 SREM 资格 + INCRBY 回补，保证补偿幂等
        Long released = stringRedisTemplate.execute(
                RELEASE_SCRIPT,
                Arrays.asList(
                        RedisConstants.COMPENSATION_RELEASED_KEY + orderId,
                        RedisConstants.SECKILL_STOCK_KEY + voucherId,
                        RedisConstants.SECKILL_ORDER_KEY + voucherId),
                userId.toString());
        if (released != null && released == 1L) {
            compensation.setStatus(1);
            compensationMapper.updateById(compensation);
            log.info("库存补偿完成，orderId={}, voucherId={}", orderId, voucherId);
        } else {
            log.warn("库存释放被幂等占位拦截，可能此前已完成补偿，orderId={}", orderId);
        }
    }

    /**
     * Stream 条目 ID 形如 "{毫秒时间戳}-{序号}"，取毫秒部分计算事件年龄
     */
    private long parseEntryTimestampMs(RecordId recordId) {
        return Long.parseLong(recordId.getValue().split("-")[0]);
    }
}
