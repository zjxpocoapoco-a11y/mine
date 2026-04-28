export const articleList = [
  {
    id: 1,
    title: 'uni-app 快速入门',
    summary: '使用 uni-app 快速构建跨端应用的关键步骤。',
    content: 'uni-app 基于 Vue 语法，支持一套代码多端运行。你可以通过 pages.json 配置页面，通过组件快速搭建应用。'
  },
  {
    id: 2,
    title: '页面跳转与参数传递',
    summary: '演示如何从列表页跳转到详情页并读取参数。',
    content: '在列表页中通过 uni.navigateTo 进行跳转，拼接 query 参数；在详情页 onLoad 中读取参数并渲染对应内容。'
  },
  {
    id: 3,
    title: '状态管理小技巧',
    summary: '示例：实现一个简单点赞功能。',
    content: '你可以使用页面 data 存储点赞状态，并在点击时切换状态。复杂场景可引入 Pinia 或 Vuex。'
  }
]
