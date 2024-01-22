// pages/infoedit/infoedit.js
var app = getApp();
Page({

    /**
     * 页面的初始数据
     */
    data: {

    },

      onColumnChange_gender(e) {
        // console.log('picker pick:', e);
      },
  
      onPickerChange_gender(e) {
        const { key } = e.currentTarget.dataset;
        const { value } = e.detail;
  
        // console.log('picker change:', e.detail.value[0]);
        this.setData({
          [`${key}Visible`]: false,
          [`${key}Value`]: value,
          [`${key}Text`]: value.join(' '),
        });
      },
  
      onPickerCancel_gender(e) {
        const { key } = e.currentTarget.dataset;
        // console.log(e, '取消');
        // console.log('picker1 cancel:');
        this.setData({
          [`${key}Visible`]: false,
        });
      },
  
      onGenderPicker() {
        this.setData({ genderVisible: true });
      },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {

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