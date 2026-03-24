<template>
  <div class="category-page">

     <van-search
      v-model="searchKeyword"
      placeholder="搜索商品..."
      shape="round"
      @search="onSearch"
    />
    <div class="category-container">
      <!-- 左侧分类导航 -->
      <div class="sidebar">
        <van-sidebar v-model="activeCategory">
          <van-sidebar-item 
            v-for="category in categories" 
            :key="category.id"
            :title="category.name"
            :badge="category.badge"
            @click="onCategoryChange(category.id)"
          />
        </van-sidebar>
      </div>

      <!-- 右侧商品内容 -->
      <div class="content">
        <!-- 轮播图 -->
        <van-swipe class="category-swipe" :autoplay="3000" indicator-color="#ee0a24">
          <van-swipe-item v-for="(banner, index) in currentBanners" :key="index">
            <img :src="banner.image" :alt="banner.title" class="banner-image" />
          </van-swipe-item>
        </van-swipe>

        <!-- 子分类 -->
        <div class="sub-categories" v-if="showSubCategories">
          <van-grid :column-num="3" :gutter="10">
            <van-grid-item
              v-for="subCategory in currentSubCategories"
              :key="subCategory.id"
              :text="subCategory.name"
              @click="onSubCategoryClick(subCategory)"
            />
          </van-grid>
        </div>

        <!-- 商品列表 -->
        <div class="product-section">
          <div class="section-header">
            <!--<h3 class="section-title">{{ currentCategoryData.name }}推荐</h3> -->
            <van-dropdown-menu class="sort-menu">
              <van-dropdown-item 
                v-model="sortBy" 
                :options="sortOptions" 
                @change="onSortChange"
                class="action-bar-fixed"
              />
            </van-dropdown-menu>
          </div>

          <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
            <div class="product-list">
              <van-card
                v-for="product in displayedProducts"
                :key="product.id"
                :price="product.price"
                :desc="product.desc"
                :title="product.title"
                :thumb="product.thumb"
                :lazy-load="true"
                @click="goToDetail(product.id)"
              >
                <template #tags>
                  <van-tag v-if="product.sales > 1000" plain type="danger">热卖</van-tag>
                  <van-tag v-else-if="product.isNew" plain type="success">新品</van-tag>
                  <van-tag v-else plain type="primary">推荐</van-tag>
                </template>
                <template #footer>
                  <van-button size="mini" @click.stop="addToCart(product)">
                    <van-icon name="cart-o" />
                  </van-button>
                  <van-button size="mini" type="primary" @click.stop="buyNow(product)">
                    购买
                  </van-button>
                </template>
                <template #num>
                  <span class="sales-text">已售{{ product.sales }}件</span>
                </template>
              </van-card>
            </div>
          </van-pull-refresh>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { showToast, showConfirmDialog } from 'vant';

// 定义emit
const emit = defineEmits(['open-product-detail', 'add-to-cart']);

// 搜索相关
const searchKeyword = ref('');
const activeCategory = ref(0);
const sortBy = ref(0);
const refreshing = ref(false);

// 生命周期钩子
onMounted(() => {
  // 从sessionStorage中读取之前的分类状态
  const savedCategory = sessionStorage.getItem('lastActiveCategory');
  if (savedCategory !== null) {
    activeCategory.value = parseInt(savedCategory);
  }
});

// 排序选项
const sortOptions = [
  { text: '默认排序', value: 0 },
  { text: '价格从低到高', value: 1 },
  { text: '价格从高到低', value: 2 },
  { text: '销量最高', value: 3 }
];

// 分类数据
const categories = ref([
  { id: 0, name: '潮流服饰', badge: '12', type: 'fashion' },
  { id: 1, name: '珠宝饰品', badge: '8', type: 'jewelry' },
  { id: 2, name: '美妆产品', badge: '15', type: 'beauty' },
  { id: 3, name: '猫咪专场', badge: '热', type: 'cats' },
  { id: 4, name: '电子产品', badge: '20', type: 'electronics' }
]);

