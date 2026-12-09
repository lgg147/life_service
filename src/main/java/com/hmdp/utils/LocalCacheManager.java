package com.hmdp.utils;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import com.hmdp.entity.Shop;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.time.Duration;

/**
 * <p>
 * 商户 L1 本地缓存管理器（Caffeine）
 * </p>
 * <p>
 * 构成 L1 Caffeine（短TTL）+ L2 Redis（空值缓存防穿透）+ MySQL 的两级缓存结构：
 * 本地命中时避免跨网络访问 Redis，热点商户读取开销从"一次Redis网络往返"降为"一次JVM内存读取"。
 * 一致性由两层保障：短TTL自然过期兜底 + 商户更新时通过RocketMQ广播通知所有节点失效本地缓存。
 * </p>
 */
@Slf4j
@Component
public class LocalCacheManager {

    /**
     * 本地缓存短TTL：即使广播失效失败，最多30秒后自然过期，不一致窗口可控
     */
    private static final Duration LOCAL_TTL = Duration.ofSeconds(30);

    private final Cache<Long, Shop> shopCache = Caffeine.newBuilder()
            .maximumSize(10_000)
            .expireAfterWrite(LOCAL_TTL)
            .build();

    public Shop getShop(Long id) {
        return shopCache.getIfPresent(id);
    }

    /**
     * 仅缓存有效数据（null交给Redis空值缓存层防穿透），避免无效数据挤占本地缓存
     */
    public void putShop(Long id, Shop shop) {
        if (id == null || shop == null) {
            return;
        }
        shopCache.put(id, shop);
    }

    public void invalidateShop(Long id) {
        Shop invalid = shopCache.asMap().remove(id);
        if (invalid != null) {
            log.debug("本地Caffeine缓存已失效，shopId={}", id);
        }
    }

    public long estimatedSize() {
        return shopCache.estimatedSize();
    }
}
