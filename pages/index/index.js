// index.js
Page({
  data: {
    // 首页基础数据（可根据需求扩展）
    navList: [
      { name: '娱乐', path: '/pages/play/play' },
      { name: '拼车', path: '/pages/car/car' },
      { name: '学习', path: '/pages/study/study' },
      { name: '消息', path: '/pages/message/message' },
      { name: '我的', path: '/pages/mine/mine' },
      { name: '运动搭子', path: '/pages/sport-partner/sport-partner' }
    ]
  },
  
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function(options) {
    console.log('首页加载完成');
  },
  
 /**
   * 跳转到社区页面
   */
  goToCommunity: function() {
    this.navigateToPage('/pages/community/community', '社区页面');
  },

  /**
   * 跳转到娱乐页面
   */
  goToplay: function() {
    this.navigateToPage('/pages/play/play', '娱乐页面');
  },
  
  /**
   * 跳转到拼车页面
   */
  goToCar: function() {
    this.navigateToPage('/pages/car/car', '拼车页面');
  },

  /**
   * 跳转到学习页面
   */
  goToStudy: function() {
    this.navigateToPage('/pages/study/study', '学习页面');
  },

  /**
   * 跳转到消息页面
   */
  goToMessage: function() {
    this.navigateToPage('/pages/message/message', '消息页面');
  },

  /**
   * 跳转到我的页面
   */
  goToMine: function() {
    this.navigateToPage('/pages/mine/mine', '我的页面');
  },

  /**
   * 新增：跳转到运动搭子页面（解决之前的报错）
   */
  goToSport: function() {
    this.navigateToPage('/pages/sport/sport', '运动页面');
  },

  /**
   * 通用页面跳转方法（封装重复逻辑，减少冗余）
   * @param {string} url 页面路径
   * @param {string} pageName 页面名称（用于日志和提示）
   */
  navigateToPage: function(url, pageName) {
    console.log(`跳转到${pageName}，路径：${url}`);
    
    wx.navigateTo({
      url: url,
      success: function() {
        console.log(`${pageName}跳转成功`);
      },
      fail: function(err) {
        console.error(`${pageName}跳转失败:`, err);
        wx.showToast({
          title: `${pageName}不存在`,
          icon: 'error',
          duration: 2000
        });
      }
    });
  }
});