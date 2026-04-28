<template>
  <view class="app">
    <slot />
  </view>
</template>

<script>
export default {
  onLaunch() {
    console.log('App Launch')
  }
}
</script>

<style>
page {
  background-color: #f5f7fa;
  color: #222;
  font-size: 28rpx;
}
</style>
