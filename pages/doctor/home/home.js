// pages/doctor/home/home.js
import Message from 'tdesign-miniprogram/message/index';

var app = getApp();

Page({

    /**
     * 页面的初始数据
     */
    data: {
        //所有患者
        allPatients: [],
        //收藏的患者
        collectedPatients: [],
        collectedPatientsIdList: [],
        //访问过的患者
        visitedPatients: [],
        //查找的患者
        searchedPatients: [],

        //显示添加/删除收藏患者对话框
        showCollectedAddDialog: false,
        showCollectedDeleteDialog: false,
        //正在添加的患者
        patientNameAdding: null,
        patientIdAdding: null,
        //正在删除的患者
        patientNameDeleting: null,
        patientIdDeleting: null,

        //准备收藏的患者id数组
        idAddList: [],
        //准备删除的患者id数组
        idDeleteList: [],

        //搜索框聚焦后显示的内容
        actionText: "",
        //搜索框内容
        searchValue: "",

        //正在开发对话框
        showDeveloping: false,

        //遮罩层
        overlayVisible: false,


    },
    // 是否显示正在开发对话框
    changeDeveloping(e) {
        this.setData({
            showDeveloping: e.detail
        })
    },
    // 跳转到添加饮食界面
    goPatient(e) {
        console.log("组件接收数据：", e)
        var id = parseInt(e.currentTarget.dataset.id);
        var index = e.currentTarget.dataset.index;
        var title = e.currentTarget.dataset.title;
        console.log(this.data[title][index])
        this.addVisitedPatients(this.data[title][index])
        this.setData({
            showDeveloping: true
        })
        wx.navigateTo({
            url: '/pages/doctor/patient/patient?id=' + id,
        })
    },
    // 点击收藏按钮
    collectChange(e) {
        console.log(e)
        var id = e.currentTarget.dataset.id;
        var index = e.currentTarget.dataset.index;
        var title = e.currentTarget.dataset.title;
        if (this.data.collectedPatientsIdList.includes(id)) {
            this.setData({
                patientNameDeleting: this.data[title][index].username,
                patientIdDeleting: this.data[title][index].id,
                showCollectedDeleteDialog: true
            })
        } else {
            this.setData({
                patientNameAdding: this.data[title][index].username,
                patientIdAdding: this.data[title][index].id,
                showCollectedAddDialog: true
            })
        }
    },

    //确认收藏患者
    collectedAddDialogConfirm(e) {
        // var idAddlist=this.data.idAddlist;
        var idAddlist = [];
        idAddlist.push(this.data.patientIdAdding);
        this.addCollectedPatients(idAddlist);
        this.setData({
            showCollectedAddDialog: false,
            idAddlist: idAddlist
        })
        this.getCollectedPatients()

    },

    //确认删除患者
    collectedDeleteDialogConfirm(e) {
        // var idDeletelist=this.data.idDeletelist;
        var idDeletelist = [];
        idDeletelist.push(this.data.patientIdDeleting);
        this.deteleCollectedPatients(idDeletelist);
        this.setData({
            showCollectedDeleteDialog: false,
            idDeletelist: idDeletelist
        })
        this.getCollectedPatients()
    },

    //取消对话框
    collectedAddDialogCancel(e) {
        this.setData({
            showCollectedAddDialog: false
        })
    },
    collectedDeleteDialogCancel(e) {
        this.setData({
            showCollectedDeleteDialog: false
        })
    },

    //搜索框聚焦
    focusHandle(e) {
        this.setData({
            // overlayVisible: true
            actionText: "取消"
        })
        var name = e.detail.value;
        if (name.length > 0) {
            this.searchPatients(name)
        }
    },
    actionHandle(e) {
        this.setData({
            actionText: "",
            searchValue: "",
            searchedPatients: []
        })
    },
    blurHandle(e) {
        // this.setData({
        //     searchedPatients:[]
        // })
    },
    searchHandle(e) {
        var name = e.detail.value;
        if (name.length > 0)
            this.searchPatients(name);
        else {
            this.setData({
                searchedPatients: []
            })
        }
    },
    clearHandle(e){
        this.setData({
            searchedPatients: []
        })
    },

    //遮罩层点击事件
    handleOverlayClick(e) {
        this.setData({
            overlayVisible: e.detail.visible,
        });
    },


    //添加收藏患者
    addCollectedPatients: function (idList) {
        wx.request({
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/doctor?Action=AddPatients`,
            method: 'POST',
            header: {
                "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token')
            },
            data: {
                "patients": idList
            },
            success: (res) => {
                console.log(res);
                this.getCollectedPatients();
                Message.success({
                    context: this,
                    offset: [0, 0],
                    duration: 2000,
                    content: '添加成功',
                });
            }
        })
    },

    //删除收藏患者
    deteleCollectedPatients: function (idList) {
        wx.request({
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/doctor?Action=DeletePatients`,
            method: 'POST',
            header: {
                "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token')
            },
            data: {
                "patients": idList
            },
            success: (res) => {
                console.log(res);
                this.getCollectedPatients();
                Message.success({
                    context: this,
                    offset: [0, 0],
                    duration: 2000,
                    content: '删除成功',
                });
            }
        })
    },
    //搜索患者
    searchPatients: function (name) {
        wx.request({
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/doctor?Action=GetAllPatients`,
            method: 'POST',
            header: {
                "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token')
            },
            data: {
                "username": name
            },
            success: (res) => {
                // console.log(res);
                if (res.data.code === 200) {
                    var patients = res.data.message.patients;
                    var searchedPatients = [];
                    if (patients!=null &&patients.length > 0)
                        for (var item of patients) {
                            searchedPatients.push(item);
                        }
                    this.setData({
                        searchedPatients: searchedPatients,
                    });
                }
            },
            fail: (res) => {
                console.log("搜索患者故障")
                Message.error({
                    context: this,
                    offset: [0, 0],
                    duration: 2500,
                    content: '服务器故障，我们将尽快维修',
                });
            }
        })
    },
    //获取收藏的患者
    getCollectedPatients: function () {
        wx.request({
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/doctor?Action=GetPatients`,
            method: 'GET',
            header: {
                // "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token')
            },
            success: (res) => {
                // console.log(res);
                if (res.data.code === 200) {
                    var patients = res.data.message.patients;
                    var thiscollectedPatients = [];
                    var thisCollectedPatientsIdList = [];
                    for (var item of patients) {
                        thiscollectedPatients.push(item);
                        thisCollectedPatientsIdList.push(item.id)
                    }
                    this.setData({
                        collectedPatients: thiscollectedPatients,
                        collectedPatientsIdList: thisCollectedPatientsIdList
                    });
                }
            }
        })
    },

    //获取所有患者信息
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
                        list.push(patient);
                    }
                    this.setData({
                        allPatients: list
                    })
                }

            }
        })
    },



    addVisitedPatients: function (patient) {
        var visitedPatients = this.data.visitedPatients
        var index = visitedPatients.findIndex(item => item.id === patient.id);
        if (index != -1) {
            visitedPatients.splice(index, 1)
        }
        visitedPatients.unshift(patient);
        if (visitedPatients.length > 3) {
            visitedPatients.pop();
        }
        this.setData({
            visitedPatients: visitedPatients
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
        this.getCollectedPatients();
        var visitedPatients = wx.getStorageSync('visitedPatients')
        this.setData({
            visitedPatients: visitedPatients
        })
    },

    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide() {
        wx.setStorageSync('visitedPatients', this.data.visitedPatients);
    },

    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload() {
        wx.setStorageSync('visitedPatients', this.data.visitedPatients);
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