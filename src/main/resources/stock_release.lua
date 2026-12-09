-- 库存补偿幂等释放脚本
-- KEYS[1]: 幂等占位key compensation:released:{orderId}
-- KEYS[2]: 库存key seckill:stock:{voucherId}
-- KEYS[3]: 购买资格集合key seckill:order:{voucherId}
-- ARGV[1]: 用户id
-- 1.幂等占位：同一订单事件的补偿只允许执行一次，占位成功才继续
if(redis.call('setnx', KEYS[1], '1') == 1) then
    -- 2.撤销该用户的秒杀资格，允许其重新抢购
    redis.call('srem', KEYS[3], ARGV[1])
    -- 3.回补Redis库存
    redis.call('incrby', KEYS[2], 1)
    return 1
end
return 0
