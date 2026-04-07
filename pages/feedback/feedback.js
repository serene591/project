// pages/feedback/feedback.js
Page({
  data: {
    selectedType: 1,  // 默认选择BUG反馈
    feedbackContent: '',
    contactInfo: '',
    images: [],
    contentLength: 0,
    canSubmit: false
  },

  onLoad() {
    // 页面加载
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 选择问题类型
  selectType(e) {
    const type = parseInt(e.currentTarget.dataset.type);
    this.setData({
      selectedType: type
    });
    this.checkCanSubmit();
  },

  // 输入反馈内容
  onContentInput(e) {
    const content = e.detail.value;
    this.setData({
      feedbackContent: content,
      contentLength: content.length
    });
    this.checkCanSubmit();
  },

  // 输入联系方式
  onContactInput(e) {
    this.setData({
      contactInfo: e.detail.value
    });
  },

  // 选择图片
  chooseImage() {
    if (this.data.images.length >= 3) {
      wx.showToast({
        title: '最多上传3张图片',
        icon: 'none'
      });
      return;
    }

    wx.chooseImage({
      count: 3 - this.data.images.length,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const newImages = this.data.images.concat(res.tempFilePaths);
        this.setData({
          images: newImages
        });
      }
    });
  },

  // 删除图片
  deleteImage(e) {
    const index = e.currentTarget.dataset.index;
    const images = this.data.images;
    images.splice(index, 1);
    this.setData({ images });
  },

  // 预览图片
  previewImage(e) {
    const index = e.currentTarget.dataset.index;
    wx.previewImage({
      current: this.data.images[index],
      urls: this.data.images
    });
  },

  // 检查是否可以提交
  checkCanSubmit() {
    const canSubmit = this.data.feedbackContent.trim().length > 0;
    this.setData({ canSubmit });
  },

  // 提交反馈
  submitFeedback() {
    if (!this.data.canSubmit) return;

    const { selectedType, feedbackContent, contactInfo, images } = this.data;
    
    wx.showLoading({
      title: '提交中...',
    });

    // 模拟提交到服务器
    setTimeout(() => {
      wx.hideLoading();
      
      // 这里应该是真实的API请求
      // wx.request({
      //   url: '你的反馈接口',
      //   method: 'POST',
      //   data: {
      //     type: selectedType,
      //     content: feedbackContent,
      //     contact: contactInfo,
      //     images: images
      //   },
      //   success: (res) => {
      //     // 处理成功响应
      //   }
      // });

      // 模拟成功
      wx.showModal({
        title: '提交成功',
        content: '感谢您的反馈！我们会尽快处理您的意见。',
        showCancel: false,
        confirmText: '确定',
        success: (res) => {
          if (res.confirm) {
            wx.navigateBack();
          }
        }
      });
    }, 1500);
  },

  // 页面分享
  onShareAppMessage() {
    return {
      title: '意见反馈 - 校园搭个伙',
      path: '/pages/feedback/feedback'
    };
  }
});