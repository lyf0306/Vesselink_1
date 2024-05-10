// custom-tab-bar/index.js
// import {
//     patientTabBarList,
//     doctorTabBarList
// } from '../utils/tab-service'
var app = getApp();

Component({

    /**
     * 组件的属性列表
     */
    properties: {

    },

    /**
     * 组件的初始数据
     */
    data: {
        selected: 0,
        color: "#666666",
        selectedColor: "#FF5F15",
        backgroundColor: "#ffffff",
        borderStyle: "black",
        patientTabBarList: [{
                selectedIconPath: "/static/tabbar/selectedfoodrecord.png",
                iconPath: "/static/tabbar/foodrecord.png",
                pagePath: "/pages/foodrecord/foodrecord",
                text: "食物"
            },
            {
                selectedIconPath: "/static/tabbar/selectedbloodsugar.png",
                iconPath: "/static/tabbar/bloodsugar.png",
                pagePath: "/pages/bloodsugar/bloodsugar",
                text: "血糖"
            },
            {
                selectedIconPath: "/static/tabbar/selectedsportrecord.png",
                iconPath: "/static/tabbar/sportrecord.png",
                pagePath: "/pages/sportrecord/sportrecord",
                text: "运动"
            },
            {
                selectedIconPath: "/static/tabbar/selecteduserinfo.png",
                iconPath: "/static/tabbar/userinfo.png",
                pagePath: "/pages/userinfo/userinfo",
                text: "我的"
            }
        ],
        doctorTabBarList: [{
            selectedIconPath: "/static/tabbar/selectedfoodrecord.png",
            iconPath: "/static/tabbar/foodrecord.png",
            pagePath: "/pages/doctor/home/home",
            text: "主页"
        },
        {
            selectedIconPath: "/static/tabbar/selecteduserinfo.png",
            iconPath: "/static/tabbar/userinfo.png",
            pagePath: "/pages/userinfo/userinfo",
            text: "我的"
        }],
         list: [],
        
    },
    attached() {
        const role = wx.getStorageSync('role')
        if (role == "doctor") {
            // console.log( this.data.doctorTabBarList)
            this.setData({
                list: this.data.doctorTabBarList
            })
        } else if (role == "patient") {
            // console.log( this.data.patientTabBarList)
            this.setData({
                list: this.data.patientTabBarList
            })
        }
    },
    /**
     * 组件的方法列表
     */
    methods: {
        switchTab(event) {
            // data为接受到的参数
            const data = event.currentTarget.dataset;
            // 取出参数中的path作为路由跳转的目标地址
            console.log(event)
            wx.switchTab({
                url: data.path
            });
            this.setData({
                selected: data.index
            })
        },
    }
})