// study.js
Page({
  data: {
    location: '校内',      // 地点：校内/校外
    placeType: '',         // 校内地点类型：图书馆/教学楼/其他
    otherPlace: '',        // 校内其他地点（只有校内+其他时用）
    school: '',         // 校外附近学校（只有校外时用）
    gender: '',          //性别
    people: '',         // 人数需求
    remark: ''          // 备注
  },

  // 人数输入
  onPeopleInput(e) {
    this.setData({ people: e.detail.value });
  },

  // 地点切换（校内/校外）
  onLocationChange(e) {
    this.setData({ 
      location: e.detail.value,
      // 切换时重置相关
      campus: '东莞校区', 
      school: '' 
    });
  },

  // 校区切换（东莞/湛江）
  onCampusChange(e) {
    this.setData({ campus: e.detail.value });
  },

 // 地点类型变化事件
 onPlaceTypeChange(e) {
  this.setData({
    placeType: e.detail.value,
    // 切换地点类型时，重置其他地点（可选）
  });
},

// 其他地点输入事件
onOtherPlaceInput(e) {
  this.setData({
    otherPlace: e.detail.value
  });
},

  // 性别切换
  onGenderChange(e) {
    this.setData({ gender: e.detail.value });
  },

  // 备注输入
  onRemarkInput(e) {
    this.setData({ remark: e.detail.value });
  },

  // 提交表单
  onSubmit() {
    // 这里可以处理表单提交逻辑（如调用接口、保存数据）
    const { people, location, campus,placeType, otherPlace,  gender, remark } = this.data;
    console.log('表单数据：', { people, location, campus, placeType, otherPlace, gender, remark });
    
    wx.showToast({
      title: '提交成功',
      icon: 'success'
    });
  }
});