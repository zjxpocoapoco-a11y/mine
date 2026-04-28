<template>
  <view class="container">
    <view class="search-wrap">
      <input
        class="search-input"
        placeholder="输入关键词进行简单搜索"
        v-model="keyword"
      />
    </view>

    <view
      class="card"
      v-for="item in filteredList"
      :key="item.id"
      @click="goDetail(item.id)"
    >
      <text class="title">{{ item.title }}</text>
      <text class="summary">{{ item.summary }}</text>
    </view>

    <view class="empty" v-if="filteredList.length === 0">暂无匹配内容</view>
  </view>
</template>

<script>
import { articleList } from '@/common/mock.js'

export default {
  data() {
    return {
      keyword: '',
      list: articleList
    }
  },
  computed: {
    filteredList() {
      const word = this.keyword.trim().toLowerCase()
      if (!word) return this.list
      return this.list.filter((item) => {
        return (
          item.title.toLowerCase().includes(word) ||
          item.summary.toLowerCase().includes(word)
        )
      })
    }
  },
  methods: {
    goDetail(id) {
      uni.navigateTo({
        url: `/pages/detail/detail?id=${id}`
      })
    }
  }
}
</script>

<style scoped>
.container {
  padding: 24rpx;
}

.search-wrap {
  margin-bottom: 20rpx;
}

.search-input {
  background: #fff;
  border-radius: 12rpx;
  padding: 18rpx 20rpx;
}

.card {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 16rpx;
}

.title {
  display: block;
  font-weight: 600;
  margin-bottom: 12rpx;
}

.summary {
  color: #666;
  font-size: 24rpx;
}

.empty {
  margin-top: 40rpx;
  text-align: center;
  color: #999;
}
</style>
