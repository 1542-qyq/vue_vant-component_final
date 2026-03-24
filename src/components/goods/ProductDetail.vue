<template>
  <div class="product-detail">
    <!-- 商品图片轮播 -->
    <div class="product-image">
      <img :src="productData.thumb" :alt="productData.title" class="main-image">
    </div>
    
    <!-- 商品基本信息 -->
    <div class="product-info">
      <div class="price-section">
        <span class="price">¥{{ productData.price }}</span>
        <span class="sales">剩余 {{ productData.sales || 0 }}</span>
      </div>
      <h1 class="title">{{ productData.title }}</h1>
      <p class="description">{{ productData.desc }}</p>
    </div>
    
    <!-- 商品详情内容 -->
    <div class="detail-section">
      <h2 class="section-title">商品详情</h2>
      <div class="detail-content">
        <!-- 这里可以放详细的商品图文介绍 -->
        <p>{{ productData.detail || '暂无详细介绍' }}</p>
      </div>
    </div>
    
    <!-- 数量选择对话框 -->
    <van-popup v-model:show="showQuantityPicker" position="bottom" round class="action-bar-fixed">
      <div class="quantity-picker">
        <div class="picker-header">
          <span @click="showQuantityPicker = false">取消</span>
          <span>选择数量</span>
          <span @click="confirmQuantity" class="confirm-btn">确定</span>
        </div>
        
        <div class="product-summary">
          <img :src="productData.thumb" alt="" class="summary-image">
          <div class="summary-info">
            <div class="summary-price">¥{{ productData.price }}</div>
          </div>
        </div>
        
        <div class="quantity-control">
          <div class="label">购买数量</div>
          <div class="quantity-box">
            <van-button size="mini" type="default" @click="decreaseQuantity">-</van-button>
            <span class="quantity-value">{{ selectedQuantity }}</span>
            <van-button size="mini" type="default" @click="increaseQuantity">+</van-button>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { showToast } from 'vant';

// 定义props，接收产品ID
const props = defineProps({
  productId: {
    type: String,
    required: true,
    default: '1'
  }
});

const emit = defineEmits(['add-to-cart']);

// 响应式数据
const productData = ref({
  id: '',
  title: '',
  price: '',
  desc: '',
  thumb: '',
  detail: '',
  sales: 0
});

const showQuantityPicker = ref(false);
const selectedQuantity = ref(1);
const actionType = ref(''); // 'cart' 或 'buy'



// 模拟产品数据库 - 使用在线图片链接避免路径问题
const mockProducts = {
  '1': {
    id: '1',
    title: '举手小猫',
    price: '5000.00',
    desc: '这是一只会举手的小猫',
    thumb: '/images/F jushou-miao.png',
    detail: '这只小猫非常可爱，会举手向你打招呼。它有柔软的毛发和明亮的眼睛，是你生活中的好伙伴。',
    sales: 1234
  },
  '2': {
    id: '2',
    title: '墨镜小猫',
    price: '3800.00',
    desc: '这是一只戴着墨镜的时尚小猫',
    thumb: '/images/F mojing-miao.png',
    detail: '这只小猫非常时尚，总是戴着墨镜。它个性十足，是潮流达人的最佳选择。',
    sales: 856
  },
  '3': {
    id: '3',
    title: '手枪小猫',
    price: '4500.00',
    desc: '这是一只手持手枪的酷小猫',
    thumb: '/images/F shouqiang-miao.png',
    detail: '这只小猫非常酷炫，手持手枪的姿势帅呆了。它勇敢无畏，是保护你的最佳伙伴。',
    sales: 978
  },
  '5': {
    id: '5',
    title: '时尚连衣裙',
    price: '299.00',
    desc: '新款时尚连衣裙',
    thumb: '/images/clothes1.png',
    detail: '这是一支时尚的连衣裙，设计精美，颜色丰富。它适合任何场合，是你生活中的好选择。采用优质面料制作，穿着舒适透气，版型修身显瘦，让你展现完美身材曲线。',
    sales: 2345
  },
  '6': {
    id: '6',
    title: '休闲T恤',
    price: '89.00',
    desc: '纯棉休闲T恤',
    thumb: '/images/clothes2.png',
    detail: '优质纯棉面料，舒适透气，柔软亲肤。简约时尚的设计风格，适合日常休闲穿着。多种颜色可选，满足不同搭配需求。',
    sales: 1896
  },
  '7': {
    id: '7',
    title: '钻石项链',
    price: '12800.00',
    desc: '精美钻石项链',
    thumb: '/images/jewelry2.png',
    detail: '精选优质钻石，闪耀夺目。18K金材质，不易过敏。经典设计，永不过时。每颗钻石都经过严格挑选，确保品质卓越。',
    sales: 156
  },
  '11': {
    id: '11',
    title: '珍珠耳环',
    price: '980.00',
    desc: '优雅珍珠耳环',
    thumb: '/images/jewelry1.png',
    detail: '天然淡水珍珠，圆润有光泽。925银镀金材质，佩戴舒适。简约优雅的设计，适合各种正式场合佩戴。',
    sales: 289
  },
  '8': {
    id: '8',
    title: '保湿面霜',
    price: '658.00',
    desc: '深层保湿修复',
    thumb: '/images/makeup1.png',
    detail: '富含多种植物精华，深层滋养肌肤。强效保湿锁水，改善肌肤干燥缺水问题。温和不刺激，适合各种肤质使用。',
    sales: 892
  },
  '12': {
    id: '12',
    title: '口红套装',
    price: '1368.00',
    desc: '多色号口红套装',
    thumb: '/images/makeup2.png',
    detail: '一套包含5支不同色号的口红，满足各种场合需求。持久显色，不易脱色。滋润配方，呵护双唇。',
    sales: 567
  },
  '9': {
    id: '9',
    title: '智能手机',
    price: '3999.00',
    desc: '最新款智能手机',
    thumb: 'https://img.yzcdn.cn/vant/apple-1.jpg',
    detail: '最新款旗舰手机，搭载高性能处理器。高清摄像头系统，拍照效果出色。大容量电池，续航持久。时尚外观设计，手感舒适。',
    sales: 567
  },
  '13': {
    id: '13',
    title: '笔记本电脑',
    price: '6999.00',
    desc: '轻薄便携笔记本电脑',
    thumb: 'https://img.yzcdn.cn/vant/apple-2.jpg',
    detail: '超薄机身设计，便于携带。高性能处理器，流畅运行各种软件。高清显示屏，色彩还原度高。长续航电池，满足一天工作需求。',
    sales: 234
  },
  '14': {
    id: '14',
    title: '无线耳机',
    price: '599.00',
    desc: '高品质无线蓝牙耳机',
    thumb: '/images/smarttech1.png',
    detail: '采用先进蓝牙技术，连接稳定。主动降噪功能，沉浸聆听体验。高清音质，低音浑厚，高音清晰。人体工学设计，佩戴舒适。',
    sales: 456
  }
};

