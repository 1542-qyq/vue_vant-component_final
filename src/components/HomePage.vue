<template>
  <div class="popular-recommendation">
    <div class="section-header">
      <div class="title-wrapper">
        <div class="section-title">人气推荐</div>
        <div class="top-tag">TOP</div>
      </div>
      <div class="new-arrivals">今日上新30万件+</div>
    </div>
    
    <!-- 顶部主推产品 -->
    <div class="main-product" :style="{ backgroundImage: 'url(/images/top1.jpg)' }">
      <div class="product-tag">正品桑蚕丝</div>
      <h2 class="product-name">蚕丝被</h2>
      <p class="product-desc">一级桑蚕丝，轻盈、透气、柔软</p>
      <div class="product-price">¥299.00</div>
    </div>
    
    <!-- 推荐列表 -->
    <div class="recommend-list">
      <!-- TOP1 -->
      <div class="recommend-item">
        <div class="item-content" :style="{ backgroundImage: 'url(/images/top1.jpg)' }">
          <div class="item-rank">TOP1</div>
          <div class="item-info">
            <h3 class="item-title">蚕丝被</h3>
            <div class="item-tag">正品桑蚕丝</div>
            <p class="item-desc">一级桑蚕丝，轻盈、透气、柔软</p>
          </div>
        </div>
      </div>
      
      <!-- TOP2 -->
      <div class="recommend-item">
        <div class="item-content" :style="{ backgroundImage: 'url(/images/top2.jpg)' }">
          <div class="item-rank">TOP2</div>
          <div class="item-info">
            <h3 class="item-title">儿童摇摇马</h3>
            <p class="item-desc">安全、不会侧翻、家长放心</p>
            <div class="item-price">
              <span class="current-price">¥88.00</span>
              <span class="original-price">¥98.00</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- TOP3 -->
      <div class="recommend-item">
        <div class="item-content" :style="{ backgroundImage: 'url(/images/top3.jpg)' }">
          <div class="item-rank">TOP3</div>
          <div class="item-info">
            <h3 class="item-title">可躺可睡休闲懒人沙发</h3>
            <p class="item-desc">轻松看书、社交、办公、舒适放松</p>
            <div class="item-price">
              <span class="current-price">¥128.00</span>
              <span class="original-price">¥168.00</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- TOP4 -->
      <div class="recommend-item">
        <div class="item-content" :style="{ backgroundImage: 'url(/images/top4.jpg)' }">
          <div class="item-rank">TOP4</div>
          <div class="item-info">
            <h3 class="item-title">儿童积木 拼装玩具</h3>
            <p class="item-desc">大颗粒 家长更放心 不易吞咽</p>
            <div class="item-price">
              <span class="current-price">¥199.00</span>
              <span class="original-price">¥205.00</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- TOP5 -->
      <div class="recommend-item">
        <div class="item-content" :style="{ backgroundImage: 'url(/images/top5.jpg)' }">
          <div class="item-rank">TOP5</div>
          <div class="item-info">
            <h3 class="item-title">扭扭车 1—3岁男女宝宝</h3>
            <p class="item-desc">儿童扭扭车万向轮 防侧翻大人新…</p>
            <div class="item-price">
              <span class="current-price">¥89.00</span>
              <span class="original-price">¥99.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// 定义emit
const emit = defineEmits(['open-product-detail']);

// 跳转到详情页
function goToDetail(productId) {
  emit('open-product-detail', productId);
}
</script>

<style scoped>
.popular-recommendation {
  padding: 10px;
  background-color: #f7f8fa;
  min-height: calc(100vh - 44px - 50px);
}

/* 标题区 */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.086);
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}
.title-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.top-tag {
  background: linear-gradient(135deg, #ff6b6b, #ee0a24);
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
}

.new-arrivals {
  font-size: 12px;
  color: #d4af37; 
  font-weight: 500;
}


/* 主推产品样式 */
.main-product {
  background: linear-gradient(135deg, rgba(255, 107, 107, 0.9), rgba(238, 10, 36, 0.9)), var(--bg-image);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  border-radius: 12px;
  padding: 20px;
  color: white;
  margin-bottom: 20px;
  position: relative;
  overflow: hidden;
}

.product-tag {
  display: inline-block;
  background: rgba(217, 34, 34, 0.468);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  margin-bottom: 8px;
}

.product-name {
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 8px 0;
  color: white;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);
  letter-spacing: 0.5px;
}

.main-product .product-desc {
  font-size: 14px;
  opacity: 0.9;
  margin: 0 0 12px 0;
  color: rgba(255, 255, 255, 0.95);
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.7);
  line-height: 1.4;
}

.main-product .product-price {
  font-size: 24px;
  font-weight: 700;
   color: rgba(217, 34, 34, 0.834);
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

/* 推荐列表样式 */
.recommend-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.recommend-item {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.086);
  background-color: #fff;
}

.item-rank {
  position: absolute;
  top: 12px;
  right: 12px;
  background: linear-gradient(135deg, #ff6b6b, #ee0a25a0);
  color: white;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 20px;
  box-shadow: 0 2px 8px rgba(238, 10, 36, 0.3);
  z-index: 3;
}

.item-content {
  position: relative;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  padding: 16px;
  min-height: 120px;
}

.item-content::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
  z-index: 1;
}

.item-info {
  position: relative;
  z-index: 2;
}

.item-title {
  font-size: 16px;
  font-weight: 500;
  color: #333;
  margin: 0 0 6px 0;
}

.item-tag {
  display: inline-block;
  background: #fff2f0;
  color: #ee0a24;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  margin-bottom: 6px;
}

.item-desc {
  font-size: 14px;
  color: #666;
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.item-price {
  display: flex;
  align-items: center;
  gap: 8px;
}

.current-price {
  font-size: 16px;
  font-weight: 600;
  color: #ee0a24;
}

.original-price {
  font-size: 12px;
  color: #999;
  text-decoration: line-through;
}
</style>