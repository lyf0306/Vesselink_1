// pages/doctor/patient/patient.js
var app = getApp();
Page({

    /**
     * 页面的初始数据
     */
    data: {
        patient_id: 0,
        //基础信息
        basalInfo: {
            // bw: 92, //体重
            // bh: 175, //身高
            ageIndex: 0, //年龄段
            // diaTypeIndex: 0, //糖尿病类型
            ifCureIndex: 0, //是否接受过治疗
            cureTDI: 23, //已接受治疗的患者的每日胰岛素总量（U）
            bgConIndex: 0, //血糖控制情况
            idealBG: [4.2, 6.6, 6.4, 7.6],
        },
        ageGroup: ['青春期前期', '青春期至成年人', '成年人'],
        // diaTypeArray: ['1型糖尿病', '2型糖尿病', '妊娠性糖尿病', '其他'],
        ifCureArray: ['否', '是'],
        BGConArray: ['控制良好', '经常低血糖', '经常高血糖'],
        drugRecommend: []
    },

    // 跳转到PatientDataUpload界面
    goPatientDataUpload() {
        wx.navigateTo({
            url: `/pages/dataupload/dataupload?patient_id=${this.data.patient_id}`,
        });
    },

    // 跳转到InsulinDoseOriginal页面
    goInsulinDoseOriginal() {
        var basalInfo = this.data.basalInfo
        console.log('basalInfo', basalInfo)
        // if(this.data.diaTypeArray[basalInfo.diaTypeIndex] == '2型糖尿病'){
        //   const BMI = basalInfo.bw / (basalInfo.bh * basalInfo.bh / 100 / 100)
        //   console.log('BMI',BMI)
        //   if (BMI<=23.9){
        //     basalInfo.bw *= 0.5
        //   }else if(BMI>=24.0 && BMI<=27.9){
        //     basalInfo.bw *= 0.7
        //   }
        // }
        const basalInfoStr = encodeURIComponent(JSON.stringify(this.data.basalInfo));

        // console.log("hello", this.data.patient_id)
        wx.navigateTo({
            url: `/pages/insulinDoseOriginal/insulinDoseOriginal?patient_id=${this.data.patient_id}&basalInfo=${basalInfoStr}`,
        });
    },

    // 跳转到InsulinDoseAdjust页面
    goInsulinDoseAdjust() {
        wx.navigateTo({
            url: `/pages/insulinDoseAdjust/insulinDoseAdjust?patient_id=${this.data.patient_id}`,
        });
    },

    // // 更新体重
    // updateBW(e) {
    //     const {
    //         value
    //     } = e.detail;
    //     var baseInfo = this.data.basalInfo
    //     baseInfo.bw = value;
    //     this.setData({
    //         basalInfo: baseInfo // 将用户输入的内容保存到 data 中
    //     });
    // },

    // onInputBh: function (e) {
    //     console.log('picker发送选择改变，携带值为', e.detail.value)
    //     this.setData({
    //         ['basalInfo.bh']: parseInt(e.detail.value)
    //     })
    //     console.log(this.data.basalInfo)
    // },

    selectYes() {
        var baseInfo = this.data.basalInfo
        baseInfo.ifCureIndex = 1
        this.setData({
            basalInfo: baseInfo,
            ifShow: baseInfo.ifCureIndex > 0 ? true : false,
        });
        console.log("baseInfo", baseInfo)
        console.log("ifShow", this.data.ifShow)
    },

    selectNo() {
        var baseInfo = this.data.basalInfo
        baseInfo.ifCureIndex = 0
        this.setData({
            basalInfo: baseInfo,
            ifShow: baseInfo.ifCureIndex > 0 ? true : false,
        });
        console.log("baseInfo", baseInfo)
        console.log("ifShow", this.data.ifShow)
    },

    // //数字输入框（体重）
    // bwBindInput: function (e) {
    //     console.log('input发送选择改变，携带值为', e.detail.value)
    //     this.setData({
    //         ['basalInfo.bw']: e.detail.value
    //     })
    // },

    //普通选择器（年龄段）
    ageGroupBindPickerChange: function (e) {
        console.log('picker发送选择改变，携带值为', e.detail.value)
        this.setData({
            ['basalInfo.ageIndex']: e.detail.value
        })
    },

    // //普通选择器（糖尿病类型）
    // diaTypeBindPickerChange: function (e) {
    //     console.log('picker发送选择改变，携带值为', e.detail.value)
    //     this.setData({
    //         ['basalInfo.diaTypeIndex']: e.detail.value
    //     })
    // },

    //数字输入框（目标血糖）
    idealBGBindInput0: function (e) {
        console.log('picker发送选择改变，携带值为', e.detail.value)
        this.setData({
            ['basalInfo.idealBG[0]']: e.detail.value
        })
    },
    idealBGBindInput1: function (e) {
        console.log('picker发送选择改变，携带值为', e.detail.value)
        this.setData({
            ['basalInfo.idealBG[1]']: e.detail.value
        })
    },
    idealBGBindInput2: function (e) {
        console.log('picker发送选择改变，携带值为', e.detail.value)
        this.setData({
            ['basalInfo.idealBG[2]']: e.detail.value
        })
    },
    idealBGBindInput3: function (e) {
        console.log('picker发送选择改变，携带值为', e.detail.value)
        this.setData({
            ['basalInfo.idealBG[3]']: e.detail.value
        })
    },

    //普通选择器（是否接受过治疗）
    ifCureBindPickerChange: function (e) {
        console.log('picker发送选择改变，携带值为', e.detail.value)
        this.setData({
                ['basalInfo.ifCureIndex']: e.detail.value
            }),
            this.setData({
                ifShow: this.data.basalInfo.ifCureIndex > 0 ? true : false,
            })
    },

    //数字输入（已接收治疗的每日胰岛素剂量）
    cureTDIBindInput: function (e) {
        console.log('input发送选择改变，携带值为', e.detail.value)
        this.setData({
            ['basalInfo.cureTDI']: e.detail.value
        })
    },

    //普通选择器（血糖控制情况）
    bgConBindPickerChange: function (e) {
        console.log('picker发送选择改变，携带值为', e.detail.value)
        this.setData({
            ['basalInfo.bgConIndex']: parseInt(e.detail.value)
        })
        console.log('basalInfo', this.data.basalInfo)
    },

    //早餐时间
    breakfastbindDateChange: function (e) {
        console.log('picker发送选择改变，携带值为', e.detail.value)
        this.setData({
            ['dailyLife.breakfast']: e.detail.value
        })
    },

    //午餐时间
    lunchbindDateChange: function (e) {
        console.log('picker发送选择改变，携带值为', e.detail.value)
        this.setData({
            ['dailyLife.lunch']: e.detail.value
        })
    },

    //早餐时间
    dinnerbindDateChange: function (e) {
        console.log('picker发送选择改变，携带值为', e.detail.value)
        this.setData({
            ['dailyLife.dinner']: e.detail.value
        })
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
        console.log("你好，患者基础信息")
        this.setData({
            patient_id: options.id
        })
        console.log(this.data.patient_id)
        //从后端获取病人基础信息
        wx.request({
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/doctor?Action=GetPatientDetail`,
            method: 'POST',
            header: {
                "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token'),
            },
            data: {
                //这里要用parseInt，不然后端会将id值识别为string，即使前端确实传的是数值
                "patient_id": parseInt(this.data.patient_id)
            },
            success: (res) => {
                // console.log("返回患者信息：", res)
                var patient = res.data.message
                console.log("返回患者信息：", patient)

                // this.setData({
                //     ['basalInfo.bw']: patient.weight,
                //     ['basalInfo.bh']: patient.height * 100
                // })

                var age = patient.age;
                if (age >= 10 && age <= 14) {
                    this.setData({
                        ['basalInfo.ageIndex']: 0
                    })
                } else if (age > 14 && age <= 18) {
                    this.setData({
                        ['basalInfo.ageIndex']: 1
                    })
                } else if (age > 18) {
                    this.setData({
                        ['basalInfo.ageIndex']: 2
                    })
                }

                // var diaType = patient.type_of_diabetes
                // if (diaType == "T1DM") {
                //     this.setData({
                //         ['basalInfo.diaTypeIndex']: 0
                //     })
                // } else if (diaType == "T2DM") {
                //     this.setData({
                //         ['basalInfo.diaTypeIndex']: 1
                //     })
                // }
            }
        })

        //获取药物推荐
        wx.request({
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/algorithm?Action=Agent`,
            method: 'POST',
            header: {
                "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token'),
            },
            data: {
                "time": Math.round(new Date().getTime() / 1000),
                //这里要用parseInt，不然后端会将id值识别为string，即使前端确实传的是数值
                "patient_id": parseInt(this.data.patient_id)
            },
            success: (res) => {
                console.log(res)
                if (Object.keys(res.data).length > 0) {
                    console.log("返回用药推荐信息：", res.data.message)
                    this.setData({
                        drugRecommend: this.groupDrugs(res.data.message)
                    });
                }
            }
        })
    },
    groupDrugs(message) {
        var drugRecommend = []
        for (let i = 0; i < message.length; i++) {
            var drugs = message[i]
            var group = []
            for (let j = 0; j < drugs.length; j += 2) {
                group.push(drugs.slice(j, j + 2));
            }
            drugRecommend.push(group)
        }
        return drugRecommend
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