// 子分类数据
const subCategories = {
  fashion: [
    { id: 1, name: '连衣裙', icon: '../images/clothes2.png' },
    { id: 2, name: 'T恤', icon: 'https://img.yzcdn.cn/vant/apple-2.jpg' },
    { id: 3, name: '裤子', icon: 'https://img.yzcdn.cn/vant/apple-3.jpg' },
    { id: 4, name: '外套', icon: 'https://img.yzcdn.cn/vant/apple-4.jpg' },
    { id: 5, name: '鞋子', icon: 'https://img.yzcdn.cn/vant/apple-5.jpg' },
    { id: 6, name: '包包', icon: 'https://img.yzcdn.cn/vant/apple-6.jpg' }
  ],
  jewelry: [
   { id: 1, name:  '项链', icon: 'https://img.yzcdn.cn/vant/apple-1.jpg' },
    { id: 2, name: '耳饰', icon: 'https://img.yzcdn.cn/vant/apple-2.jpg' },
    { id: 3, name: '手链', icon: 'https://img.yzcdn.cn/vant/apple-3.jpg' },
    { id: 4, name: '戒指', icon: 'https://img.yzcdn.cn/vant/apple-4.jpg' },
    { id: 5, name: '手表', icon: 'https://img.yzcdn.cn/vant/apple-5.jpg' },
    { id: 6, name: '珠宝', icon: 'https://img.yzcdn.cn/vant/apple-6.jpg' }
  ],
  beauty: [
    { id: 1, name: '护肤品', icon: '../images/clothes1.png' },
    { id: 2, name: '彩妆', icon: 'https://img.yzcdn.cn/vant/apple-4.jpg' },
    { id: 3, name: '香水', icon: 'https://img.yzcdn.cn/vant/apple-5.jpg' },
    { id: 4, name: '美发', icon: 'https://img.yzcdn.cn/vant/apple-6.jpg' },
    { id: 4, name: '粉底液', icon: 'https://img.yzcdn.cn/vant/apple-6.jpg' },
    { id: 4, name: '防晒霜', icon: 'https://img.yzcdn.cn/vant/apple-6.jpg' }
  ],
  cats: [
    { id: 1, name: '玩具', icon: '/images/cat-sleep.png' },
    { id: 2, name: '服饰', icon: '/images/F mojing-miao.png' },
    { id: 3, name: '猫爬架', icon: '/images/F jushou-miao.png' },
    { id: 4, name: '猫粮', icon: '/images/F shouqiang-miao.png' }
  ],
  electronics: [
    { id: 1, name: '手机', icon: 'https://img.yzcdn.cn/vant/apple-7.jpg' },
    { id: 2, name: '电脑', icon: 'https://img.yzcdn.cn/vant/apple-8.jpg' },
    { id: 3, name: '耳机', icon: 'https://img.yzcdn.cn/vant/apple-1.jpg' },
    { id: 4, name: '键盘', icon: 'https://img.yzcdn.cn/vant/apple-8.jpg' },
    { id: 5, name: '智能设备', icon: 'https://img.yzcdn.cn/vant/apple-2.jpg' },
     { id: 6, name: '平板', icon: 'https://img.yzcdn.cn/vant/apple-8.jpg' }
  ]
};

// 轮播图数据
const banners = {
  fashion: [
    { image: '../images/clothes-v.png', title: '新款上市' },
    { image: '../images/clothes-v2.png', title: '限时特惠' }
  ],
  jewelry: [
    { image: '../images/jewelry2.png', title: '珠宝首饰' },
    { image: '../images/jewelry3.png', title: '钻石专场' }
  ],
  beauty: [
    { image: '../images/makeup-v.png', title: '美妆护肤' },
    { image: '../images/makeup3.png', title: '新品上市' }
  ],
  cats: [
    { image: '/images/F shouqiang-miao.png', title: '猫咪专场' },
    { image: '/images/F mojing-miao.png', title: '热卖推荐' }
  ],
  electronics: [
    { image: 'https://img.yzcdn.cn/vant/apple-1.jpg', title: '数码产品' },
    { image: 'https://img.yzcdn.cn/vant/apple-2.jpg', title: '智能家居' }
  ]
};

// 商品数据
const allProducts = ref([
  // 猫咪商品
  {
    id: '1',
    title: '举手小猫',
    price: '5000.00',
    desc: '这是一只会举手的小猫，非常可爱',
    thumb: '/images/F jushou-miao.png',
    sales: 1234,
    category: 'cats',
    subCategory: 'collectibles',
    isNew: false
  },

  {
    id: '3',
    title: '手枪小猫',
    price: '4500.00',
    desc: '这是一只手持手枪的酷小猫',
    thumb: '/images/F shouqiang-miao.png',
    sales: 978,
    category: 'cats',
    subCategory: 'collectibles',
    isNew: false
  },
  // 潮流服饰商品
  {
    id: '5',
    title: '时尚连衣裙',
    price: '299.00',
    desc: '新款时尚连衣裙',
    thumb: '../images/clothes1.png',
    sales: 2345,
    category: 'fashion',
    subCategory: 'dress',
    isNew: true
  },
  {
    id: '6',
    title: '休闲T恤',
    price: '89.00',
    desc: '纯棉休闲T恤',
    thumb: '../images/clothes2.png',
    sales: 1896,
    category: 'fashion',
    subCategory: 'tshirt',
    isNew: false
  },
  // 珠宝饰品商品
  {
    id: '7',
    title: '钻石项链',
    price: '12800.00',
    desc: '精美钻石项链',
    thumb:  '../images/jewelry2.png',
    sales: 156,
    category: 'jewelry',
    subCategory: 'necklace',
    isNew: false
  },
    {
    id: '11',
    title: '珍珠耳环',
    price: '980.00',
    desc: '优雅珍珠耳环',
    thumb: '../images/jewelry1.png',
    sales: 289,
    category: 'jewelry',
    subCategory: 'earrings',
    isNew: true
  },
  // 美妆产品商品
  {
    id: '8',
    title: '保湿面霜',
    price: '658.00',
    desc: '深层保湿修复',
    thumb: '../images/makeup1.png',
    sales: 892,
    category: 'beauty',
    subCategory: 'skincare',
    isNew: true
  },
   {
    id: '12',
    title: '口红套装',
    price: '1368.00',
    desc: '多色号口红套装',
    thumb: '../images/makeup2.png',
    sales: 567,
    category: 'beauty',
    subCategory: 'makeup',
    isNew: true
  },
  // 电子产品商品
  {
    id: '9',
    title: '智能手机',
    price: '3999.00',
    desc: '最新款智能手机',
    thumb: 'https://img.yzcdn.cn/vant/apple-1.jpg',
    sales: 567,
    category: 'electronics',
    subCategory: 'phone',
    isNew: true
  },
  {
    id: '13',
    title: '笔记本电脑',
    price: '6999.00',
    desc: '轻薄便携笔记本电脑',
    thumb: 'https://img.yzcdn.cn/vant/apple-2.jpg',
    sales: 234,
    category: 'electronics',
    subCategory: 'laptop',
    isNew: false
  },
  {
    id: '14',
    title: '无线耳机',
    price: '599.00',
    desc: '高品质无线蓝牙耳机',
    thumb: '../images/smarttech1.png',
    sales: 456,
    category: 'electronics',
    subCategory: 'earphone',
    isNew: true
  }
]);

