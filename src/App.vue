<template>
  <div id="app">
    <!-- 手机外壳容器 -->
    <div class="phone-mockup">
      <!-- 小程序内容区域 -->
      <div class="mini-program-container">
        <!-- 顶部导航栏 -->
        <div class="navbar">
          <div class="back-btn" @click="goBack" v-if="isDetailPage">
            <van-icon name="arrow-left" size="18" />
          </div>
          <div class="title">{{ currentTitle }}</div>
        </div>
        
        <!-- 页面内容 - 使用动态组件切换 -->
        <div class="content">
          <!-- 渲染产品详情页，并传递产品ID -->
          <ProductDetail 
            v-if="isDetailPage" 
            :product-id="currentProductId" 
            ref="productDetailRef"
            @add-to-cart="addToCart"
          />
          <!-- 渲染主标签页内容 -->
          <component 
            v-else 
            :is="currentComponent" 
            @open-product-detail="goToProductDetail"
            @add-to-cart="addToCart"
            @delete-from-cart="deleteFromCart"
            @update-cart-item="updateCartItem"
            :cart-items="cartItems"
            :ref="(el) => { if (activeTab === 3) cartRef = el; }"
          />
        </div>
        
        <!-- 底部操作栏 - 只在详情页显示 -->
        <div v-if="isDetailPage" >
            <van-action-bar class="action-bar-fixed">
              <van-action-bar-icon icon="chat-o" text="客服" color="#ee0a24" />
              <van-action-bar-icon style="padding-left:8px;" icon="cart-o" text="购物车" @click="goToCartPage"/>     
              <van-action-bar-icon icon="star" text="已收藏" color="#ff5000" />
              <van-action-bar-button type="warning" text="加入购物车" @click="handleAddToCart"/>
              <van-action-bar-button type="danger" text="立即购买" @click="handleBuyNow" />
            </van-action-bar>
        </div>
        
        <!-- 底部标签栏和结算栏 - 只在非详情页显示 -->
        <div v-else>
          <!-- 购物车结算栏 - 只在购物车页面显示，位于标签栏上方 -->
          <div v-if="activeTab === 3" >
            <van-action-bar class="action-bar-fixed-total">
              <div class="total-price">
                <span>合计：</span>
                <span class="price">¥{{ cartTotalPrice }}</span>
              </div>
              <van-action-bar-button type="danger" text="结算" @click="handleCheckout" :disabled="!cartRef || cartRef.quantity === 0" />
            </van-action-bar>
          </div>
          
          <!-- 底部标签栏 -->
          <div class="tabbar">
            <div 
              v-for="(tab, index) in tabs" 
              :key="index"
              class="tab-item" 
              :class="{ active: activeTab === index }"
              @click="switchTab(index)"
            >
              <div class="tab-icon">
                <van-icon :name="tab.icon" />
                <span class="badge" v-if="tab.badge && tab.badge > 0">{{ tab.badge }}</span>
              </div>
              <div>{{ tab.name }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { shallowRef,ref, computed, watch } from 'vue';
import { showToast } from 'vant';

// 导入页面组件
import HomePage from './components/HomePage.vue';
import CategoryPage from './components/CategoryPage.vue';
import CartPage from './components/CartPage.vue';
import UserPage from './components/UserPage.vue';
import MessagePage from './components/MessagePage.vue';
import ProductDetail from './components/goods/ProductDetail.vue';

// 状态管理
const activeTab = ref(0);
const isDetailPage = ref(false);
const currentProductId = ref('');
const navigationStack = ref(['tab']); // 导航栈，'tab'表示在主标签页，'detail'表示在详情页
const productDetailRef = ref(null);
const cartRef = ref(null);

// 购物车数据管理
const cartItems = ref([]);

// 从localStorage初始化购物车数据
const initializeCart = () => {
  const savedCart = localStorage.getItem('shoppingCart');
  if (savedCart) {
    try {
      cartItems.value = JSON.parse(savedCart);
    } catch (e) {
      console.error('Failed to parse saved cart:', e);
    }
  }
};

// 保存购物车数据到localStorage
const saveCart = () => {
  localStorage.setItem('shoppingCart', JSON.stringify(cartItems.value));
  // 更新购物车徽章数量
  updateCartBadge();
};

// 监听购物车数据变化，自动保存
watch(() => cartItems.value, saveCart, { deep: true });

// 初始化购物车
initializeCart();

// 使用 shallowRef 存储组件定义，避免不必要的响应式代理
const homePageC= shallowRef(HomePage);
const categoryPageC = shallowRef(CategoryPage);
const cartPageC = shallowRef(CartPage);
const userPageC = shallowRef(UserPage);
const messagePageC = shallowRef(MessagePage);
const productDetailC = shallowRef(ProductDetail);

// 底部标签配置 - 使用组件对象而不是字符串
const tabs = ref([
  { name: '首页', icon: 'home-o', component: homePageC, badge: 0 },
  { name: '分类', icon: 'apps-o', component: categoryPageC, badge: 0 },
  { name:'消息', icon:'chat-o', component: messagePageC, badge:0},
  { name: '购物车', icon: 'shopping-cart-o', component: cartPageC, badge: 0 },
  { name: '我的', icon: 'user-o', component: userPageC, badge: 0 }
]);

// 更新购物车徽章数量
const updateCartBadge = () => {
  const totalQuantity = cartItems.value.reduce((sum, item) => sum + item.quantity, 0);
  tabs.value[3].badge = totalQuantity;
};

// 计算属性
const currentComponent = computed(() => {
  if (isDetailPage.value) {
    return ProductDetail;
  }
  return tabs.value[activeTab.value].component;
});

const currentTitle = computed(() => {
  if (isDetailPage.value) {
    return '商品详情';
  }
  return tabs.value[activeTab.value].name;
});

// 加入购物车方法
const addToCart = (product) => {
  if (!product || !product.id) {
    console.error('Invalid product data');
    showToast('添加失败，请重试');
    return;
  }
  
  // 获取要添加的数量，默认为1
  const addQuantity = parseInt(product.quantity) || 1;
  
  // 检查商品是否已在购物车中
  const existingItem = cartItems.value.find(item => item.detailId === product.id);
  
  if (existingItem) {
    // 如果已存在，增加数量
    existingItem.quantity += addQuantity;
    showToast(`已将"${existingItem.title}"数量增加到${existingItem.quantity}`);
  } else {
    // 如果不存在，添加新商品
    const newItem = {
      id: `${product.category || 'product'}${product.id}`, // 创建唯一ID
      detailId: product.id,
      title: product.title || '未命名商品',
      desc: product.desc || '',
      price: parseFloat(product.price) || 0,
      thumb: product.thumb || '',
      quantity: addQuantity
    };
    cartItems.value.push(newItem);
    showToast(`已将"${newItem.title}"加入购物车`);
  }
};

// 从购物车删除商品
const deleteFromCart = (productId) => {
  // 使用detailId查找商品，与updateCartItem保持一致
  const index = cartItems.value.findIndex(item => item.detailId === productId);
  if (index !== -1) {
    cartItems.value.splice(index, 1);
  } else {
    console.warn('要删除的商品未找到:', productId);
  }
};

// 跳转到购物车页面
const goToCartPage = () => {
  // 退出详情页
  isDetailPage.value = false;
  // 设置活动标签为购物车页面（索引为3）
  activeTab.value = 3;
  // 更新导航栈
  navigationStack.value = ['tab'];
};

// 更新购物车商品数量
const updateCartItem = ({ productId, quantity }) => {
  // 使用detailId查找商品，因为从CartPage传递的是detailId
  const item = cartItems.value.find(item => item.detailId === productId);
  if (item && quantity > 0) {
    item.quantity = quantity;
  } else {
    console.warn('商品未找到或数量无效:', productId, quantity);
  }
};

// 方法
const switchTab = (index) => {
  activeTab.value = index;
  isDetailPage.value = false;
  navigationStack.value = ['tab'];
  
  // 跳转到购物车页面时不清空徽章，让徽章保持显示
};

const goBack = () => {
  if (isDetailPage.value) {
    isDetailPage.value = false;
    navigationStack.value.pop();
  } else {
    Toast('已经是最顶层页面了');
  }
};

// 跳转到产品详情页
const goToProductDetail = (productId) => {
  currentProductId.value = productId;
  isDetailPage.value = true;
  navigationStack.value.push('detail');
};

// 处理底部操作栏的点击事件
const handleAddToCart = () => {
  if (productDetailRef.value && productDetailRef.value.addToCart) {
    productDetailRef.value.addToCart();
  }
};

const handleBuyNow = () => {
  if (productDetailRef.value && productDetailRef.value.buyNow) {
    productDetailRef.value.buyNow();
  }
};

// 处理购物车结算
const handleCheckout = () => {
  if (cartRef.value && cartRef.value.checkout) {
    cartRef.value.checkout();
  }
};

// 计算购物车总价
const cartTotalPrice = computed(() => {
  // 优先使用cartRef中的totalPrice，如果不可用则直接计算
  if (cartRef.value && cartRef.value.totalPrice) {
    return cartRef.value.totalPrice.toFixed(2);
  }
  // 备用计算方式，确保总价始终可显示
  const total = cartItems.value.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return total.toFixed(2);
});
</script>

<style>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  background-color: #f0f2f5;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

#app {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 手机外壳样式 */
.phone-mockup {
  width: 375px;
  height: 667px;
  /* background: #000; */
  border-radius: 30px;
  padding: 5px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.phone-mockup::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40%;
  height: 25px;
  /* background: #000; */
  border-radius: 0 0 10px 10px;
  z-index: 10;
}

/* 小程序容器样式 - 核心约束部分 */
.mini-program-container {
  width: 100%;
  height: 100%;
  background-color: #f7f8fa;
  border-radius: 30px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
  padding-bottom: 0;
}



/* 顶部导航栏样式 */
.navbar {
  height: 44px;
  background-color: #fff;
  display: flex;
  align-items: center;
  padding: 0 16px;
  position: relative;
  border-bottom: 1px solid #ebedf0;
  flex-shrink: 0;
}

.navbar .back-btn {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.navbar .title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font-size: 17px;
  font-weight: 500;
}

/* 内容区域样式 - 确保内容区域占据可用空间但不挤压底部栏 */
.content {
  flex: 1;
  overflow-y: auto;
  touch-action: pan-y; /* 确保垂直滚动不干扰水平滑动 */
}


/* 底部标签栏样式 - 固定在容器底部 */
.tabbar {
  height: 50px;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-around;
  border-top: 1px solid #ebedf0;
  width: 100%;
  flex-shrink: 0;
}

/* 底部操作栏样式 */
.action-bar-fixed {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  flex-shrink: 0;
}
/* 底部操作栏样式 */
.action-bar-fixed-total {
  position: absolute;
  bottom: 50px;
  left: 0;
  right: 0;
  z-index: 100;
  flex-shrink: 0;
}

.total-price {
  display: flex;
  align-items: center;
}

.price {
  font-size: 16px;
  font-weight: bold;
  color: #ee0a24;
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
  font-size: 10px;
  color: #646566;
  transition: color 0.3s;
  cursor: pointer;
}

.tab-item.active {
  color: #ee0a24;
}

.tab-icon {
  font-size: 20px;
  margin-bottom: 2px;
  position: relative;
}

.badge {
  display: inline-block;
  background: #ee0a24;
  color: white;
  border-radius: 10px;
  padding: 2px 6px;
  font-size: 10px;
  position: absolute;
  top: -5px;
  right: -5px;
}

/* 响应式调整 */
@media (max-width: 500px) {
  .phone-mockup {
    width: 100%;
    height: 80vh;
    max-width: 375px;
    max-height: 667px;
  }
}
</style>