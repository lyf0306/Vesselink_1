// pages/login/login.js
var app = getApp();
var tokenConstant="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Nn0.0C-pklGl8S9T6aiJgxZAudKW3x2gbisxKUaxiRj2WbA";
Page({

    /**
     * 页面的初始数据
     */
    data: {

    },
    patientLogin: function() {
        console.log("aaaaaa");
        
        wx.login({
            // 发送 res.code 到后台换取 openId, sessionKey, unionId
            success(res) {
                console.log(res);
                console.log(app.globalData.protocol);
                wx.request({ // 调用登录接口，获取用户登录凭证token
                //   url: 'http://47.116.193.81:8765/bgmp/auth?Action=LogIn',
                  url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/auth?Action=LogIn`,
                  method: 'POST',
                  header: {
                    "Content-Type": "application/json"
                  },
                  data: {
                    "role": 0,
                    "wechatId": res.code,
                  },
                  success(res) { // 接口调用成功，获取token并缓存
                    console.log(res);
                    if(res.statusCode == 200) {
                        console.log(res.data.message.token);                        
                        // wx.setStorageSync('token', res.data.message.token); // 将token进行缓存到'token'字段
                        wx.setStorageSync('token', tokenConstant);
                        wx.setStorageSync('avatar', res.data.message.avatar);
                        wx.setStorageSync('username', res.data.message.username);
                        setTimeout(()=>{
                            wx.switchTab({
                                url: '../foodrecordhome/foodrecordhome',
                            });
                        },300)
                    } else {
                        // console.log("dfsafsdafasdfa");
                        wx.showModal({
                          title: '登陆错误',
                          content: "抱歉，我们将尽快检修",
                        });
                    }

                    // ！！测试：记得把注释去掉

                  },
                  fail() {
                    console.log("登录出现错误！");
                    wx.showModal({
                        title: '登陆错误',
                        content: '抱歉 我们将尽快检修',
                      })
                  }
                })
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