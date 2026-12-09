package com.hmdp.mq;

import org.apache.rocketmq.client.producer.DefaultMQProducer;
import org.apache.rocketmq.common.message.Message;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * <p>
 * RocketMQ 生产者配置：用于缓存失效广播
 * </p>
 */
@Slf4j
@Configuration
public class RocketMQProducerConfig {

    public static final String CACHE_INVALIDATE_TOPIC = "cache-invalidate-topic";
    public static final String TAG_SHOP = "shop";

    @Value("${rocketmq.name-server}")
    private String nameServer;

    /**
     * 缓存失效广播生产者；destroyMethod保证应用关闭时优雅释放客户端资源
     */
    @Bean(destroyMethod = "shutdown")
    public DefaultMQProducer cacheInvalidateProducer() throws Exception {
        DefaultMQProducer producer = new DefaultMQProducer("cache-invalidate-producer-group");
        producer.setNamesrvAddr(nameServer);
        // 同步发送前重试1次，广播场景消息丢失的兜底是本地缓存TTL自然过期
        producer.setRetryTimesWhenSendFailed(1);
        producer.setSendMsgTimeout(3000);
        producer.start();
        log.info("RocketMQ 生产者启动完成，nameServer={}", nameServer);
        return producer;
    }

    /**
     * 便捷构造缓存失效广播消息，消息体为业务主键字符串
     */
    public static Message buildInvalidateMessage(String tag, String bizKey) {
        return new Message(CACHE_INVALIDATE_TOPIC, tag, bizKey.getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
