<template>
  <view class="container" v-if="detail">
    <text class="title">{{ detail.title }}</text>
    <text class="content">{{ detail.content }}</text>

    <button class="like-btn" type="primary" @click="toggleLike">
      {{ liked ? '已点赞，点击取消' : '点赞' }}
    </button>
  </view>

  <view class="container" v-else>
    <text>未找到对应内容</text>
  </view>
</template>

<script>
import { articleList } from '@/common/mock.js'

export default {
  data() {
    return {
      detail: null,
      liked: false
    }
  },
  onLoad(options) {
    const id = Number(options.id)
    this.detail = articleList.find((item) => item.id === id) || null
  },
  methods: {
    toggleLike() {
      this.liked = !this.liked
      uni.showToast({
        title: this.liked ? '点赞成功' : '已取消点赞',
        icon: 'none'
      })
    }
  }
}
</script>

<style scoped>
.container {
  padding: 24rpx;
}

.title {
  display: block;
  font-size: 36rpx;
  font-weight: 700;
  margin-bottom: 20rpx;
}

.content {
  display: block;
  color: #444;
  line-height: 1.8;
  margin-bottom: 36rpx;
}

.like-btn {
  width: 100%;
}
</style>
