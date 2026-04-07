// pages/message/message.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    // 当前激活的标签页索引
    // 0=聊天, 1=系统通知, 2=出行提醒
    activeTab: 0,
    
    // 未读消息数量统计
    unreadChats: 3,    // 聊天未读数
    unreadNotices: 2,  // 系统通知未读数
    unreadAlerts: 1,   // 出行提醒未读数
    
    // 拼车聊天列表 - 修正：将.png改为.jpg
    chatList: [
      {
        id: 1,
        name: '张小北',
        // 修正：头像路径改为椰子碗jpg图片
        avatar: '/images/icons/bowl.jpg',  // 原来是 .png，改为 .jpg
        lastMessage: '我大概2:20到学校东门',
        time: '刚刚',
        unread: 3,
        route: '学校东门 → 万达广场',
        timeRange: '今天 14:30-15:00'
      },
      {
        id: 2,
        name: '李同学',
        // 修正：头像路径改为小猫jpg图片
        avatar: '/images/icons/cat.jpg',  // 原来是 .png，改为 .jpg
        lastMessage: '好的，我在西门等你',
        time: '昨天',
        unread: 0,
        route: '学校西门 → 高铁站',
        timeRange: '昨天 08:00-08:30'
      },
      {
        id: 3,
        name: '王学姐',
        // 修正：头像路径改为牛角包jpg图片
        avatar: '/images/icons/croissant.jpg',  // 原来是 .png，改为 .jpg
        lastMessage: '拼车费用已AA',
        time: '前天',
        unread: 0,
        route: '图书馆 → 市中心',
        timeRange: '前天 18:00-18:30'
      }
    ],
    
    // 系统通知列表
    noticeList: [
      {
        id: 1,
        type: 'system',
        icon: '📢',
        title: '系统维护通知',
        description: '今晚00:00-02:00系统维护，请合理安排拼车',
        time: '今天 10:00',
        status: 'read'
      },
      {
        id: 2,
        type: 'payment',
        icon: '💰',
        title: '支付成功',
        description: '您与李同学的拼车费用已支付成功',
        time: '昨天 8:40',
        status: 'pending'
      },
      {
        id: 3,
        type: 'verify',
        icon: '✅',
        title: '实名认证通过',
        description: '您的学生认证已通过，可以享受学生优惠',
        time: '前天 09:00',
        status: 'read'
      }
    ],
    
    // 出行提醒列表
    alertList: [
      {
        id: 1,
        icon: '🚗',
        title: '即将出发',
        description: '您与张小北的拼车即将在30分钟后出发',
        time: '今天 14:00',
        vehicle: '白色大众',
        people: 2,
        price: 5,
        status: 'pending'
      },
      {
        id: 2,
        icon: '📍',
        title: '行程变更',
        description: '王学姐修改了上车地点',
        time: '前天 20:00',
        vehicle: '黑色丰田',
        people: 4,
        price: 20,
        status: 'confirmed'
      }
    ]
  },

  /**
   * 页面加载时执行
   */
  onLoad: function(options) {
    console.log('消息页面加载');
    this.checkUnreadMessages();
  },

  /**
   * 页面显示时执行
   */
  onShow: function() {
    this.refreshMessages();
  },

  /**
   * 切换标签页
   */
  switchTab: function(e) {
    const index = parseInt(e.currentTarget.dataset.index);
    this.setData({
      activeTab: index
    });
  },

  /**
   * 搜索消息
   */
  searchMessage: function() {
    wx.showToast({
      title: '搜索功能开发中',
      icon: 'none'
    });
  },

  /**
   * 前往设置页面
   */
  goToSettings: function() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    });
  },

  /**
   * 打开聊天窗口
   */
  openChat: function(e) {
    const chatId = e.currentTarget.dataset.id;
    const chat = this.data.chatList.find(item => item.id === chatId);
    
    console.log('打开聊天:', chat.name);
    
    wx.navigateTo({
      url: `/pages/chat/chat?id=${chatId}&name=${chat.name}`,
      fail: () => {
        // 如果聊天页面不存在，跳转到首页
        wx.switchTab({
          url: '/pages/index/index'
        });
      }
    });
  },

  /**
   * 查看系统通知
   */
  viewNotice: function(e) {
    const noticeId = e.currentTarget.dataset.id;
    const notice = this.data.noticeList.find(item => item.id === noticeId);
    
    wx.showModal({
      title: notice.title,
      content: notice.description,
      showCancel: false
    });
    
    // 标记为已读
    this.markAsRead('notice', noticeId);
  },

  /**
   * 查看出行提醒
   */
  viewAlert: function(e) {
    const alertId = e.currentTarget.dataset.id;
    const alert = this.data.alertList.find(item => item.id === alertId);
    
    wx.showModal({
      title: alert.title,
      content: `行程：${alert.description}\n车辆：${alert.vehicle}\n人数：${alert.people}人\n费用：${alert.price}元/人`,
      showCancel: false
    });
  },

  /**
   * 确认出行提醒
   */
  confirmAlert: function(e) {
    const alertId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认出行',
      content: '确定要确认这个行程吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '已确认出行',
            icon: 'success'
          });
          
          // 更新提醒状态
          this.updateAlertStatus(alertId, 'confirmed');
        }
      }
    });
    
    e.stopPropagation(); // 阻止事件冒泡
  },

  /**
   * 取消出行提醒
   */
  cancelAlert: function(e) {
    const alertId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '取消行程',
      content: '确定要取消这个行程吗？',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '已取消行程',
            icon: 'success'
          });
          
          // 移除提醒
          this.removeAlert(alertId);
        }
      }
    });
    
    e.stopPropagation(); // 阻止事件冒泡
  },

  /**
   * 前往寻找拼车搭子
   */
  goToFindPartner: function() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  },

  /**
   * 发起新聊天
   */
  startNewChat: function() {
    wx.showActionSheet({
      itemList: ['从拼车历史选择', '搜索用户', '扫一扫加好友'],
      success: (res) => {
        const methods = [
          () => wx.navigateTo({ url: '/pages/history/history' }),
          () => wx.navigateTo({ url: '/pages/search/search' }),
          () => wx.scanCode({
            success: (scanRes) => {
              console.log('扫描结果:', scanRes);
              wx.showToast({
                title: '扫码成功',
                icon: 'success'
              });
            }
          })
        ];
        
        if (methods[res.tapIndex]) {
          methods[res.tapIndex]();
        }
      }
    });
  },

  /**
   * 检查未读消息数量
   */
  checkUnreadMessages: function() {
    const unreadChats = this.data.chatList.reduce((total, item) => total + item.unread, 0);
    const unreadNotices = this.data.noticeList.filter(item => item.status !== 'read').length;
    const unreadAlerts = this.data.alertList.filter(item => item.status === 'pending').length;
    
    this.setData({
      unreadChats,
      unreadNotices,
      unreadAlerts
    });
  },

  /**
   * 标记消息为已读
   */
  markAsRead: function(type, id) {
    if (type === 'chat') {
      const chatList = this.data.chatList.map(item => {
        if (item.id === id) {
          return { ...item, unread: 0 };
        }
        return item;
      });
      this.setData({ chatList }, this.checkUnreadMessages);
    } else if (type === 'notice') {
      const noticeList = this.data.noticeList.map(item => {
        if (item.id === id) {
          return { ...item, status: 'read' };
        }
        return item;
      });
      this.setData({ noticeList }, this.checkUnreadMessages);
    }
  },

  /**
   * 更新出行提醒状态
   */
  updateAlertStatus: function(id, status) {
    const alertList = this.data.alertList.map(item => {
      if (item.id === id) {
        return { ...item, status };
      }
      return item;
    });
    this.setData({ alertList }, this.checkUnreadMessages);
  },

  /**
   * 移除出行提醒
   */
  removeAlert: function(id) {
    const alertList = this.data.alertList.filter(item => item.id !== id);
    this.setData({ alertList }, this.checkUnreadMessages);
  },

  /**
   * 刷新消息列表
   */
  refreshMessages: function() {
    console.log('刷新消息列表');
    this.checkUnreadMessages();
  },

  /**
   * 下拉刷新
   */
  onPullDownRefresh: function() {
    wx.showToast({
      title: '刷新中...',
      icon: 'loading'
    });
    
    setTimeout(() => {
      this.refreshMessages();
      wx.stopPullDownRefresh();
      wx.showToast({
        title: '刷新完成',
        icon: 'success'
      });
    }, 1000);
  },

  /**
   * 分享页面
   */
  onShareAppMessage: function() {
    return {
      title: '校园搭个伙 - 拼车更便捷',
      path: '/pages/message/message'
    };
  }
});