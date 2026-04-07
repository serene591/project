// pages/settings/settings.js
Page({
  data: {
    // 消息通知设置
    messageNotify: true,
    soundNotify: true,
    vibrateNotify: false,
    
    // 缓存大小
    cacheSize: '0KB',
    
    // 黑名单数量
    blockCount: 0
  },

  onLoad() {
    // 页面加载时获取设置
    this.getSettings();
    this.calculateCache();
  },

  onShow() {
    // 页面显示时刷新数据
    this.getSettings();
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 获取设置
  getSettings() {
    // 这里应该从本地存储或服务器获取设置
    const settings = wx.getStorageSync('app_settings') || {};
    
    this.setData({
      messageNotify: settings.messageNotify !== false,
      soundNotify: settings.soundNotify !== false,
      vibrateNotify: settings.vibrateNotify || false
    });
  },

  // 保存设置
  saveSettings() {
    const settings = {
      messageNotify: this.data.messageNotify,
      soundNotify: this.data.soundNotify,
      vibrateNotify: this.data.vibrateNotify
    };
    
    wx.setStorageSync('app_settings', settings);
  },

  // 切换新消息通知
  toggleMessageNotify(e) {
    this.setData({
      messageNotify: e.detail.value
    });
    this.saveSettings();
    
    wx.showToast({
      title: this.data.messageNotify ? '已开启' : '已关闭',
      icon: 'success',
      duration: 1500
    });
  },

  // 切换声音提醒
  toggleSoundNotify(e) {
    this.setData({
      soundNotify: e.detail.value
    });
    this.saveSettings();
  },

  // 切换振动提醒
  toggleVibrateNotify(e) {
    this.setData({
      vibrateNotify: e.detail.value
    });
    this.saveSettings();
  },

  // 计算缓存大小
  calculateCache() {
    wx.getStorageInfo({
      success: (res) => {
        const sizeKB = (res.currentSize / 1024).toFixed(2);
        this.setData({
          cacheSize: sizeKB + 'KB'
        });
      }
    });
  },

  // 清理缓存
  clearCache() {
    wx.showModal({
      title: '清理缓存',
      content: '确定要清理缓存吗？',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorage({
            success: () => {
              this.calculateCache();
              wx.showToast({
                title: '清理完成',
                icon: 'success'
              });
            }
          });
        }
      }
    });
  },

  // 跳转到账号安全
  goToAccount() {
    wx.navigateTo({
      url: '/pages/account/account'
    });
  },

  // 修改密码
  changePassword() {
    wx.navigateTo({
      url: '/pages/change-password/change-password'
    });
  },

  // 绑定手机
  bindPhone() {
    wx.navigateTo({
      url: '/pages/bind-phone/bind-phone'
    });
  },

  // 跳转到隐私中心
  goToPrivacy() {
    wx.navigateTo({
      url: '/pages/privacy/privacy'
    });
  },

  // 黑名单管理
  blockList() {
    wx.navigateTo({
      url: '/pages/block-list/block-list'
    });
  },

  // 关于我们
  aboutApp() {
    wx.navigateTo({
      url: '/pages/about/about'
    });
  },

  // 检查更新
  checkUpdate() {
    const updateManager = wx.getUpdateManager();
    
    updateManager.onCheckForUpdate((res) => {
      if (!res.hasUpdate) {
        wx.showToast({
          title: '已是最新版本',
          icon: 'success'
        });
      }
    });
    
    updateManager.onUpdateReady(() => {
      wx.showModal({
        title: '更新提示',
        content: '新版本已准备好，是否重启应用？',
        success: (res) => {
          if (res.confirm) {
            updateManager.applyUpdate();
          }
        }
      });
    });
  },

  // 显示退出登录对话框
  showLogoutDialog() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      confirmColor: '#F44336',
      success: (res) => {
        if (res.confirm) {
          this.logout();
        }
      }
    });
  },

  // 退出登录
  logout() {
    wx.showLoading({
      title: '退出中...',
    });
    
    setTimeout(() => {
      wx.hideLoading();
      
      // 清除用户登录信息
      wx.removeStorageSync('userInfo');
      wx.removeStorageSync('token');
      
      // 跳转到登录页
      wx.reLaunch({
        url: '/pages/index/index'
      });
    }, 1000);
  },

  // 显示注销账号对话框
  showDeleteDialog() {
    wx.showModal({
      title: '注销账号',
      content: '此操作将永久删除您的账号和所有数据，且不可恢复。确定继续吗？',
      confirmColor: '#F44336',
      success: (res) => {
        if (res.confirm) {
          this.deleteAccount();
        }
      }
    });
  },

  // 注销账号
  deleteAccount() {
    wx.showModal({
      title: '确认注销',
      content: '请输入"确认注销"以完成操作',
      editable: true,
      placeholderText: '确认注销',
      success: (res) => {
        if (res.confirm && res.content === '确认注销') {
          this.processDeleteAccount();
        } else if (res.confirm) {
          wx.showToast({
            title: '输入错误',
            icon: 'error'
          });
        }
      }
    });
  },

  // 处理注销账号
  processDeleteAccount() {
    wx.showLoading({
      title: '处理中...',
    });
    
    // 模拟注销请求
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '账号已注销',
        icon: 'success',
        duration: 2000
      });
      
      // 清除所有数据
      wx.clearStorage();
      
      // 跳转到首页
      setTimeout(() => {
        wx.reLaunch({
          url: '/pages/index/index'
        });
      }, 2000);
    }, 1500);
  },

  // 页面分享
  onShareAppMessage() {
    return {
      title: '设置 - 校园搭个伙',
      path: '/pages/settings/settings'
    };
  }
});