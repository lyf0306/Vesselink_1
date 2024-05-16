// pages/doctor/home/home.js
var app = getApp();

Page({

    /**
     * 页面的初始数据
     */
    data: {
        patient: [{
                id: 1,
                name: "name1",
                age: "30",
                type: "一型糖尿病"
            },
            {
                id: 2,
                name: "name2",
                age: "31",
                type: "一型糖尿病"
            }
        ]
    },
    // 跳转到添加饮食界面
    goPatient(e) {
        var id=e.currentTarget.dataset.id;
        console.log(id);
        wx.navigateTo({
            url: '/pages/doctor/patient/patient?id='+id,
        })
    },

    getPatient:function(){
        wx.request({
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/doctor?Action=GetPatients`,
            method: 'GET',
            header: {
                // "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token')
            },
            success: (res) => {
                console.log(res);

            }
        })
    },
    getAllPatient:function(){
        wx.request({
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/doctor?Action=GetAllPatients`,
            method: 'GET',
            header: {
                // "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token')
            },
            success: (res) => {
                console.log(res);
                
            }
        })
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
            this.getTabBar().setData({
                selected: 0
            })
        }

        this.getAllPatient();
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