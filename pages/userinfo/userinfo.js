// pages/userinfo/userinfo.js
var app = getApp();


Page({

    /**
     * 页面的初始数据
     */
    data: {
        useravatar: wx.getStorageSync('userInfo').avatar,
        username: wx.getStorageSync('userInfo').username,
        role : wx.getStorageSync('role'),
    },
    goToBloodPage: function() {
        wx.switchTab({
            url: '../bloodsugar/bloodsugar',
        })
    },
    goToFoodPage: function() {
        wx.switchTab({
            url: '../foodrecord/foodrecord',
        })
    },
    goToSportPage: function() {
        wx.switchTab({
            url: '../sportrecord/sportrecord',
        })
    },
    goToReportPage: function() {
        wx.navigateTo({
            url: '../report/report',
        })
    },
    goToEditPage: function() {
        wx.navigateTo({
            url: '../infoedit/infoedit',
        })
    },
    // 退出登陆
    logout: function() {
        wx.clearStorage();
        wx.navigateTo({
          url: '../login/login',
        });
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
        if (typeof this.getTabBar === 'function' && this.getTabBar()) {
            var role =wx.getStorageSync('role');
            var index;
            switch (role){
                case "patient":
                    index=3;
                    break;
                case "doctor":
                    index=1;
                    break;
            }
            this.getTabBar().setData({
                selected: index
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