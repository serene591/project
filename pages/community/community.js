// pages/community/community.js

// 获取当前时间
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
    postList: [],       // 帖子列表
    nowComment: '',     // 当前输入的评论
    forbiddenWords: ['赌博', '色情', '暴力', '诈骗', '毒品', '违法'] // 违禁词
  },

  // 页面显示时刷新帖子列表
  onShow() {
    const list = wx.getStorageSync('postList') || []
    this.setData({ postList: list })
  },

  // 点击右下角 + 跳转到发布页面
  goToPublish() {
    console.log("点击了发布按钮")
    wx.navigateTo({
      url: '/pages/fabu/fabu',
      fail: (err) => {
        console.error("跳转失败", err)
      }
    })
  },


  // 输入评论
  onCommentInput(e) {
    this.setData({ nowComment: e.detail.value })
  },

  // 违禁词检测
  checkBadWord(text) {
    const list = this.data.forbiddenWords
    for (let word of list) {
      if (text.includes(word)) return word
    }
    return false
  },

  // 发送评论
  sendComment(e) {
    const index = e.currentTarget.dataset.index
    const { nowComment, postList } = this.data

    // 非空判断
    if (!nowComment.trim()) {
      wx.showToast({ title: '请输入评论', icon: 'none' })
      return
    }

    // 违禁词检测
    const bad = this.checkBadWord(nowComment)
    if (bad) {
      wx.showToast({ title: `包含违禁词：${bad}`, icon: 'none' })
      return
    }

    // 组装评论
    const newCom = {
      content: nowComment.trim(),
      time: getTime()
    }

    // 加入对应帖子
    postList[index].comments.push(newCom)

    // 更新缓存
    wx.setStorageSync('postList', postList)

    this.setData({
      postList,
      nowComment: ''
    })

    wx.showToast({ title: '评论成功' })
  }
})