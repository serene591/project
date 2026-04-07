// pages/fabu/fabu.js

// 获取时间
const getTime = () => {
  const date = new Date()
  const y = date.getFullYear()
  const m = (date.getMonth() + 1).toString().padStart(2, '0')
  const d = date.getDate().toString().padStart(2, '0')
  const h = date.getHours().toString().padStart(2, '0')
  const min = date.getMinutes().toString().padStart(2, '0')
  return `${y}-${m}-${d} ${h}:${min}`
}

Page({
  data: {
    title: '',
    content: '',
    // 违禁词列表
    forbiddenWords: ['赌博', '色情', '暴力', '诈骗', '毒品', '攻击', '违法', '脏话', '约炮', '代跑', '代课']
  },

  // 输入标题
  inputTitle(e) {
    this.setData({ title: e.detail.value })
  },

  // 输入内容
  inputContent(e) {
    this.setData({ content: e.detail.value })
  },

  // 违禁词检测
  checkBadWord(text) {
    const list = this.data.forbiddenWords
    for (let word of list) {
      if (text.includes(word)) return word
    }
    return false
  },

  // 发布帖子
  publish() {
    const { title, content } = this.data

    // 判空
    if (!title.trim() || !content.trim()) {
      wx.showToast({ title: '标题和内容不能为空', icon: 'none' })
      return
    }

    // 检测标题违禁词
    const badTitle = this.checkBadWord(title)
    if (badTitle) {
      wx.showToast({ title: `标题含违禁词：${badTitle}`, icon: 'none' })
      return
    }

    // 检测内容违禁词
    const badContent = this.checkBadWord(content)
    if (badContent) {
      wx.showToast({ title: `内容含违禁词：${badContent}`, icon: 'none' })
      return
    }

    // 构建新帖子
    const newPost = {
      title: title.trim(),
      content: content.trim(),
      time: getTime(),
      comments: []
    }

    // 获取本地已有帖子
    const oldList = wx.getStorageSync('postList') || []

    // 新帖子放在最前面
    const newList = [newPost, ...oldList]

    // 保存到本地
    wx.setStorageSync('postList', newList)

    // 提示并返回
    wx.showToast({ title: '发布成功' })
    setTimeout(() => {
      wx.navigateBack()
    }, 1500)
  }
})