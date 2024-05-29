// pages/doctor/home/home.js
import Message from 'tdesign-miniprogram/message/index';

var app = getApp();

Page({

    /**
     * 页面的初始数据
     */
    data: {
        allPatients: [],
        selectedPatients: [],
        tabIndex: 0,
        showConfirm:false,
        patientNameAdding:null,
        patientIdAdding:null,
        showDeveloping:false


    },
    changeDeveloping(e){
        this.setData({
            showDeveloping:e.detail
        })
    },
    // 跳转到添加饮食界面
    goPatient(e) {
        console.log("组件接收数据：",e)
        var id = parseInt(e.currentTarget.dataset.id);
        console.log(id);
        this.setData({
            showDeveloping:true
        })
        // return;
        wx.navigateTo({
            url: '/pages/doctor/patient/patient?id=' + id,
        })
    },
    onTabsChange(e) {
        this.setData({
            tabIndex: e.detail.value,
        });
        if(e.detail.value==0)
        {
            this.getPatient();
        }
        else if(e.detail.value==1)
        {
            this.getAllPatient();
        }
    },
    onTabsClick(e) {
        this.setData({
            tabIndex: e.detail.value,
        });
        if(e.detail.value==0)
        {
            this.getPatient();
        }
        else if(e.detail.value==1)
        {
            this.getAllPatient();
        }
    },
    
    confirmDialog(e){
        this.setData({
            showConfirm:false
        })
        this.addOnePatient();
    },
    cancelDialog(e){
        this.setData({
            showConfirm:false
        })
    },
    buttonClick(e){
        var index = e.target.dataset.index;
        console.log(this.data.allPatients)
        this.setData({
            patientNameAdding:this.data.allPatients[index].username,
            patientIdAdding : this.data.allPatients[index].id,
            showConfirm:true
        })
        console.log(this.data.patientNameAdding)
    },

    addOnePatient:function(){
        var idList=[];
        var id = this.data.patientIdAdding;
        idList.push(id);
        wx.request({
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/doctor?Action=AddPatients`,
            method: 'POST',
            header: {
                "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token')
            },
            data:{
                patients:idList
            },
            success: (res) => {
                console.log(res);
                this.getPatient();
                Message.success({
                    context: this,
                    offset: [0, 0],
                    duration: 2000,
                    content: '添加成功',
                });
                setTimeout(function () {
                    this.setData({
                        tabIndex: 0,
                    });
                }, 2000)
            }
        })
    },

    getPatient: function () {
        wx.request({
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/doctor?Action=GetPatients`,
            method: 'GET',
            header: {
                // "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token')
            },
            success: (res) => {
                console.log(res);
                if (res.data.code === 200) {
                    var patients = res.data.message.patients;
                    var thisAllPatients = this.data.allPatients;
                    var thisSelectedPatients = [];
                    for (var item of patients) {
                        const index =patients.findIndex(patient => patient.id === item.id);
                        thisSelectedPatients.push(item);
                        if (index !== -1) {
                            thisAllPatients[index].selected = true;
                        }
                    }
                    // 使用setData更新patients数组
                    this.setData({
                        allPatients: thisAllPatients,
                        selectedPatients: thisSelectedPatients
                    });
                }
            }
        })
    },
    getAllPatient: function () {
        wx.request({
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/doctor?Action=GetAllPatients`,
            method: 'GET',
            header: {
                // "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token')
            },
            success: (res) => {
                console.log(res);
                if (res.data.code === 200) {
                    var patients = res.data.message.patients;
                    var list = [];
                    for (var patient of patients) {
                        patient["selected"] = false;
                        list.push(patient);
                    }
                    this.setData({
                        allPatients: list
                    })
                    this.getPatient();
                }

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
        this.getPatient();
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