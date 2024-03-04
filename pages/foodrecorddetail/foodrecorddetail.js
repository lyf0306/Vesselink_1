var app = getApp();
Component({
  options: {
    // styleIsolation: 'apply-shared',
  },
  data: {
    gridConfig: {
        column: 1,
      },

    userInput: '',

    style: 'height: 150rpx',

    mode: '',
    dateVisible: false,
    date: formatDate(new Date()), // 使用自定义函数格式化当前时间
    secondVisible: false,
    second: formatTime(new Date()), // 使用自定义函数格式化当前时间

    fileList: [],
    imageNum:3,
    imgId:'',//上传图片的id
    predHid: false
  },
  methods: {
    // 处理用户输入事件
    handleInput(e) {
      const { value } = e.detail;
      this.setData({
        userInput: value // 将用户输入的内容保存到 data 中
      });
    //   console.log(this.data.userInput);
    },
    showPicker(e) {
      const { mode } = e.currentTarget.dataset; // 从事件对象中获取模式值
      this.setData({
        mode,
        [`${mode}Visible`]: true,
      });
    },
    hidePicker() {
      const { mode } = this.data;
      this.setData({
        [`${mode}Visible`]: false,
      });
    },
    onConfirm(e) {
      const { value } = e?.detail;
      const { mode } = this.data;
      this.setData({
        [mode]: value,
      });

      this.hidePicker();
    },

    onColumnChange(e) {
      console.log('pick', e?.detail?.value);
    },

    handleAdd(e) {
      const { fileList } = this.data;
      const { files } = e.detail;

      // 方法1：选择完所有图片之后，统一上传，因此选择完就直接展示
      this.setData({
        fileList: [...fileList, ...files], // 此时设置了 fileList 之后才会展示选择的图片
      });
      console.log("upload begin");
      this.data.fileList.forEach(file => this.uploadFile(file))
    },
    uploadFile(file) {
      var that = this;
      // const file = this.data.fileList[0]; 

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
                      console.log("read successfully");
                      console.log(res);
                      wx.request({ // 调用接口
                          url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/files/upload?Name=avatar`,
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
    },
    handleRemove(e) {
      const { index } = e.detail;
      const { fileList } = this.data;

      fileList.splice(index, 1);
      this.setData({
        fileList,
      });
    },
    updateImgNum(e){
      const { value } = e.detail;
      this.setData({
        imageNum: value // 将用户输入的内容保存到 data 中
      });
      // console.log(this.data.imageNum);
    },
    segmentImg(){
      const { protocol, host } = app.globalData;
      const segmentUrl = `${protocol}://${host}/bgmp/api/diet?Action=SegRec`
      console.log(segmentUrl);

      // 图片上传成功后进行图片识别
      // this.data.imgId = JSON.parse(res.data).message;
      console.log(this.data.imgId);
      // 显示
      wx.showLoading({
        title: '识别中',
      });      
      // wx.showToast({
      //   title: '识别中',
      //   icon: 'success',
      // });  
      wx.request({
        url: segmentUrl,
        method: 'POST',
        header: {
          "Content-Type": "application/json",
          "x-api-key": wx.getStorageSync('token')
        },
        data: {
          "sid": this.data.imgId,
          "num": this.data.imageNum
        },
        success: (secondApiRes) => {
          console.log("第二个API调用响应:", secondApiRes);
          // 隐藏
          wx.hideLoading();
          // wx.hideToast();
        },
        fail: (secondApiError) => {
          console.log("第二个API调用失败:", secondApiError);
          wx.hideLoading();
        }
      });
    }
    // uploadFile() {
    //   const { protocol, host, port } = app.globalData;
    //   const uploadUrl = `${protocol}://${host}/bgmp/api/files/upload?Name=avatar`;
    //   const analyseUrl = `${protocol}://${host}/bgmp/api/diet?Action=SegRec`

    //   console.log(uploadUrl);
    //   console.log(this.data.fileList);


    //   wx.uploadFile({
    //     url: uploadUrl,
    //     filePath: this.data.fileList[0].url,
    //     name: 'image',
    //     header: {
    //       "Content-Type": "image/jpeg", 
    //       "x-api-key": wx.getStorageSync('token') // 设置请求头中的 token
    //     },
    //     // formData: { user: 'test' },
    //     success: (res) => {
    //       console.log(res);
    //       // 检查图片上传是否成功（根据服务器响应调整）
    //       if (res.statusCode == 200) {
    //         // 图片上传成功后进行第二个API调用
    //         this.data.sid = JSON.parse(res.data).message;
    //         console.log(this.data.sid);            
    //         wx.request({
    //           url: analyseUrl,
    //           method: 'POST',
    //           header: {
    //             // "Content-Type": "application/json",
    //             "x-api-key": wx.getStorageSync('token')
    //           },
    //           data: {
    //             "sid": this.data.sid,
    //             "num": this.data.imageNum
    //           },
    //           success: (secondApiRes) => {
    //             console.log("第二个API调用响应:", secondApiRes);
    //             // 在此处理第二个API调用的响应
    //           },
    //           fail: (secondApiError) => {
    //             console.log("第二个API调用失败:", secondApiError);
    //             // 在此处理第二个API调用的失败
    //           }
    //         });
    //       } else {
    //         console.log("图片上传失败");
    //       }
    //     }
    //   });
    // },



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


// 自定义函数，格式化日期时间
function formatDate(date) {
  var year = date.getFullYear();
  var month = padZero(date.getMonth() + 1); //月份是从0开始的
  var day = padZero(date.getDate());
  return year + '-' + month + '-' + day;
}

// 自定义函数，格式化日期时间
function formatTime(date) {
  var hours = padZero(date.getHours());
  var minutes = padZero(date.getMinutes());
  var seconds = padZero(date.getSeconds());
  return hours + ':' + minutes + ':' + seconds;
}


// 自定义函数，补零
function padZero(num) {
  return (num < 10 ? '0' : '') + num;
}