Page({
  data: {
    // 选中的娱乐项目
    selectedProject: '',
    otherProject: '',
    
    // 时间
    startDate: '',
    startTime: '',
    endDate: '',
    endTime: '',
    
    // 场地
    venue: '',
    
    // 搭子要求
    genderOptions: ['不限', '仅限男生', '仅限女生'],
    genderIndex: 0,
    peopleCount: ''
  },

  onLoad: function() {
    // 设置默认日期为明天
    this.setDefaultDate();
  },

  // 设置默认日期
  setDefaultDate: function() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const year = tomorrow.getFullYear();
    const month = (tomorrow.getMonth() + 1).toString().padStart(2, '0');
    const day = tomorrow.getDate().toString().padStart(2, '0');
    
    this.setData({
      startDate: `${year}-${month}-${day}`,
      startTime: '19:00',
      endTime: '22:00'
    });
  },

  // 选择娱乐项目
  selectProject: function(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({
      selectedProject: id
    });
    
    // 如果选择的不是"其他"，清空其他项目输入
    if (id !== 'other') {
      this.setData({ otherProject: '' });
    }
  },

  // 输入其他项目
  inputOtherProject: function(e) {
    this.setData({
      otherProject: e.detail.value
    });
  },

  // 开始日期改变
  onStartDateChange: function(e) {
    this.setData({
      startDate: e.detail.value
    });
  },

  // 开始时间改变
  onStartTimeChange: function(e) {
    this.setData({
      startTime: e.detail.value
    });
  },

  // 结束日期改变
  onEndDateChange: function(e) {
    this.setData({
      endDate: e.detail.value
    });
  },

  // 结束时间改变
  onEndTimeChange: function(e) {
    this.setData({
      endTime: e.detail.value
    });
  },

  // 输入场地
  inputVenue: function(e) {
    this.setData({
      venue: e.detail.value
    });
  },

  // 性别选择
  onGenderChange: function(e) {
    this.setData({
      genderIndex: parseInt(e.detail.value)
    });
  },

  // 输入人数
  inputPeopleCount: function(e) {
    this.setData({
      peopleCount: e.detail.value
    });
  },

  // 提交表单
  submitForm: function() {
    const { selectedProject, otherProject, startDate, startTime, endDate, endTime, genderIndex, peopleCount } = this.data;
    
    // 验证必填项
    if (!selectedProject) {
      wx.showToast({
        title: '请选择娱乐项目',
        icon: 'none'
      });
      return;
    }

    if (selectedProject === 'other' && !otherProject.trim()) {
      wx.showToast({
        title: '请输入其他项目',
        icon: 'none'
      });
      return;
    }

    if (!startDate || !startTime) {
      wx.showToast({
        title: '请选择开始时间',
        icon: 'none'
      });
      return;
    }

    if (!endDate || !endTime) {
      wx.showToast({
        title: '请选择结束时间',
        icon: 'none'
      });
      return;
    }

    // 获取项目名称
    let projectName = '';
    if (selectedProject === 'other') {
      projectName = otherProject;
    } else {
      // 映射ID到名称
      const nameMap = {
        'concert': '演唱会',
        'livehouse': 'LiveHouse',
        'music_festival': '音乐节',
        'movie': '电影',
        'escape_room': '密室逃脱',
        'script_killing': '剧本杀',
        'esports': '电竞',
        'comic_con': '漫展'
      };
      projectName = nameMap[selectedProject] || '';
    }

    // 显示提交成功
    wx.showModal({
      title: '提交成功',
      content: `已发布寻找${projectName}搭子的需求\n时间：${startDate} ${startTime} - ${endDate} ${endTime}`,
      showCancel: false,
      success: () => {
        // 返回首页
        wx.navigateBack();
      }
    });
  }
});