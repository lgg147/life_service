package com.hmdp.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.experimental.Accessors;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * <p>
 * 秒杀库存补偿流水表
 * </p>
 */
@Data
@EqualsAndHashCode(callSuper = false)
@Accessors(chain = true)
@TableName("tb_stock_compensation")
public class StockCompensation implements Serializable {

    private static final long serialVersionUID = 1L;

    /**
     * 主键，全局ID
     */
    @TableId(value = "id", type = IdType.INPUT)
    private Long id;

    /**
     * 缺失订单事件的订单号，作为补偿流水号幂等去重
     */
    private Long orderId;

    /**
     * 优惠券id
     */
    private Long voucherId;

    /**
     * 下单的用户id
     */
    private Long userId;

    /**
     * 补偿状态，0：待补偿；1：已释放
     */
    private Integer status;

    /**
     * 创建时间
     */
    private LocalDateTime createTime;

    /**
     * 更新时间
     */
    private LocalDateTime updateTime;

}
