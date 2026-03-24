<template>
  <div class="message-container">
    <van-cell-group>
      <van-cell 
        v-for="item in lists" 
        :key="item.title" 
        center 
        :icon="item.img" 
        :title="item.title"  
        :value="item.value" 
        :label="item.label"
      />
    </van-cell-group>
  </div>
</template>

<script setup>
const lists=[
  {
    img: '/images/avatar1.jpg',
    title: '食品旗舰店',
    value: '星期一',
    label: "您有一条店铺消息"
  },
  {
    img: '/images/avatar2.jpg',
    title: '水果旗舰店',
    value: '星期二',
    label: "亲爱的果粉："
  },
  {
    img: '/images/avatar3.png',
    title: '订阅号消息',
    value: '星期日',
    label: "水果旗舰店：【新到水果新品————粑粑柑、砂糖橘】"
  },
  {
    img: '/images/avatar4.png',
    title: '消息号内容',
    value: '星期一',
    label: "食品旗舰店：大量新品到货，速来选购"
  }
]
</script>

<style lang="less" scoped>
.message-container {
  width: 100%;
  min-height: 100vh;
  background-color: #f7f8fa;
}

.van-cell-group {
  padding-top: 0;
}

:deep(.van-cell){
  width: 100%;
  padding-left: 0;
  padding-right: 16px;
  
  .van-cell__left-icon {
    width: 40px;
    height: 40px;
    margin-left: 16px;
    .van-icon__image {
      width: 100%;
      height: 100%;
    }
  }
  .van-cell__title {
    .van-cell__label {
      text-overflow: ellipsis;
      overflow: hidden;
      width: 165px;
    }
  } 
}
</style>