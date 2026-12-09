package com.hmdp.mq;

import com.hmdp.utils.LocalCacheManager;
import lombok.extern.slf4j.Slf4j;
import org.apache.rocketmq.client.consumer.DefaultMQPushConsumer;
import org.apache.rocketmq.client.consumer.listener.ConsumeConcurrentlyContext;
import org.apache.rocketmq.client.consumer.listener.ConsumeConcurrentlyStatus;
import org.apache.rocketmq.client.consumer.listener.MessageListenerConcurrently;
import org.apache.rocketmq.common.message.MessageExt;
import org.apache.rocketmq.remoting.protocol.heartbeat.MessageModel;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;
import javax.annotation.Resource;
import java.nio.charset.StandardCharsets;
import java.util.List;

/**
 * <p>
 * 本地缓存失效广播消费者（RocketMQ 广播模式）
 * </p>
 * <p>
 * 广播模式下每个订阅该topic的服务节点都会收到消息（包括发送方自身），
 * 各节点收到后删除各自的本地Caffeine缓存，实现"更新数据的同时失效所有节点的本地缓存"。
 * 相比Redis pub/sub，广播模式消费失败有重试记录，消息可达性更有保障。
 * 兜底链路：广播失效 → 本地缓存30s短TTL自然过期。
 * </p>
 */
@Slf4j
@Component
public class LocalCacheInvalidateConsumer {

    @Value("${rocketmq.name-server}")
    private String nameServer;

    @Resource
    private LocalCacheManager localCacheManager;

    private DefaultMQPushConsumer consumer;

    @PostConstruct
    public void start() throws Exception {
        consumer = new DefaultMQPushConsumer("cache-invalidate-consumer-group");
        consumer.setNamesrvAddr(nameServer);
        // 广播模式：集群内所有节点都消费，保证每个实例的本地缓存都被失效
        consumer.setMessageModel(MessageModel.BROADCASTING);
        consumer.subscribe(RocketMQProducerConfig.CACHE_INVALIDATE_TOPIC, RocketMQProducerConfig.TAG_SHOP);
        consumer.registerMessageListener((MessageListenerConcurrently) (List<MessageExt> msgs,
                                                                       ConsumeConcurrentlyContext context) -> {
            for (MessageExt msg : msgs) {
                try {
                    Long shopId = Long.valueOf(new String(msg.getBody(), StandardCharsets.UTF_8));
                    localCacheManager.invalidateShop(shopId);
                } catch (Exception e) {
                    log.warn("本地缓存失效消息处理失败，msgId={}", msg.getMsgId(), e);
                }
            }
            return ConsumeConcurrentlyStatus.CONSUME_SUCCESS;
        });
        consumer.start();
        log.info("本地缓存失效广播消费者启动完成，topic={}, mode=BROADCASTING",
                RocketMQProducerConfig.CACHE_INVALIDATE_TOPIC);
    }

    @PreDestroy
    public void stop() {
        if (consumer != null) {
            consumer.shutdown();
        }
    }
}
