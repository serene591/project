// pages/car/car.js
Page({
  data: {
    // 表单数据
    startLocation: '',
    endLocation: '',
    departureTime: '',
    remark: '',
    

    isGettingLocation: false,  // 新增：防止重复点击
  latitude: 39.90923,
  longitude: 116.397428,

  // 获取用户当前位置（优化的版本）
getUserLocation() {
  // 防止重复点击
  if (this.data.isGettingLocation) return;
  
  this.setData({ isGettingLocation: true });
  
  wx.showLoading({
    title: '定位中...',
  });
  
  wx.getLocation({
    type: 'gcj02',  // 腾讯地图坐标
    success: (res) => {
      console.log('定位成功:', res);
      this.setData({
        latitude: res.latitude,
        longitude: res.longitude
      });
      
      wx.hideLoading();
      wx.showToast({
        title: '定位成功',
        icon: 'success',
        duration: 1500
      });
    },
    fail: (err) => {
      console.error('定位失败:', err);
      wx.hideLoading();
      
      // 根据错误类型给出不同提示
      if (err.errMsg.includes('auth deny') || err.errMsg.includes('permission denied')) {
        wx.showModal({
          title: '定位权限被拒',
          content: '请在手机设置中开启位置权限，或点击下方按钮前往设置',
          showCancel: true,
          cancelText: '取消',
          confirmText: '去设置',
          success: (modalRes) => {
            if (modalRes.confirm) {
              wx.openSetting();  // 打开设置页面
            }
          }
        });
      } else if (err.errMsg.includes('fail system permission denied')) {
        wx.showToast({
          title: '请开启手机定位',
          icon: 'none'
        });
      } else {
        wx.showToast({
          title: '定位失败，请重试',
          icon: 'none'
        });
      }
    },
    complete: () => {
      this.setData({ isGettingLocation: false });
    }
  });
},

// 检查定位支持的函数
checkLocationSupport() {
  wx.getSystemInfo({
    success: (res) => {
      console.log('系统信息:', res);
      console.log('是否支持定位:', res.locationEnabled);
    }
  });
},

    // 地图数据
    latitude: 39.90923,
    longitude: 116.397428,
    scale: 16,
    
    // 标记点位置
    markers: [
      {
        id: 1,
        latitude: 39.90923,
        longitude: 116.397428,
        title: '起点',
        iconPath: '/images/start.png',
        width: 20,
        height: 20
      },
      {
        id: 2,
        latitude: 39.91923,
        longitude: 116.407428,
        title: '终点',
        iconPath: '/images/end.png',
        width: 20,
        height: 20
      }
    ]
  },

  onLoad() {
    // 页面加载时获取当前位置

    this.checkLocationSupport();  // 检查定位支持
  this.getUserLocation();       // 获取定位
     // 设置默认日期为今天（新增）
  const today = this.formatDate(new Date());
  this.setData({
    departureDate: today,
    minDate: today  // 限制不能选择今天之前的日期
  });
  },

  // 格式化日期为 YYYY-MM-DD
formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
},

  // 获取当前位置
  getCurrentLocation() {
    wx.getLocation({
      type: 'gcj02',
      success: (res) => {
        this.setData({
          latitude: res.latitude,
          longitude: res.longitude
        });
      },
      fail: (err) => {
        console.error('获取位置失败：', err);
        wx.showToast({
          title: '获取位置失败',
          icon: 'none'
        });
      }
    });
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 刷新位置
  refreshLocation() {
    this.getCurrentLocation();
    wx.showToast({
      title: '位置已刷新',
      icon: 'success'
    });
  },

  // 地图放大
  zoomIn() {
    if (this.data.scale < 20) {
      this.setData({
        scale: this.data.scale + 1
      });
    }
  },

  // 地图缩小
  zoomOut() {
    if (this.data.scale > 3) {
      this.setData({
        scale: this.data.scale - 1
      });
    }
  },

  // 出发地输入
  onStartInput(e) {
    this.setData({
      startLocation: e.detail.value
    });
  },

  // 目的地输入
  onEndInput(e) {
    this.setData({
      endLocation: e.detail.value
    });
  },

  // 备注输入
  onRemarkInput(e) {
    this.setData({
      remark: e.detail.value
    });
  },

  // 清除出发地
  clearStart() {
    this.setData({
      startLocation: ''
    });
  },

  // 清除目的地
  clearEnd() {
    this.setData({
      endLocation: ''
    });
  },

  // 日期时间相关（新增）
  departureDate: '',      // 新增：日期，格式 "2026-03-20"
  departureTime: '',      // 时间，格式 "14:30"
  minDate: '2026-01-01',  // 最小可选日期
  maxDate: '2026-12-31',  // 最大可选日期
  
  // 日期选择变化
onDateChange(e) {
  this.setData({
    departureDate: e.detail.value
  });
},

  // 时间选择变化
  onTimeChange(e) {
    this.setData({
      departureTime: e.detail.value
    });
  },

  // 提交表单
  submitForm() {
    const { startLocation, endLocation, departureTime } = this.data;
    
    // 验证表单
    if (!startLocation.trim()) {
      wx.showToast({
        title: '请填写出发地',
        icon: 'none'
      });
      return;
    }
    
    if (!endLocation.trim()) {
      wx.showToast({
        title: '请填写目的地',
        icon: 'none'
      });
      return;
    }
    
    if (!departureDate) {  // 新增：验证日期
      wx.showToast({
        title: '请选择出发日期',
        icon: 'none'
      });
      return;
    }
    
    if (!departureTime) {
      wx.showToast({
        title: '请选择出发时间',
        icon: 'none'
      });
      return;
    }

    // 组合日期时间
  const fullDateTime = `${departureDate} ${departureTime}`;
  console.log('完整出发时间:', fullDateTime);
    
    // 显示加载中
    wx.showLoading({
      title: '发布中...',
    });
    
    // 模拟提交到服务器
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '拼车信息已发布',
        icon: 'success',
        duration: 2000
      });
      
      // 返回上一页
      setTimeout(() => {
        wx.navigateBack();
      }, 2000);
    }, 1500);
  },

  // 页面卸载
  onUnload() {
    // 清理工作
  }
});