// pages/chat/chat.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    chatId: 0,
    chatName: '',
    messages: [],
    inputText: '',
    isVoiceInput: false,
    isRecording: false,
    showEmojiPanel: false,
    showImagePreview: false,
    previewImageUrl: '',
    emojiList: ['😀', '😂', '😍', '😎', '👍', '👏', '🙏', '❤️', '🎉', '🍎'],
    unreadCount: 0,
    isRefreshing: false,
    scrollTop: 0
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    const chatId = parseInt(options.id) || 1;
    this.setData({ chatId });
    this.loadChatData(chatId);
  },

  loadChatData: function (chatId) {
    // 模拟不同聊天对象的消息数据
    let messages = [];
    if (chatId === 1) {
      // 张小北
      messages = [
        { id: 101, content: '我大概2:20到学校东门', time: '刚刚', isSelf: false, isRead: true },
        { id: 102, content: '你什么时候到东门？', time: '刚刚', isSelf: true, isRead: true },
        
      ];
      this.setData({ chatName: '张小北', messages, unreadCount: 0 });
    } else if (chatId === 2) {
      // 李同学
      messages = [
        { id: 201, content: '好的，我在西门等你', time: '昨天', isSelf: false, isRead: true },
        { id: 202, content: '我马上出发', time: '昨天', isSelf: true, isRead: true },
        
      ];
      this.setData({ chatName: '李同学', messages, unreadCount: 0 });
    } else if (chatId === 3) {
      // 王学姐
      messages = [
        { id: 301, content: '拼车费用已AA', time: '前天', isSelf: false, isRead: true },
        { id: 302, content: '学姐拼车的费用是20', time: '前天', isSelf: true, isRead: true },
       
      ];
      this.setData({ chatName: '王学姐', messages, unreadCount: 0 });
    }
  },

  goBack: function () {
    wx.navigateBack();
  },

  showMoreOptions: function () {
    wx.showActionSheet({
      itemList: ['聊天记录', '清空聊天', '置顶聊天'],
      success: function (res) {
        console.log('用户点击了第' + (res.tapIndex + 1) + '个按钮');
      }
    });
  },

  toggleVoiceInput: function () {
    this.setData({
      isVoiceInput: !this.data.isVoiceInput,
      showEmojiPanel: false
    });
  },

  onInputChange: function (e) {
    this.setData({
      inputText: e.detail.value
    });
  },

  onKeyboardConfirm: function () {
    if (this.data.inputText.trim()) {
      this.sendTextMessage();
    }
  },

  sendTextMessage: function () {
    const message = {
      id: Date.now(),
      content: this.data.inputText,
      time: '刚刚',
      isSelf: true,
      isRead: false
    };
    this.setData({
      messages: [...this.data.messages, message],
      inputText: '',
      isVoiceInput: false
    });
    this.scrollToBottom();
    // 模拟对方回复（可选）
    setTimeout(() => {
      this.simulateReply(message.content);
    }, 1000);
  },

  simulateReply: function (content) {
    let reply = '';
    if (this.data.chatId === 1) {
      reply = '好的，我马上到东门，你穿什么颜色衣服？';
    } else if (this.data.chatId === 2) {
      reply = '我也快到了，你在哪？';
    } else if (this.data.chatId === 3) {
      reply = '好的，谢谢学姐，那我先走啦~';
    }
    const message = {
      id: Date.now(),
      content: reply,
      time: '刚刚',
      isSelf: false,
      isRead: false
    };
    this.setData({
      messages: [...this.data.messages, message]
    });
    this.scrollToBottom();
  },

  showEmojiPanel: function () {
    this.setData({
      showEmojiPanel: !this.data.showEmojiPanel,
      showImagePreview: false
    });
  },

  selectEmoji: function (e) {
    const emoji = e.currentTarget.dataset.emoji;
    this.setData({
      inputText: this.data.inputText + emoji,
      showEmojiPanel: false
    });
  },

  chooseImage: function () {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0];
        this.setData({
          previewImageUrl: tempFilePath,
          showImagePreview: true,
          showEmojiPanel: false
        });
      }
    });
  },

  sendImage: function () {
    wx.uploadFile({
      url: 'https://your-server.com/upload', // 替换为你的上传接口
      filePath: this.data.previewImageUrl,
      name: 'file',
      success: (res) => {
        const data = JSON.parse(res.data);
        if (data.success) {
          const message = {
            id: Date.now(),
            content: '[图片]',
            time: '刚刚',
            isSelf: true,
            isRead: false,
            imageUrl: data.url
          };
          this.setData({
            messages: [...this.data.messages, message],
            showImagePreview: false
          });
          this.scrollToBottom();
          // 模拟对方回复
          setTimeout(() => {
            this.simulateReply('收到图片');
          }, 1000);
        } else {
          wx.showToast({ title: '上传失败', icon: 'none' });
        }
      },
      fail: () => {
        wx.showToast({ title: '上传失败', icon: 'none' });
      }
    });
  },

  cancelPreview: function () {
    this.setData({
      showImagePreview: false,
      previewImageUrl: ''
    });
  },

  onVoiceStart: function () {
    this.setData({ isRecording: true });
    wx.startRecord({
      success: (res) => {
        this.setData({
          voiceFilePath: res.tempFilePath,
          isRecording: false
        });
      },
      fail: (err) => {
        this.setData({ isRecording: false });
        wx.showToast({ title: '录音失败', icon: 'none' });
      }
    });
  },

  onVoiceEnd: function () {
    if (!this.data.isRecording) return;
    wx.stopRecord({
      success: (res) => {
        this.setData({ isRecording: false });
        // 上传语音文件
        wx.uploadFile({
          url: 'https://your-server.com/upload', // 替换为你的上传接口
          filePath: res.tempFilePath,
          name: 'file',
          success: (res) => {
            const data = JSON.parse(res.data);
            if (data.success) {
              const message = {
                id: Date.now(),
                content: '[语音]',
                time: '刚刚',
                isSelf: true,
                isRead: false,
                voiceUrl: data.url
              };
              this.setData({
                messages: [...this.data.messages, message]
              });
              this.scrollToBottom();
              // 模拟对方回复
              setTimeout(() => {
                this.simulateReply('收到语音');
              }, 1000);
            } else {
              wx.showToast({ title: '上传失败', icon: 'none' });
            }
          },
          fail: () => {
            wx.showToast({ title: '上传失败', icon: 'none' });
          }
        });
      }
    });
  },

  onVoiceCancel: function () {
    this.setData({ isRecording: false });
    wx.stopRecord();
  },

  onScrollToUpper: function () {
    if (this.data.isRefreshing) return;
    this.setData({ isRefreshing: true });
    // 模拟加载历史消息
    setTimeout(() => {
      const oldMessages = [
        { id: Date.now() - 1000, content: '之前的消息1', time: '昨天', isSelf: false, isRead: true },
        { id: Date.now() - 2000, content: '之前的消息2', time: '昨天', isSelf: true, isRead: true }
      ];
      this.setData({
        messages: [...oldMessages, ...this.data.messages],
        isRefreshing: false,
        scrollTop: 50 // 保持滚动位置
      });
    }, 1000);
  },

  scrollToBottom: function () {
    this.setData({
      scrollTop: 99999
    });
  },

  // 模拟已读回执（实际项目中需结合后端）
  markAsRead: function () {
    const messages = this.data.messages.map(msg => {
      if (msg.isSelf && !msg.isRead) {
        return { ...msg, isRead: true };
      }
      return msg;
    });
    this.setData({ messages });
  }
});