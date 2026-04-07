// pages/mine/mine.js
Page({
  data: {
    // 用户数据
    userInfo: {
      avatar: '/images/icons/avatar.jpg',
      name: '黄敏仪',
      userId: 'GDMU25209666888',
      credit: 100,
      posts: 12,
      friends: 36,
      likes: 128,
      badges: ['VIP'],
      tags: ['广东医科大学', '生物医学工程学院', '大一']
    }
  },

  onLoad() {
    // 页面加载时获取用户信息
    this.loadUserInfo();
  },

  onShow() {
    // 页面显示时刷新数据
    this.refreshData();
  },

  // 加载用户信息
  loadUserInfo() {
    // 这里可以替换为真实API调用
    wx.showLoading({ title: '加载中' });
    
    setTimeout(() => {
      wx.hideLoading();
      // 模拟从服务器获取数据
      this.setData({
        'userInfo.credit': 100 + Math.floor(Math.random() * 20)
      });
    }, 500);
  },

  // 刷新数据
  refreshData() {
    console.log('刷新个人页面数据');
  },

  // 编辑个人简介
  editIntro() {
    wx.showModal({
      title: '编辑简介',
      content: '确定要编辑个人简介吗？',
      success: (res) => {
        if (res.confirm) {
          wx.navigateTo({
            url: '/pages/edit-intro/edit-intro'
          });
        }
      }
    });
  },

  // 编辑资料
  goToEdit() {
    wx.navigateTo({
      url: '/pages/edit-profile/edit-profile'
    });
  },

  // 跳转到我的发布
  goToMyPosts() {
    wx.navigateTo({
      url: '/pages/my-posts/my-posts'
    });
  },

  // 跳转到我的好友
  goToFriends() {
    wx.navigateTo({
      url: '/pages/friends/friends'
    });
  },

  // 跳转到我的赞过
  goToLikes() {
    wx.navigateTo({
      url: '/pages/likes/likes'
    });
  },

  // 跳转到浏览记录
  goToHistory() {
    wx.navigateTo({
      url: '/pages/history/history'
    });
  },

  // 跳转到我的收藏
  goToCollection() {
    wx.navigateTo({
      url: '/pages/collection/collection'
    });
  },

  // 跳转到我的钱包
  goToWallet() {
    wx.navigateTo({
      url: '/pages/wallet/wallet'
    });
  },

  // 跳转到意见反馈
  goToFeedback() {
    wx.navigateTo({
      url: '/pages/feedback/feedback'
    });
  },

  // 跳转到设置
  goToSettings() {
    wx.navigateTo({
      url: '/pages/setting/setting'
    });
  },

  // 分享名片
  shareProfile() {
    wx.showActionSheet({
      itemList: ['分享给好友', '分享到朋友圈', '保存二维码'],
      success: (res) => {
        const methods = ['shareToFriend', 'shareToMoment', 'saveQRCode'];
        if (methods[res.tapIndex]) {
          this[methods[res.tapIndex]]();
        }
      }
    });
  },

  // 分享给好友
  shareToFriend() {
    wx.showToast({
      title: '已复制分享链接',
      icon: 'success'
    });
  },

  // 分享到朋友圈
  shareToMoment() {
    wx.showToast({
      title: '生成分享图中...',
      icon: 'success'
    });
  },

  // 保存二维码
  saveQRCode() {
    wx.showToast({
      title: '二维码已保存',
      icon: 'success'
    });
  },

  // 页面分享
  onShareAppMessage() {
    return {
      title: '校园搭个伙 - 个人主页',
      path: '/pages/mine/mine',
      imageUrl: '/images/share-cover.jpg'
    };
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.loadUserInfo();
    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  }
});