// 生命周期钩子
onMounted(() => {
  // 使用props传入的产品ID
  loadProductData(props.productId);
});

// 监听props中的productId变化
watch(() => props.productId, (newId) => {
  if (newId) {
    loadProductData(newId);
  }
});

// 加载产品数据
function loadProductData(productId) {
  // 在实际应用中，这里应该是一个API调用
  // 这里使用模拟数据
  const product = mockProducts[productId] || mockProducts['1'];
  productData.value = { ...product };
}

// 数量控制函数
function decreaseQuantity() {
  if (selectedQuantity.value > 1) {
    selectedQuantity.value--;
  }
}

function increaseQuantity() {
  if (selectedQuantity.value < (productData.value.sales || 999)) {
    selectedQuantity.value++;
  }
}

// 操作函数
function showQuantityDialog(type) {
  actionType.value = type;
  showQuantityPicker.value = true;
}

function addToCart() {
  showQuantityDialog('cart');
}

function buyNow() {
  showQuantityDialog('buy');
}

function confirmQuantity() {
  if (actionType.value === 'cart') {
    // 加入购物车逻辑，发出事件给父组件
    emit('add-to-cart', {
      ...productData.value,
      quantity: selectedQuantity.value
    });
    showToast(`已加入${selectedQuantity.value}件商品到购物车`);
  } else if (actionType.value === 'buy') {
    // 立即购买逻辑
    showToast('即将跳转到订单确认页');
    // 可以跳转到订单确认页面
  }
  // 直接设置弹窗状态为false，与取消按钮行为一致
  showQuantityPicker.value = false;
  selectedQuantity.value = 1; // 重置数量
}

// 暴露方法供父组件调用
defineExpose({
  addToCart,
  buyNow
});
</script>

<style scoped>
.product-detail {
  padding-bottom: 50px; /* 为 Vant ActionBar 留出空间 */
}

.product-image {
  width: 100%;
  background-color: #f5f5f5;
}

.main-image {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
}

.product-info {
  background-color: #fff;
  padding: 16px;
  margin-bottom: 10px;
}

.price-section {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.price {
  font-size: 20px;
  font-weight: bold;
  color: #ee0a24;
  margin-right: 10px;
}

.sales {
  font-size: 12px;
  color: #999;
}

.title {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 8px;
  color: #333;
}

.description {
  font-size: 14px;
  color: #666;
  line-height: 1.4;
}

.detail-section {
  background-color: #fff;
  padding: 16px;
}

.section-title {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 12px;
  color: #333;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.detail-content {
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

/* 数量选择弹窗样式 */
.quantity-picker {
  padding: 16px;
}

.picker-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 16px;
  font-size: 16px;
  color: #333;
}

.picker-header span {
  color: #999;
  cursor: pointer;
}

.picker-header span:nth-child(2) {
  color: #333;
  font-weight: 500;
}

.picker-header span:last-child {
  color: #07c160;
}

.product-summary {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.summary-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  margin-right: 12px;
}

.summary-price {
  font-size: 18px;
  color: #ee0a24;
  font-weight: 500;
}

.quantity-control {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.quantity-control .label {
  font-size: 14px;
  color: #333;
}

.quantity-box {
  display: flex;
  align-items: center;
}

.quantity-value {
  margin: 0 16px;
  font-size: 14px;
  min-width: 20px;
  text-align: center;
}
</style>