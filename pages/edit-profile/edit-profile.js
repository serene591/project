// pages/edit-profile/edit-profile.js
Page({
  data: {
    // 基本资料
    avatar: '/images/icons/avatar6.jpg',
    nickname: 'momo',
    gender: '女',
    genderIndex: 1,
    genderOptions: ['男', '女', '保密'],
    
    // 学校信息
    school: '广东医科大学',
    schoolIndex: 0,
    schoolOptions: [
      '广东医科大学', 
      '中山大学', 
      '华南理工大学', 
      '暨南大学',
      '华南师范大学',
      '广东工业大学',
      '深圳大学',
      '南方医科大学'
    ],
    
    college: '生物医学工程学院',
    grade: '大一',
    gradeIndex: 0,
    gradeOptions: ['大一', '大二', '大三', '大四', '研究生', '博士生'],
    
    // 联系信息
    birthday: '2005-06-15',
    phone: '13800138000',
    wechat: 'momo123',
    qq: '12345678',
    
    // 个人简介
    intro: '已飞0国｜广东留子｜男女混血｜Wild Chicken University｜中国留宿生｜加里敦offer｜华籍华人｜OPPOA5（无SIM）PDD资深买手｜蜜雪冰城品鉴师｜0年国奖|国家级身份证持有者｜英语四六级没考｜雅思托福没考｜恩格尔系数1.00｜诺贝尔奖觊觎者|Internet冲浪达人｜熟练掌握🇨🇳语言|个人存款0.0001百万｜花呗抖音月付|莫欺少年穷|莫欺中年穷|莫欺老年穷',
    
    // 兴趣爱好
    hobbyOptions: [
      { id: 1, name: '运动', selected: true },
      { id: 2, name: '音乐', selected: true },
      { id: 3, name: '电影', selected: true },
      { id: 4, name: '游戏', selected: false },
      { id: 5, name: '旅行', selected: false },
      { id: 6, name: '摄影', selected: false },
      { id: 7, name: '美食', selected: true },
      { id: 8, name: '阅读', selected: false },
      { id: 9, name: '编程', selected: false },
      { id: 10, name: '绘画', selected: false }
    ],
    
    // 期望搭伙类型
    partnerOptions: [
      { id: 1, name: '学习搭子', icon: 'study', selected: true },
      { id: 2, name: '拼车搭子', icon: 'car', selected: true },
      { id: 3, name: '运动搭子', icon: 'sport', selected: true },
      { id: 4, name: '吃饭搭子', icon: 'food', selected: false },
      { id: 5, name: '观影搭子', icon: 'movie', selected: false },
      { id: 6, name: '游戏搭子', icon: 'game', selected: false },
      { id: 7, name: '逛街搭子', icon: 'shopping', selected: false },
      { id: 8, name: '自习搭子', icon: 'education', selected: true }
    ],
    
    // 活跃时间
    timeOptions: [
      { id: 1, name: '工作日', selected: true },
      { id: 2, name: '周末', selected: true },
      { id: 3, name: '上午', selected: false },
      { id: 4, name: '下午', selected: true },
      { id: 5, name: '晚上', selected: true },
      { id: 6, name: '凌晨', selected: false }
    ],
    
    // 其他
    maxDate: '',
    isChanged: false
  },

  onLoad() {
    // 设置最大日期为今天
    const today = this.getTodayDate();
    this.setData({
      maxDate: today
    });
    
    // 从本地存储加载用户资料
    this.loadProfile();
  },

  onShow() {
    // 页面显示时刷新
    this.loadProfile();
  },

  // 获取今天的日期
  getTodayDate() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },

  // 加载用户资料
  loadProfile() {
    const profile = wx.getStorageSync('userProfile') || {};
    if (Object.keys(profile).length > 0) {
      this.setData(profile);
    } else {
      // 默认数据
      this.saveToLocal();
    }
  },

  // 保存到本地
  saveToLocal() {
    const profile = {
      avatar: this.data.avatar,
      nickname: this.data.nickname,
      gender: this.data.gender,
      genderIndex: this.data.genderIndex,
      school: this.data.school,
      schoolIndex: this.data.schoolIndex,
      college: this.data.college,
      grade: this.data.grade,
      gradeIndex: this.data.gradeIndex,
      birthday: this.data.birthday,
      phone: this.data.phone,
      wechat: this.data.wechat,
      qq: this.data.qq,
      intro: this.data.intro,
      hobbyOptions: this.data.hobbyOptions,
      partnerOptions: this.data.partnerOptions,
      timeOptions: this.data.timeOptions
    };
    
    wx.setStorageSync('userProfile', profile);
  },

  // 返回上一页
  goBack() {
    if (this.data.isChanged) {
      this.showSaveDialog();
    } else {
      wx.navigateBack();
    }
  },

  // 显示保存对话框
  showSaveDialog() {
    wx.showModal({
      title: '提示',
      content: '您有未保存的修改，是否保存？',
      confirmText: '保存',
      cancelText: '不保存',
      success: (res) => {
        if (res.confirm) {
          this.saveProfile();
        } else if (res.cancel) {
          wx.navigateBack();
        }
      }
    });
  },

  // 选择头像
  chooseAvatar() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({
          avatar: res.tempFilePaths[0],
          isChanged: true
        });
      }
    });
  },

  // 输入昵称
  onNicknameInput(e) {
    this.setData({
      nickname: e.detail.value,
      isChanged: true
    });
  },

  // 清除昵称
  clearNickname() {
    this.setData({
      nickname: '',
      isChanged: true
    });
  },

  // 选择性别
  onGenderChange(e) {
    const index = e.detail.value;
    this.setData({
      genderIndex: index,
      gender: this.data.genderOptions[index],
      isChanged: true
    });
  },

  // 选择学校
  onSchoolChange(e) {
    const index = e.detail.value;
    this.setData({
      schoolIndex: index,
      school: this.data.schoolOptions[index],
      isChanged: true
    });
  },

  // 输入学院
  onCollegeInput(e) {
    this.setData({
      college: e.detail.value,
      isChanged: true
    });
  },

  // 选择年级
  onGradeChange(e) {
    const index = e.detail.value;
    this.setData({
      gradeIndex: index,
      grade: this.data.gradeOptions[index],
      isChanged: true
    });
  },

  // 选择生日
  onBirthdayChange(e) {
    this.setData({
      birthday: e.detail.value,
      isChanged: true
    });
  },

  // 输入手机号
  onPhoneInput(e) {
    this.setData({
      phone: e.detail.value,
      isChanged: true
    });
  },

  // 清除手机号
  clearPhone() {
    this.setData({
      phone: '',
      isChanged: true
    });
  },

  // 输入微信号
  onWechatInput(e) {
    this.setData({
      wechat: e.detail.value,
      isChanged: true
    });
  },

  // 清除微信号
  clearWechat() {
    this.setData({
      wechat: '',
      isChanged: true
    });
  },

  // 输入QQ号
  onQqInput(e) {
    this.setData({
      qq: e.detail.value,
      isChanged: true
    });
  },

  // 清除QQ号
  clearQq() {
    this.setData({
      qq: '',
      isChanged: true
    });
  },

  // 输入个人简介
  onIntroInput(e) {
    this.setData({
      intro: e.detail.value,
      isChanged: true
    });
  },

  // 切换兴趣爱好
  toggleHobby(e) {
    const index = e.currentTarget.dataset.index;
    const hobbyOptions = this.data.hobbyOptions;
    hobbyOptions[index].selected = !hobbyOptions[index].selected;
    
    this.setData({
      hobbyOptions,
      isChanged: true
    });
  },

  // 切换搭伙类型
  togglePartner(e) {
    const index = e.currentTarget.dataset.index;
    const partnerOptions = this.data.partnerOptions;
    partnerOptions[index].selected = !partnerOptions[index].selected;
    
    this.setData({
      partnerOptions,
      isChanged: true
    });
  },

  // 切换活跃时间
  toggleTime(e) {
    const index = e.currentTarget.dataset.index;
    const timeOptions = this.data.timeOptions;
    timeOptions[index].selected = !timeOptions[index].selected;
    
    this.setData({
      timeOptions,
      isChanged: true
    });
  },

  // 验证表单
  validateForm() {
    const { nickname, phone, wechat, qq } = this.data;
    
    // 昵称必填
    if (!nickname.trim()) {
      wx.showToast({
        title: '请输入昵称',
        icon: 'none'
      });
      return false;
    }
    
    // 昵称长度限制
    if (nickname.length > 20) {
      wx.showToast({
        title: '昵称不能超过20个字',
        icon: 'none'
      });
      return false;
    }
    
    // 手机号验证（如果有填写）
    if (phone && !/^1[3-9]\d{9}$/.test(phone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      });
      return false;
    }
    
    // QQ号验证（如果有填写）
    if (qq && !/^\d{5,12}$/.test(qq)) {
      wx.showToast({
        title: '请输入正确的QQ号',
        icon: 'none'
      });
      return false;
    }
    
    return true;
  },

  // 保存资料
  saveProfile() {
    if (!this.validateForm()) {
      return;
    }
    
    wx.showLoading({
      title: '保存中...',
    });
    
    // 模拟保存到服务器
    setTimeout(() => {
      // 保存到本地存储
      this.saveToLocal();
      
      // 更新全局用户信息
      this.updateGlobalUserInfo();
      
      wx.hideLoading();
      wx.showToast({
        title: '保存成功',
        icon: 'success',
        duration: 2000
      });
      
      this.setData({ isChanged: false });
      
      // 延迟返回上一页
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }, 1000);
  },

  // 更新全局用户信息
  updateGlobalUserInfo() {
    const { nickname, avatar, school, college, grade, intro } = this.data;
    
    // 获取选中的兴趣爱好
    const selectedHobbies = this.data.hobbyOptions
      .filter(item => item.selected)
      .map(item => item.name);
    
    // 获取选中的搭伙类型
    const selectedPartners = this.data.partnerOptions
      .filter(item => item.selected)
      .map(item => item.name);
    
    const userInfo = {
      nickname,
      avatar,
      school,
      college,
      grade,
      intro,
      hobbies: selectedHobbies,
      partners: selectedPartners
    };
    
    // 保存到全局存储
    wx.setStorageSync('userInfo', userInfo);
    
    // 如果需要，可以发送事件通知其他页面更新
    this.emitProfileUpdated();
  },

  // 发送更新事件
  emitProfileUpdated() {
    const eventChannel = this.getOpenerEventChannel();
    if (eventChannel) {
      eventChannel.emit('profileUpdated');
    }
  },

  // 页面分享
  onShareAppMessage() {
    return {
      title: '编辑资料 - 校园搭个伙',
      path: '/pages/edit-profile/edit-profile'
    };
  },

  // 页面卸载
  onUnload() {
    // 页面卸载时的清理工作
  }
});