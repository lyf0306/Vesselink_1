// components/uploadWay/uploadWay.js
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
        confirmBtn: { content: '确定', variant: 'base' },
        dialogKey: '',
        showConfirm: false,
        showWarnConfirm: false,
        showTooLongBtnContent: false,
        showMultiBtn: false,
        multiBtnList: [
          { content: '文件上传', theme: 'primary' },
          { content: '手动输入', theme: 'primary' },
          { content: '仪器扫描', theme: 'primary' },
        ],
    },

    /**
     * 组件的方法列表
     */
    methods: {
        showDialog(e) {
            const { key } = e.currentTarget.dataset;
            this.setData({ [key]: true, dialogKey: key });
          },
      
          closeDialog() {
            const { dialogKey } = this.data;
            this.setData({ [dialogKey]: false });
          },
          handleButtonClick: function(event) {
            const index = event.detail.index;
            const buttonInfo = this.data.multiBtnList[index];
            switch(buttonInfo.content){
                case '文件上传':
                    break;
                case '手动输入':
                    wx.navigateTo({
                        url: '../../pages/bloodsugarrecord/bloodsugarrecord',
                    })
                    break;
                case '手动输入':
                    break;
                default:
                    break;


            }

          },
          recordSugar(){
              console.log(111)
            wx.navigateTo({
                url: '../../pages/bloodsugarrecord/bloodsugarrecord',
            })
        },
    }
})