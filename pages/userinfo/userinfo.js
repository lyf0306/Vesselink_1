// pages/userinfo/userinfo.js
var app = getApp();


Page({

    /**
     * 页面的初始数据
     */
    data: {
        useravatar: undefined,
        username: undefined,
        role: undefined,
        showDeveloping: false
    },
    changeDeveloping(e) {
        this.setData({
            showDeveloping: e.detail
        })
    },
    goToBloodPage: function () {
        wx.switchTab({
            url: '../bloodsugar/bloodsugar',
        })
    },
    goToFoodPage: function () {
        wx.switchTab({
            url: '../foodrecord/foodrecord',
        })
    },
    goToSportPage: function () {
        wx.switchTab({
            url: '../sportrecord/sportrecord',
        })
    },
    goToReportPage: function () {
        this.setData({
            showDeveloping:true
        })
        return
        wx.navigateTo({
            url: '../report/report',
        })
    },
    goToEditPage: function () {
        wx.navigateTo({
            url: '../infoedit/infoedit',
        })
    },
    goToHelpPage: function () {
        this.setData({
            showDeveloping:true
        })
        return
    },
    // 退出登陆
    logout: function () {
        wx.clearStorage();
        wx.navigateTo({
            url: '../login/login',
        });
    },


    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {},

    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady() {

    },

    /**
     * 生命周期函数--监听页面显示
     */
    onShow() {
        console.log("OnShow")
        this.setData({
            useravatar: wx.getStorageSync('userInfo').avatar,
            username: wx.getStorageSync('userInfo').username,
            role: wx.getStorageSync('role'),
        })
        if (typeof this.getTabBar === 'function' && this.getTabBar()) {
            this.getTabBar().setData({
                selected: 3
            })
        }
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