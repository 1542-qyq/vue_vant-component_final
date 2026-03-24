<template>
  <div>
    <ActionBar>
      <ActionBarIcon icon="chat-o" text="客服" />
      <ActionBarIcon icon="cart-o" text="购物车" />
      <ActionBarButton type="danger" text="立即购买" />
    </ActionBar>
  </div>
</template>

<script setup>
import { ActionBar, ActionBarIcon, ActionBarButton } from 'vant'
</script>

<style>
</style>
