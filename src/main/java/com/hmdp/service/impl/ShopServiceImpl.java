package com.hmdp.service.impl;

import cn.hutool.core.util.StrUtil;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.hmdp.dto.Result;
import com.hmdp.entity.Shop;
import com.hmdp.mapper.ShopMapper;
import com.hmdp.mq.RocketMQProducerConfig;
import com.hmdp.service.IShopService;
import com.hmdp.utils.CacheClient;
import com.hmdp.utils.LocalCacheManager;
import com.hmdp.utils.SystemConstants;
import lombok.extern.slf4j.Slf4j;
import org.apache.rocketmq.client.producer.DefaultMQProducer;
import org.apache.rocketmq.common.message.Message;
import org.springframework.data.geo.Distance;
import org.springframework.data.geo.GeoResult;
import org.springframework.data.geo.GeoResults;
import org.springframework.data.redis.connection.RedisGeoCommands;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.domain.geo.GeoReference;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.Resource;
import java.util.*;
import java.util.concurrent.TimeUnit;

import static com.hmdp.utils.RedisConstants.*;

/**
 * <p>
 *  服务实现类
 * </p>
 *
 * @author 虎哥
 * @since 2021-12-22
 */
@Slf4j
@Service
public class ShopServiceImpl extends ServiceImpl<ShopMapper, Shop> implements IShopService {


    @Resource
    private StringRedisTemplate stringRedisTemplate;

    @Resource
    private CacheClient cacheClient;

    @Resource
    private LocalCacheManager localCacheManager;

    @Resource
    private DefaultMQProducer cacheInvalidateProducer;

    @Override
    public Result queryById(Long id) {
        // 1.L1本地Caffeine缓存命中则直接返回，避免跨网络访问Redis
        Shop shop = localCacheManager.getShop(id);
        String cacheLevel = "L1-caffeine";
        if (shop == null) {
            // 2.L2 Redis缓存（空值缓存防穿透），回源后写入L1
            shop = cacheClient
                    .queryWithPassThrough(CACHE_SHOP_KEY, id, Shop.class, this::getById, CACHE_SHOP_TTL, TimeUnit.MINUTES);
            cacheLevel = "L2-redis";
            if (shop != null) {
                localCacheManager.putShop(id, shop);
            }
        }
        log.debug("商户查询命中缓存层级：{}，shopId={}", cacheLevel, id);

        if (shop == null) {
            return Result.fail("店铺不存在！");
        }
        // 3.返回
        return Result.ok(shop);
    }

    @Override
    public Result update(Shop shop) {
        Long id = shop.getId();
        if (id == null) {
            return Result.fail("店铺id不能为空");
        }
        // 1.更新数据库。业务上是单行更新，单条语句自带原子性（自动提交），
        //   保证"先提交数据库、再删缓存"的顺序，避免事务未提交时其他请求回源旧数据重新缓存
        updateById(shop);
        // 2.删除Redis缓存；失败则进入重试队列，由定时任务退避重试（最终一致性补偿）
        try {
            stringRedisTemplate.delete(CACHE_SHOP_KEY + id);
        } catch (Exception e) {
            stringRedisTemplate.opsForZSet().add(CACHE_DELETE_RETRY_KEY, CACHE_SHOP_KEY + id, System.currentTimeMillis());
            log.warn("Redis商户缓存删除失败，已加入重试队列，shopId={}", id, e);
        }
        // 3.发送RocketMQ广播，通知集群内所有节点（含本节点）失效本地Caffeine缓存；
        //   发送失败的兜底是本地缓存30s短TTL自然过期
        try {
            Message message = RocketMQProducerConfig.buildInvalidateMessage(
                    RocketMQProducerConfig.TAG_SHOP, id.toString());
            cacheInvalidateProducer.send(message);
        } catch (Exception e) {
            log.warn("本地缓存失效广播发送失败，等待本地缓存短TTL自然过期兜底，shopId={}", id, e);
        }
        return Result.ok();
    }

    @Override
    public Result queryShopByType(Integer typeId, Integer current, Double x, Double y) {
        // 1.判断是否需要根据坐标查询
        if (x == null || y == null) {
            // 不需要坐标查询，按数据库查询
            Page<Shop> page = query()
                    .eq("type_id", typeId)
                    .page(new Page<>(current, SystemConstants.DEFAULT_PAGE_SIZE));
            // 返回数据
            return Result.ok(page.getRecords());
        }

        // 2.计算分页参数
        int from = (current - 1) * SystemConstants.DEFAULT_PAGE_SIZE;
        int end = current * SystemConstants.DEFAULT_PAGE_SIZE;

        // 3.查询redis、按照距离排序、分页。结果：shopId、distance
        String key = SHOP_GEO_KEY + typeId;
        GeoResults<RedisGeoCommands.GeoLocation<String>> results = stringRedisTemplate.opsForGeo() // GEOSEARCH key BYLONLAT x y BYRADIUS 10 WITHDISTANCE
                .search(
                        key,
                        GeoReference.fromCoordinate(x, y),
                        new Distance(5000),
                        RedisGeoCommands.GeoSearchCommandArgs.newGeoSearchArgs().includeDistance().limit(end)
                );
        // 4.解析出id
        if (results == null) {
            return Result.ok(Collections.emptyList());
        }
        List<GeoResult<RedisGeoCommands.GeoLocation<String>>> list = results.getContent();
        if (list.size() <= from) {
            // 没有下一页了，结束
            return Result.ok(Collections.emptyList());
        }
        // 4.1.截取 from ~ end的部分
        List<Long> ids = new ArrayList<>(list.size());
        Map<String, Distance> distanceMap = new HashMap<>(list.size());
        list.stream().skip(from).forEach(result -> {
            // 4.2.获取店铺id
            String shopIdStr = result.getContent().getName();
            ids.add(Long.valueOf(shopIdStr));
            // 4.3.获取距离
            Distance distance = result.getDistance();
            distanceMap.put(shopIdStr, distance);
        });
        // 5.根据id查询Shop
        String idStr = StrUtil.join(",", ids);
        List<Shop> shops = query().in("id", ids).last("ORDER BY FIELD(id," + idStr + ")").list();
        for (Shop shop : shops) {
            shop.setDistance(distanceMap.get(shop.getId().toString()).getValue());
        }
        // 6.返回
        return Result.ok(shops);
    }
}
