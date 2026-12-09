package com.hmdp.task;

import com.hmdp.utils.LocalCacheManager;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import javax.annotation.Resource;
import java.util.Set;

/**
 * <p>
 * 缓存删除失败重试任务（缓存一致性补偿）
 * </p>
 * <p>
 * 商户更新流程中删除Redis缓存失败时，key会进入重试ZSet（score=失败时间戳）；
 * 本任务周期性重试删除，只处理失败超过5秒的key（退避，避免与写操作竞争），
 * 删除成功后从队列移除。这是"先提交数据库、再删缓存"策略失败场景下的最终一致性补偿。
 * </p>
 */
@Slf4j
@Component
public class CacheRetryTask {

    /**
     * 退避间隔：失败5秒后才重试，避免与正在进行的写操作竞争
     */
    private static final long RETRY_BACKOFF_MS = 5_000L;

    @Resource
    private StringRedisTemplate stringRedisTemplate;
    @Resource
    private LocalCacheManager localCacheManager;

    @Scheduled(fixedDelay = 10_000L, initialDelay = 30_000L)
    public void retryDelete() {
        long threshold = System.currentTimeMillis() - RETRY_BACKOFF_MS;
        Set<String> keys = stringRedisTemplate.opsForZSet()
                .rangeByScore("cache:delete:retry", 0, threshold);
        if (keys == null || keys.isEmpty()) {
            return;
        }
        for (String key : keys) {
            try {
                stringRedisTemplate.delete(key);
                // 本地缓存也一并失效，防止该节点仍持有旧值
                if (key.startsWith("cache:shop:")) {
                    localCacheManager.invalidateShop(Long.valueOf(key.substring("cache:shop:".length())));
                }
                stringRedisTemplate.opsForZSet().remove("cache:delete:retry", key);
                log.info("缓存删除重试成功，key={}", key);
            } catch (Exception e) {
                log.warn("缓存删除重试仍失败，key={}", key, e);
            }
        }
    }
}
