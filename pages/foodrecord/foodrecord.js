// pages/foodrecord/foodrecord.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
      meals:['breakfast','lunch','dinner','snack'],
      mealNames: {
        breakfast: '早餐',
        lunch: '午餐',
        dinner: '晚餐',
        snack: '点心'
      },
      dietInfo:{
        breakfast:{
          title:"鸡蛋 牛奶 面包",
          dietImgUrl:'https://ericwvi.site/bgmp/api/files/download?Sid=54h368c11h',
          proteinMass:15,
          carbohydratesMass:52,
          fatMass:16
        },
        lunch:undefined,
        dinner:undefined,
        snack:undefined
      }
    },
    // 跳转到添加饮食界面
    goDetailPage() {
      wx.navigateTo({
          url: '/pages/foodrecorddetail/foodrecorddetail',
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