// pages/sport-partner/sport-partner.js
Page({
  data: {
    // 运动选择
    defaultSport: {
      type: '校园跑',
      sport: '校园跑'
    },
    // 统一初始化，避免冲突
    sportData: {
      type: '校园跑',
      sport: '校园跑'
    },

    // 运动类型
    sportType: '长期运动',
    
    // 时间选择（仅短期运动显示）
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
    
    // 人数设置
    requiredPeople: '',
    currentPeople: '',
    peopleHint: '',
    
    // 地点选择（校内/校外）- 补充默认值
    location: '校内',
    
    // 备注
    remark: ''
  },

  onLoad: function(options) {
    // 获取当前日期和时间
    const now = new Date();
    const today = this.formatDate(now);
    const time = this.formatTime(now);
    
    this.setData({
      startDate: today,
      endDate: today,
      startTime: '09:00',
      endTime: '10:00',
      // 默认为校内（已在data中初始化，可省略）
      location: '校内',
      // 默认人数
      currentPeople: '1'
    });
  },

  // 运动选择变化
  onSportChange: function(e) {
    const sportData = e.detail;
    console.log('选择的运动:', sportData);
    this.setData({ sportData });
  },

  // 运动类型选择（仅保留这一个定义）
  onSportTypeSelect: function(e) {
    const type = e.currentTarget.dataset.type;
    this.setData({ 
      sportType: type 
    });
  },

  // 时间选择
  onStartDateChange: function(e) {
    this.setData({ startDate: e.detail.value });
  },

  onStartTimeChange: function(e) {
    this.setData({ startTime: e.detail.value });
  },

  onEndDateChange: function(e) {
    this.setData({ endDate: e.detail.value });
  },

  onEndTimeChange: function(e) {
    this.setData({ endTime: e.detail.value });
  },

  // 人数输入
  onRequiredPeopleInput: function(e) {
    const value = e.detail.value;
    
    // 验证是否为数字
    if (!/^\d*$/.test(value)) {
      wx.showToast({
        title: '请输入数字',
        icon: 'none'
      });
      return;
    }
    
    // 验证数字范围
    const num = parseInt(value) || 0;
    if (num > 100) {
      wx.showToast({
        title: '人数不能超过100',
        icon: 'none'
      });
      this.setData({ requiredPeople: '100' });
      return;
    }
    
    this.setData({ requiredPeople: value }, () => {
      this.checkPeopleNumber();
    });
  },

  onCurrentPeopleInput: function(e) {
    const value = e.detail.value;
    
    // 验证是否为数字
    if (!/^\d*$/.test(value)) {
      wx.showToast({
        title: '请输入数字',
        icon: 'none'
      });
      return;
    }
    
    // 验证数字范围
    const num = parseInt(value) || 0;
    if (num > 100) {
      wx.showToast({
        title: '人数不能超过100',
        icon: 'none'
      });
      this.setData({ currentPeople: '100' });
      return;
    }
    
    this.setData({ currentPeople: value }, () => {
      this.checkPeopleNumber();
    });
  },

  // 检查人数逻辑
  checkPeopleNumber: function() {
    const required = parseInt(this.data.requiredPeople) || 0;
    const current = parseInt(this.data.currentPeople) || 0;
    
    if (required > 0 && current > 0) {
      if (current > required) {
        this.setData({
          peopleHint: '⚠️ 已有人数不能大于所需人数'
        });
      } else if (current === required) {
        this.setData({
          peopleHint: '✅ 人数已满'
        });
      } else {
        this.setData({
          peopleHint: `还需 ${required - current} 人`
        });
      }
    } else {
      this.setData({ peopleHint: '' });
    }
  },

  // 场地选择（仅保留这一个定义）
  onLocationSelect: function(e) {
    const location = e.currentTarget.dataset.location;
    this.setData({ location });
  },

  // 备注输入
  onRemarkInput: function(e) {
    this.setData({ remark: e.detail.value });
  },

  // 提交表单
  onSubmit: function() {
    // 验证运动项目
    if (!this.data.sportData || !this.data.sportData.sport) {
      wx.showToast({
        title: '请选择运动项目',
        icon: 'none'
      });
      return;
    }
    
    // 验证运动类型
    if (!this.data.sportType) {
      wx.showToast({
        title: '请选择运动类型',
        icon: 'none'
      });
      return;
    }
    
    // 如果是短期运动，验证时间
    if (this.data.sportType === '短期运动') {
      if (!this.data.startDate || !this.data.startTime || 
          !this.data.endDate || !this.data.endTime) {
        wx.showToast({
          title: '请选择完整的运动时间',
          icon: 'none'
        });
        return;
      }
      
      // 验证时间逻辑
      if (!this.validateTime()) {
        return;
      }
    }
    
    // 验证人数
    const required = parseInt(this.data.requiredPeople) || 0;
    const current = parseInt(this.data.currentPeople) || 0;
    
    if (required <= 0) {
      wx.showToast({
        title: '请输入所需人数',
        icon: 'none'
      });
      return;
    }
    
    if (current <= 0) {
      wx.showToast({
        title: '请输入已有人数',
        icon: 'none'
      });
      return;
    }
    
    if (current > required) {
      wx.showToast({
        title: '已有人数不能大于所需人数',
        icon: 'none'
      });
      return;
    }
    
    // 验证场地
    if (!this.data.location) {
      wx.showToast({
        title: '请选择场地',
        icon: 'none'
      });
      return;
    }
    
    // 构建表单数据
    const formData = {
      sportData: this.data.sportData,
      sportType: this.data.sportType,
      timeInfo: this.getTimeInfo(),
      people: {
        required: required,
        current: current,
        remaining: required - current
      },
      location: this.data.location,
      remark: this.data.remark,
      createTime: new Date().toISOString()
    };
    
    console.log('提交的表单数据:', formData);
    
    // 显示加载中
    wx.showLoading({
      title: '发布中...',
      mask: true
    });
    
    // 模拟网络请求
    setTimeout(() => {
      wx.hideLoading();
      
      wx.showToast({
        title: '发布成功',
        icon: 'success',
        duration: 2000
      });
      
      // 跳转到结果页面
      setTimeout(() => {
        wx.redirectTo({
          url: '/pages/sport-result/sport-result?data=' + encodeURIComponent(JSON.stringify(formData))
        });
      }, 1500);
      
    }, 1500);
  },

  // 验证时间逻辑
  validateTime: function() {
    const { startDate, startTime, endDate, endTime } = this.data;
    
    // 比较日期
    if (endDate < startDate) {
      wx.showToast({
        title: '结束日期不能早于开始日期',
        icon: 'none'
      });
      return false;
    }
    
    // 如果同一天，比较时间
    if (endDate === startDate && endTime <= startTime) {
      wx.showToast({
        title: '结束时间必须晚于开始时间',
        icon: 'none'
      });
      return false;
    }
    
    return true;
  },

  // 获取时间信息
  getTimeInfo: function() {
    if (this.data.sportType === '长期运动') {
      return {
        type: '长期',
        description: '长期运动'
      };
    } else {
      return {
        type: '短期',
        startDate: this.data.startDate,
        startTime: this.data.startTime,
        endDate: this.data.endDate,
        endTime: this.data.endTime
      };
    }
  },

  // 格式化日期
  formatDate: function(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
  },

  // 格式化时间
  formatTime: function(date) {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  },

  // 重置表单
  onReset: function() {
    wx.showModal({
      title: '提示',
      content: '确定要重置表单吗？',
      success: (res) => {
        if (res.confirm) {
          const now = new Date();
          this.setData({
            defaultSport: {
              type: '校园跑',
              sport: '校园跑'
            },
            sportData: {
              type: '校园跑',
              sport: '校园跑'
            },
            sportType: '长期运动',
            startDate: this.formatDate(now),
            startTime: '09:00',
            endDate: this.formatDate(now),
            endTime: '10:00',
            requiredPeople: '',
            currentPeople: '1',
            location: '校内',
            remark: '',
            peopleHint: ''
          });
          
          // 重置选择器 - 增加安全判断
          const sportPicker = this.selectComponent('#sportPicker');
          if (sportPicker && sportPicker.setValue) {
            sportPicker.setValue('校园跑', '校园跑');
          }
        }
      }
    });
  }
});