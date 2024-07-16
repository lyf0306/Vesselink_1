// pages/firstLogin/firstLogin.js
var app = getApp();

Page({
  data: {
    birthDate: '2000-01-01',
    identityOptions: ['医生', '患者'],
    identityIndex: 0,
    preferredSchoolIndex: 0,
    illnessDuration: 0
  },

  onBirthDateChange(e) {
    this.setData({
      birthDate: e.detail.value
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
    const { birthDate, identityOptions, identityIndex, preferredSchoolOptions, preferredSchoolIndex, illnessDuration } = this.data

    // 表单验证
  if (!birthDate || identityIndex === -1 || preferredSchoolIndex === -1 || !illnessDuration) {
    wx.showToast({
      title: '请填写所有必填项',
      icon: 'none'
    });
    return;
  }

    const formData = {
      gender: identityIndex === 0 ? '男' : '女',
      birthDate,
      identity: identityOptions[identityIndex],
      illnessDuration,
      preferredUnit: identityIndex === 0 ? 'mmol/L' : 'mol/L',
    }
    console.log('Form Data:', formData);

  // 提交表单
  wx.showLoading({
    title: '提交中...'
  });

  // wx.request({
  //   url: 'your_backend_url',
  //   method: 'POST',
  //   data: formData,
  //   success: (res) => {
  //     wx.hideLoading();
  //     if (res.data.success) {
  //       wx.showToast({
  //         title: '提交成功',
  //         icon: 'success'
  //       });
  //       // 重置表单
  //       this.setData({
  //         birthDate: '',
  //         identityIndex: -1,
  //         preferredSchoolIndex: -1,
  //         illnessDuration: ''
  //       });
  //     } else {
  //       wx.showToast({
  //         title: '提交失败',
  //         icon: 'none'
  //       });
  //     }
  //   },
  //   fail: (err) => {
  //     wx.hideLoading();
  //     wx.showToast({
  //       title: '网络错误,请稍后重试',
  //       icon: 'none'
  //     });
  //     console.error('Form submission error:', err);
  //   }
  // });

      wx.switchTab({
      url: '/pages/foodrecord/foodrecord',
    });
  }
})