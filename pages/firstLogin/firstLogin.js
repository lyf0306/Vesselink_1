// pages/firstLogin/firstLogin.js
var app = getApp();

Page({
  data: {
    birthday: formatDate(new Date()), // 使用自定义函数格式化当前时间
    identityOptions: ['医生', '患者'],
    identityIndex: 0,
    preferredSchoolIndex: 0,
    illnessDuration: 0,
    // date: formatDate(new Date()), // 使用自定义函数格式化当前时间
    dateVisible: false,
    second: undefined, // 使用自定义函数格式化当前时间
  },

  showPicker(e) {
    const {
      mode
    } = e.currentTarget.dataset; // 从事件对象中获取模式值
    this.setData({
      mode,
      [`${mode}Visible`]: true,
    });
  },

  hidePicker() {
    const {
      mode
    } = this.data;
    this.setData({
      [`${mode}Visible`]: false,
    });
  },

  onConfirm(e) {
    const {
      value
    } = e?.detail;
    const {
      mode
    } = this.data;
    this.setData({
      [mode]: value,
    });
    // this.setData({
    //   dietInfo: {}
    // })
    this.hidePicker();
  },
  onColumnChange(e) {
    console.log('pick', e?.detail?.value);
  },

  onBirthdayChange(e) {
    this.setData({
      birthday: e.detail.value
    })
  },

  onIdentityChange(e) {
    this.setData({
      identityIndex: e.detail.value
    })
  },

  onPreferredSchoolChange(e) {
    this.setData({
      preferredSchoolIndex: e.detail.value
    })
  },

  onIllnessDurationInput(e) {
    this.setData({
      illnessDuration: parseInt(e.detail.value)
    })
  },

  onSubmit() {
    const {
      birthday,
      identityOptions,
      identityIndex,
      preferredSchoolOptions,
      preferredSchoolIndex,
      illnessDuration
    } = this.data

    // 表单验证
    if (!birthday || identityIndex === -1 || preferredSchoolIndex === -1 || !illnessDuration) {
      wx.showToast({
        title: '请填写所有必填项',
        icon: 'none'
      });
      return;
    }

    const formData = {
      gender: identityIndex === 0 ? '男' : '女',
      birthday,
      identity: identityOptions[identityIndex],
      illnessDuration,
      preferredUnit: identityIndex === 0 ? 'mmol/L' : 'mol/L',
    }
    console.log('Form Data:', formData);

    // 提交表单
    wx.showLoading({
      title: '信息提交中...'
    });
    wx.request({ // 调用接口
      url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/files/upload?Name=avatar`,
      method: 'POST',
      header: {
        "Content-Type": "image/jpeg",
        "x-api-key": wx.getStorageSync('token')
      },
      data: ab,
      success: (res) => { // 接口调用成功，获取token并缓存
        if (res.statusCode == 200) {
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

    wx.request({
      url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/user`,
      method: 'POST',
      data: formData,
      success: (res) => {
        wx.hideLoading();
        if (res.data.success) {
          wx.showToast({
            title: '提交成功',
            icon: 'success'
          });
          // 重置表单
          this.setData({
            birthday: '',
            identityIndex: -1,
            preferredSchoolIndex: -1,
            illnessDuration: ''
          });
        } else {
          wx.showToast({
            title: '提交失败',
            icon: 'none'
          });
        }
      },
      fail: (err) => {
        wx.hideLoading();
        wx.showToast({
          title: '网络错误,请稍后重试',
          icon: 'none'
        });
        console.error('Form submission error:', err);
      }
    });
    wx.switchTab({
      url: '/pages/foodrecord/foodrecord',
    });
  }
})

function formatDate(date) {
  var year = date.getFullYear();
  var month = padZero(date.getMonth() + 1); //月份是从0开始的
  var day = padZero(date.getDate());
  return year + '-' + month + '-' + day;
}

// 自定义函数，格式化日期时间
function formatTime(date) {
  var hours = date.getHours();
  var minutes = padZero(date.getMinutes());
  // var seconds = padZero(date.getSeconds());
  // console.log(date)
  return hours + ':' + minutes;
}

// 自定义函数，补零
function padZero(num) {
  return (num < 10 ? '0' : '') + num;
}