// pages/userInfoModify/userInfoModify.js
var app = getApp();

Page({

  /**
   * 页面的初始数据
   */
  data: {
    // 基本信息
    avatar: "",
    username: '',
    gender: "",
    age: undefined,
    height: undefined,
    weight: undefined,
    type_of_diabetes: '',


    // 页面控制信息
    ageError: false,

    genders: [{
        label: "男",
        value: "1"
      },
      {
        label: "女",
        value: "2"
      }
    ],
    genderVisible: false,

    types_of_diabetes: [{
        label: "一型糖尿病",
        value: "T1DM"
      },
      {
        label: "二型糖尿病",
        value: "T2DM"
      }
    ],
    type_of_diabetesVisible: false,

    infoChanged: false,
  },

  // 上传头像
  onChooseAvatar(e) {
    const {
      avatar
    } = e.detail
    console.log(e.detail)
    this.setData({
      avatar
    });
    wx.uploadFile({
      filePath: avatar,
      name: 'avatar',
      url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/files/upload?Name=avatar`,
      method: 'POST',
      header: {
        // "Content-Type": "image/jpeg",
        "x-api-key": wx.getStorageSync('token')
      },
      success: (res) => {
        // 尝试将返回的字符串解析为 JavaScript 对象
        const data = JSON.parse(res.data);
        // console.log("avatar upload successfully", data.message);
        this.setData({
          avatar:data.message
        })
      }
    })
  },

  // 保存用户信息
  saveInfo(){
    const userInfo = {
      username: this.data.username,
      avatar: this.data.avatar,
      gender: this.data.gender,
      height: this.data.height,
      weight: this.data.weight,
      age: this.data.age,
      type_of_diabetes: this.data.type_of_diabetes,
    }
    wx.request({
      url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/user_detail?Action=UpdateUserDetail`,
      method: 'POST',
      header: {
        "Content-Type": "application/json",
        "x-api-key": wx.getStorageSync('token')
      },
      data:{username:"chen"},
      success:(res)=>{
        console.log("save userInfo successfully",res)
        wx.navigateBack();
      }
    })
  },

  // 打开选择器
  showPicker(e) {
    console.log("showPicker");
    const {
      mode
    } = e.currentTarget.dataset;
    console.log(mode);
    this.setData({
      [`${mode}Visible`]: true,
    });
  },
  // 关闭选择器
  hidePicker() {
    const {
      mode
    } = this.data;
    this.setData({
      [`${mode}Visible`]: false,
    });
  },
  // 切换事件
  onConfirm(e) {
    const {
      value
    } = e?.detail;
    const {
      mode
    } = e.currentTarget.dataset;
    console.log(mode, value);
    this.setData({
      [mode]: value,
    });

    this.hidePicker();
  },
  // 确认事件
  onColumnChange(e) {
    console.log('pick', e?.detail?.value);
  },

  // 处理年龄输入事件
  ageInput(event) {
    const inputAge = event.detail.value.trim(); // 获取输入的年龄并去除首尾空格
    // 检查输入的年龄是否为空
    if (!inputAge) {
      this.setData({
        ageError: true // 设置错误标志为true
      });
      return;
    }
    // 检查输入的年龄是否为数字
    if (isNaN(inputAge)) {
      this.setData({
        ageError: true // 设置错误标志为true
      });
      return;
    }
    const numericAge = parseInt(inputAge); // 将输入的年龄转换为整数
    // 检查年龄是否在合理的范围内
    if (numericAge < 0 || numericAge > 150) {
      this.setData({
        ageError: true // 设置错误标志为true
      });
      return;
    }
    // 如果输入的年龄合法，则更新age和清除错误标志
    this.setData({
      age: numericAge.toString(),
      ageError: false
    });
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // console.log('用户信息',wx.getStorageSync('userInfo'));
    const {
      username,
      avatar,
      gender,
      height,
      weight,
      age,
      type_of_diabetes
    } = wx.getStorageSync('userInfo');
    this.setData({
      username,
      avatar,
      gender,
      height,
      weight,
      age,
      type_of_diabetes
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})