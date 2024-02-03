// pages/foodrecord/foodrecord.js
var app = getApp();
Page({
    /**
     * 页面的初始数据
     */
    data: {
        fileList: [],
        isAuth: false,
        src: '',
        imgId: '',
        foodval: 3,
        oneText: '',
        oneValue: [],
        ones: [
        ],
        twoText: '',
        twoValue: [],
        twos: [
        ],
        threeText: '',
        threeValue: [],
        threes: [
        ],
        showHid: false,
        f1Hid: false,
        f2Hid: false,
        f3Hid: false,
        f1val: '',
        f2val: '',
        f3val: '',
        predHid: true
    },

    onUpload: async function(file) {
        var that = this;
        const { fileList } = this.data;
        
        const { length } = fileList;

        const fs = wx.getFileSystemManager()
        const ab = new ArrayBuffer(file.size);
        // 打开文件
        fs.open({
            filePath: file.url,
            flag: 'a+',
            success(res) {
                // 读取文件到 ArrayBuffer 中
                fs.read({
                    fd: res.fd,
                    arrayBuffer: ab,
                    length: file.size,
                    success(res) {
                        console.log("!!!!!!!!");
                        console.log(res);
                        wx.request({ // 调用接口
                            url: `${app.globalData.protocol}://${app.globalData.ip}:${app.globalData.port}/bgmp/api/files/upload?Name=avatar`,
                            // url: 'https://124.220.110.138:443/bgmp/api/files/upload?Name=avatar',
                            method: 'POST',
                            header: {
                                "Content-Type": "image/jpeg",
                                "x-api-key": wx.getStorageSync('token')
                            },
                            data: ab,
                            success:(res) => { // 接口调用成功，获取token并缓存
                            if(res.statusCode == 200) {
                                console.log("request");
                                console.log(res.data.message);
                                that.setData({
                                    imgId: res.data.message,
                                    predHid: false
                                });
                                console.log("upload successfully");
                              } else {
                                console.log("upload unsuccessfully");
                              }
                            },
                            fail() {
                              console.log("upload unsuccessfully");
                            }
                        });
                    }
                })
            }
        });
        console.log(typeof task);
        
        this.setData({
            fileList: [...fileList, { ...file}],
        });
    },

    upload: function(e) {
        const { fileList } = this.data.fileList;
        const { files } = e.detail;

        // // 方法1：选择完所有图片之后，统一上传，因此选择完就直接展示
        // this.setData({
        //   fileList: [...fileList, ...files], // 此时设置了 fileList 之后才会展示选择的图片
        // });
        // 方法2：每次选择图片都上传，展示每次上传图片的进度
        console.log("test");
        files.forEach(file => this.onUpload(file))
    },

    handleRemove: function(e) {
        const { index } = e.detail;
        const { fileList } = this.data;
  
        fileList.splice(index, 1);
        this.setData({
          fileList,
        });
    },

    methods: {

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
    handleChange: function(e) {
        var that = this;
        var val = e.detail.value;
        that.setData({
            foodval: parseInt(val)
        });
    },
    result: function(){
        var that = this;
        // var predictURL = 'https://124.220.110.138:443/bgmp/api/files/predict?Sid=' + String(that.data.imgId) + '&' + 'Num=' + String(that.data.foodval)
        wx.request({ // 调用接口
            url: `${app.globalData.protocol}://${app.globalData.host}:${app.globalData.port}/bgmp/api/files/predict`,
            // url: 'https://124.220.110.138:443/bgmp/api/files/predict',
            method: 'GET',
            header: {
                "Content-Type": "multipart/form-data",
                // "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token')
            },
            data: {
                Sid: that.data.imgId,
                Num: that.data.foodval
            },
            success:(res) => { // 接口调用成功，获取token并缓存
                console.log("llllllll");
                // console.log(predictURL);
                console.log(res);
              if(res.statusCode == 200) {
                  var results = that.transform(res.data.results);
                  that.setData({
                      ones: results[0],
                      twos: results[1],
                      threes: results[2],
                      showHid: false
                  })
              } else {
                 console.log("error!")
              }
            },
            fail() {
              console.log("错误！");
            }
        })
        // wx.navigateTo({
        //     url: '../foodrecordresult/foodrecordresult',
        // })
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

    },
    onColumnChange(e) {
        console.log('picker pick:', e);
    },
  
    onPickerChange(e) {
        var that = this;
        const { key } = e.currentTarget.dataset;
        const { value } = e.detail;

        console.log(key);
        console.log('picker change:', e.detail);
        that.setData({
          [`${key}Visible`]: false,
          [`${key}Value`]: value,
          [`${key}Text`]: value.join(' '),
        });
        var f1Hid = that.data.f1Hid;
        var f2Hid = that.data.f2Hid;
        var f3Hid = that.data.f3Hid;
        if(key == "one") {
            f1Hid = that.data.oneText == "都不是" ? false : true;
            console.log("that.data.f1Hid");
        }
        if(key == "two") {
            f2Hid = that.data.twoText == "都不是" ? false : true;
            console.log("that.data.f2Hid");
        }
        if(key == "three") {
            f3Hid = that.data.threeText == "都不是" ? false : true;
            console.log("that.data.f3Hid");
        }
        that.setData({
            f1Hid: f1Hid,
            f2Hid: f2Hid,
            f3Hid: f3Hid,
        })
        // console.log(that.data.cityText);
    },
  
    onPickerCancel(e) {
        var that = this;
        const { key } = e.currentTarget.dataset;
        console.log(e, '取消');
        console.log('picker1 cancel:');
        that.setData({
          [`${key}Visible`]: false,
        });
      },
      onOnePicker() {
        var that = this;
        that.setData({ oneVisible: true });
      },
      onTwoPicker() {
        var that = this;
        that.setData({ twoVisible: true });
      },
      onThreePicker() {
        var that = this;
        that.setData({ threeVisible: true });
      },
      transform(results) {
        // 定义一个空数组，用来存放转化后的结果
        let vals = [];
        // 遍历results数组，对每个子数组进行处理
        for (let i = 0; i < results.length; i++) {
            var ones = []
            // 获取当前子数组
            let subArray = results[i];
            // 遍历子数组中的元素，对每个元素，创建一个对象，把元素的值赋给对象的label和value属性
            for (let j = 0; j < subArray.length; j++) {
                // 获取当前元素
                let item = subArray[j];
                // 创建一个对象
                let obj = {};
                // 把元素的值赋给对象的label和value属性
                obj.label = item;
                obj.value = item;
                // 把创建的对象添加到结果数组中
                ones.push(obj);
            }
            let ob = {};
            ob.label = "都不是";
            ob.value = "都不是";
            ones.push(ob);
            vals.push(ones);
        }
        // 返回结果数组
        return vals;
      },
      submitres() {
          var that = this;
          console.log("ffff",that.data.f1val,that.data.f2val,that.data.f3val);
          var f1 = that.data.f1val == "" ? that.data.oneText : that.data.f1val;
          var f2 = that.data.f2val == "" ? that.data.twoText : that.data.f2val;
          var f3 = that.data.f3val == "" ? that.data.threeText : that.data.f3val;
          console.log(f1,f2,f3);
        // wx.switchTab({
        //     url: '../foodrecord/foodrecord',
        // })     
        that.onLoad(that._options);
        that.onShow(that._options);
      }
})