// 计算属性
const currentCategoryData = computed(() => {
  return categories.value[activeCategory.value];
});

const currentBanners = computed(() => {
  return banners[currentCategoryData.value.type] || [];
});

const currentSubCategories = computed(() => {
  return subCategories[currentCategoryData.value.type] || [];
});

const showSubCategories = computed(() => {
  return currentSubCategories.value.length > 0;
});

const displayedProducts = computed(() => {
  const currentType = currentCategoryData.value.type;
  let filtered = allProducts.value.filter(product => product.category === currentType);
  
  // 搜索筛选
  if (searchKeyword.value) {
    filtered = filtered.filter(product => 
      product.title.includes(searchKeyword.value) || 
      product.desc.includes(searchKeyword.value)
    );
  }
  
  // 排序
  switch (sortBy.value) {
    case 1: // 价格从低到高
      filtered.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
      break;
    case 2: // 价格从高到低
      filtered.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
      break;
    case 3: // 销量最高
      filtered.sort((a, b) => b.sales - a.sales);
      break;
    default: // 默认排序
      filtered.sort((a, b) => b.sales - a.sales);
  }
  
  return filtered;
});

// 方法
const onSearch = () => {
  showToast(`搜索: ${searchKeyword.value}`);
};

const onCategoryChange = (categoryId) => {
  activeCategory.value = categoryId;
  // 保存分类状态到sessionStorage
  sessionStorage.setItem('lastActiveCategory', categoryId.toString());
  // 重置搜索和排序
  searchKeyword.value = '';
  sortBy.value = 0;
};

const onSubCategoryClick = (subCategory) => {
  showToast(`选择: ${subCategory.name}`);
};

const onSortChange = () => {
  // 排序逻辑已在计算属性中处理
};

const onRefresh = () => {
  setTimeout(() => {
    refreshing.value = false;
    showToast('刷新成功');
  }, 1000);
};

const goToDetail = (productId) => {
  emit('open-product-detail', productId);
};

const addToCart = (product) => {
  
  emit('add-to-cart', product);
  showToast('已加入购物车');
};

const buyNow = (product) => {
  showConfirmDialog({
    title: '立即购买',
    message: `确定要购买 ${product.title} 吗？`,
  }).then(() => {
    showToast('购买成功');
  });
};
</script>

<style scoped>
.category-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f7f8fa;
}

.category-container {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.sidebar {
  width: 80px;
  background-color: #fff;
  overflow-y: auto;
}

.content {
  flex: 1;
  overflow: hidden;
  padding: 0 12px;
}

.category-swipe {
  margin: 12px 0;
  border-radius: 8px;
  overflow: hidden;
}

.banner-image {
  width: 100%;
  height: 120px;
  display: block;
}

.sub-categories {
  margin-bottom: 16px;
  background-color: #fff;
  border-radius: 8px;
  padding: 12px;
}

.product-section {
  background-color: #fff;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.section-title {
  font-size: 12px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.sort-menu {
  width: 100px;
}

:deep(.sort-menu .van-dropdown-menu__bar) {
  height: 32px;
  box-shadow: none;
}

.product-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

:deep(.van-card) {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

:deep(.van-card__footer) {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

:deep(.van-card__footer .van-button) {
  flex: 1;
}

.sales-text {
  font-size: 12px;
  color: #999;
}
</style>