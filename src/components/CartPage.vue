<template>
    <van-swipe-cell 
        v-for="product in cartItems" 
        :key="product.id" 
        :right-width="100" 
        :before-close="(params) => beforeClose(params, product.id)"
    >
        <van-card
        :price="product.price.toFixed(2)"
        :desc="product.desc"
        :title="product.title"
        class="goods-card"
        :thumb="product.thumb"
        :num="product.quantity"
        @touchstart="handleTouchStart($event, product.detailId)"
        @touchmove="handleTouchMove"
        @touchend="handleTouchEnd"
    >
        <!-- 使用num插槽自定义数量显示，在插槽中通过{{ quantity }}显示并控制数量值 -->
        <template #num>
            <div style="display: flex; align-items: center; padding: 8px 16px; justify-content: flex-end;">
                <van-button size="mini" type="default" @click.stop="decrease(product.detailId)" @touchstart.stop.prevent @touchend.stop.prevent>-</van-button>
                <span style="margin: 0 10px; min-width: 30px; text-align: center; font-size: 16px;">{{ product.quantity }}</span>
                <van-button size="mini" type="default" @click.stop="increase(product.detailId)" @touchstart.stop.prevent @touchend.stop.prevent>+</van-button>
            </div>
        </template>
    </van-card>
    
    <template #right>
        <van-button text="删除" type="danger" class="delete-button" style="width: 100px; height: 100%; border-radius: 0; padding: 0; display: block;"></van-button>
    </template>
        
    </van-swipe-cell>
</template>

<script setup> 
    import { ref, computed, watch } from 'vue';
    import { showConfirmDialog, Toast } from 'vant';
    
    const emit = defineEmits(['open-product-detail', 'update-cart-item', 'delete-from-cart']);
    const props = defineProps({
        cartItems: {
            type: Array,
            default: () => []
        }
    });
    
    // 触摸事件相关状态
    const touchStartX = ref(0);
    const isSwiping = ref(false);
    const currentProductId = ref(null);
    
    // 计算总价 - 遍历所有商品计算总和
    const totalPrice = computed(() => {
        return props.cartItems.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);
    });
    
    // 计算总数量
    const quantity = computed(() => {
        return props.cartItems.reduce((sum, item) => sum + item.quantity, 0);
    });
    
    // 结算功能
    const checkout = () => {
        const totalQuantity = cartItems.value.reduce((sum, item) => sum + item.quantity, 0);
        Toast(`已结算 ${totalQuantity} 件商品，总价：¥${totalPrice.value.toFixed(2)}`);
    };
    
    // 暴露方法和属性给父组件
    defineExpose({
        checkout,
        totalPrice,
        quantity
    });
    
    // 减少特定商品数量
    const decrease = (productId) => {
        // 使用detailId查找商品
        const product = props.cartItems.find(item => item.detailId === productId);
        if (product && product.quantity > 1) {
            emit('update-cart-item', { productId, quantity: product.quantity - 1 });
        }
    };
    
    // 增加特定商品数量
    const increase = (productId) => {
        // 使用detailId查找商品
        const product = props.cartItems.find(item => item.detailId === productId);
        if (product) {
            emit('update-cart-item', { productId, quantity: product.quantity + 1 });
        }
    };
    
    // 触摸开始事件
    const handleTouchStart = (event, productId) => {
        touchStartX.value = event.touches[0].clientX;
        isSwiping.value = false;
        currentProductId.value = productId;
    };
    
    // 触摸移动事件
    const handleTouchMove = (event) => {
        const touchX = event.touches[0].clientX;
        const diffX = Math.abs(touchX - touchStartX.value);
        // 如果水平移动距离超过10px，认为是滑动操作
        if (diffX > 10) {
            isSwiping.value = true;
        }
    };
    
    // 触摸结束事件
    const handleTouchEnd = () => {
        // 只有在没有发生滑动的情况下，才触发详情页跳转
        if (!isSwiping.value && currentProductId.value) {
            openProductDetail(currentProductId.value);
        }
        // 重置状态
        isSwiping.value = false;
        currentProductId.value = null;
    };
    
    const openProductDetail = (productId) => {
        // 触发事件，通知父组件导航到商品详情页
        emit('open-product-detail', productId);
        console.log('Navigate to product detail:', productId);
    };
    
    
    const beforeClose = ({ position }, productId) => {
        // 查找对应的商品，获取正确的删除ID
        const product = props.cartItems.find(item => item.id === productId);
        const deleteId = product ? product.detailId : productId;
        
        switch(position){
            case 'left':
            case 'cell':
            case 'outside':
                return true;
            case 'right':
                return new Promise((resolve)=>{
                    showConfirmDialog({
                        title:'确认删除吗？',
                        confirmButtonText:'确定',
                        cancelButtonText:'取消'
                    }).then(()=>{
                        // 通知父组件删除商品
                        emit('delete-from-cart', deleteId);
                        // 显示删除成功提示
                        Toast('商品已删除');
                        resolve(true);
                    }).catch(()=>{
                        resolve(false);
                    });
                });
        }
    }
</script>

<style>
    .goods-card {
        margin-bottom: 10px;
        width: 100%;
    }
    .delete-button {
        margin-left: 1px;
    }
    .van-swipe-cell__right {
        padding: 0;
        height: 100%;
    }
</style>