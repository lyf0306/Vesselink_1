// pages/login/login.js
import Message from 'tdesign-miniprogram/message/index';
var app = getApp();
var tokenConstant = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Nn0.0C-pklGl8S9T6aiJgxZAudKW3x2gbisxKUaxiRj2WbA";
Page({

    /**
     * 页面的初始数据
     */
    data: {
        visible: false, // 弹出层
        veriCode: '',
    },
    // 患者登录
    patientLogin: function () {
        console.log("patient login");
        wx.login({
            // 发送 res.code 到后台换取 openId, sessionKey, unionId
            success(res) {
                console.log(res.code);
                wx.request({ // 调用登录接口，获取用户登录凭证token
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
                        if (res.statusCode == 200) {
                            console.log(res.data.message.token);
                            // wx.setStorageSync('token', res.data.message.token); // 将token进行缓存到'token'字段
                            wx.setStorageSync('token', tokenConstant);
                            wx.setStorageSync('avatar', res.data.message.avatar);
                            wx.setStorageSync('username', res.data.message.username);
                            wx.setStorageSync('role', "patient");
                            setTimeout(() => {
                                wx.switchTab({
                                    url: '/pages/foodrecord/foodrecord',
                                });
                            }, 300)
                        } else {
                            // console.log("dfsafsdafasdfa");
                            wx.showModal({
                                title: '登陆错误',
                                content: "抱歉，我们将尽快检修",
                            });
                        }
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
    // 医生登录
    doctorLogin() {
        //   console.log("doctor login");
        //   console.log(this.data.veriCode);
        //   if(this.data.veriCode != 'vesslink'){
        //     this.onClose();
        //     console.log("验证码错误，请重新输入");
        //     // Message.success({
        //     //   context: this,
        //     //   offset: [20, 32],
        //     //   duration: 5000,
        //     //   content: '验证码错误，请重新输入',
        //     // });
        //     return;
        //   }
        wx.login({
            // 发送 res.code 到后台换取 openId, sessionKey, unionId
            success(res) {
                console.log(res);
                wx.request({ // 调用登录接口，获取用户登录凭证token
                    url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/auth?Action=LogIn`,
                    method: 'POST',
                    header: {
                        "Content-Type": "application/json"
                    },
                    data: {
                        "role": 1,
                        "wechatId": res.code,
                    },
                    success(res) { // 接口调用成功，获取token并缓存
                        console.log(res);
                        if (res.statusCode == 200) {
                            console.log(res);
                            console.log(res.data.message.token);
                            wx.setStorageSync('token', res.data.message.token); // 将token进行缓存到'token'字段
                            wx.setStorageSync('avatar', res.data.message.avatar);
                            wx.setStorageSync('username', res.data.message.username);
                            wx.setStorageSync('role', "doctor");
                            setTimeout(() => {
                                wx.switchTab({
                                    url: '/pages/doctor/home/home',
                                })
                            }, 300)
                        } else {
                            wx.showModal({
                                title: '登陆错误',
                                content: "抱歉，我们将尽快检修",
                            });
                        }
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

    onVisibleChange(e) {
        this.setData({
            visible: e.detail.visible,
        });
    },
    // openPop(){
    //   this.setData({
    //     visible: true,
    //   });
    // },
    onClose() {
        this.setData({
            visible: false,
        });
    },
    handleInput(e) {
        this.setData({
            veriCode: e.detail.value // 将用户输入的内容保存到 data 中
        });
        // console.log(this.data.veriCode);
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