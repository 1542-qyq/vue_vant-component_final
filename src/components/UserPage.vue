<template>
  <div class="user-page">
    <!-- 用户信息区域 -->
    <div class="user-profile">
      <div class="user-info">
        <van-icon name="user-circle-o" size="60" />
        <div class="user-details">
          <span class="user-name">王女士</span>
          <van-button type="default" size="small" class="logout-btn">退出</van-button>
        </div>
      </div>
    </div>
    
    <div class="badge-container">
      <van-badge :content="5">
        <van-icon name="pending-payment" />
        <div class="badge-text">待付款</div>
      </van-badge>
      <van-badge :content="10">
        <van-icon name="records-o" />
        <div class="badge-text">待收货</div>
      </van-badge>
      <van-badge content="Hot">
        <van-icon name="tosend" />
        <div class="badge-text">待评价</div>
      </van-badge>
      <van-badge dot>
        <van-icon name="logistics" />
        <div class="badge-text">退换/售后</div>
      </van-badge>
    </div>
    
    <!-- 功能菜单区域 -->
    <div class="menu-container">
      <van-cell-group>
        <van-cell title="全部订单" icon="records-o" is-link />
        <van-cell title="我的积分" icon="points" is-link />
        <van-cell title="我的优惠券" icon="gold-coin-o" is-link />
        <van-cell title="我的红包" icon="gift-o" is-link />
      </van-cell-group>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserPage'
}
</script>

<style scoped>
.user-page {
  width: 100%;
  min-height: 100vh;
  background-color: #f7f8fa;
}

.user-profile {
  background: rgb(233, 58, 27) 0%;
  padding: 30px 20px 20px;
  color: white;
  position: relative;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-details {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.user-info .van-icon {
  color: #fff;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  padding: 8px;
}

.user-name {
  font-size: 20px;
  font-weight: bold;
  color: #fff;
}

.logout-btn {
  background-color: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.3);
  color: white;
  font-size: 12px;
  padding: 4px 12px;
  align-self: flex-start;
}

.badge-container {
  display: flex;
  justify-content: space-around;
  padding: 20px;
  background-color: #fff;
  margin-bottom: 10px;
}
.badge-text{
    font-size: 12px;
    color: #666;
    margin-left:-4px;
}
.badge-container .van-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.van-icon {
  font-size: 30px;
  color: #666;
}

.menu-container {
  padding: 10px 0;
}

/* 手机适配样式 */
:deep(.van-cell) {
  padding: 15px 16px;
  font-size: 14px;
}

:deep(.van-cell__left-icon) {
  font-size: 18px;
  color: #666;
  margin-right: 12px;
}

:deep(.van-cell__right-icon) {
  font-size: 16px;
  color: #c8c9cc;
}

/* 响应式适配 */
@media (max-width: 375px) {
  .user-profile {
    padding: 25px 15px 15px;
  }
  
  .user-info {
    gap: 12px;
  }
  
  .user-info .van-icon {
    width: 50px;
    height: 50px;
  }
  
  .user-name {
    font-size: 18px;
  }
  
  .logout-btn {
    font-size: 11px;
    padding: 3px 10px;
  }
  
  :deep(.van-cell) {
    padding: 12px 16px;
    font-size: 13px;
  }
}
</style>
