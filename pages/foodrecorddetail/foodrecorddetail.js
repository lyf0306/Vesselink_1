Component({
  options: {
    styleIsolation: 'apply-shared',
  },
  data: {
    userInput: '',

    style: 'height: 150rpx',

    mode: '',
    dateVisible: false,
    date: formatDate(new Date()), // 使用自定义函数格式化当前时间
    secondVisible: false,
    second: formatTime(new Date()), // 使用自定义函数格式化当前时间

    fileList: [],
    imageNum:3,
  },
  methods: {
    // 处理用户输入事件
    handleInput(e) {
      const { value } = e.detail;
      this.setData({
        userInput: value // 将用户输入的内容保存到 data 中
      });
      console.log(this.data.userInput);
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

      // 方法2：每次选择图片都上传，展示每次上传图片的进度
      // files.forEach(file => this.uploadFile(file))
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
    uploadFile(file) {
      const { protocol, host, port } = this.data;
      const uploadUrl = `${protocol}://${host}:${port}/bgmp/api/files/upload?Name=avatar`;

      const { fileList } = this.data;

      this.setData({
        fileList: [...fileList, { ...file, status: 'loading' }],
      });
      const { length } = fileList;

      const task = wx.uploadFile({
        url: uploadUrl,
        filePath: file.url,
        name: 'file',
        formData: { user: 'test' },
        success: () => {
          this.setData({
            [`fileList[${length}].status`]: 'done',
          });
        },
      });
      task.onProgressUpdate((res) => {
        this.setData({
          [`fileList[${length}].percent`]: res.progress,
        });
      });
    },
    uploadImg() {
      const { protocol, host, port } = this.data;
      const uploadUrl = `${protocol}://${host}:${port}/bgmp/api/files/upload?Name=avatar`;

      // 遍历图片列表，逐个上传
      this.data.fileList.forEach((file) => {
        wx.uploadFile({
          url: uploadUrl,
          filePath: file.url, // 图片路径
          name: 'file', // 后端接受文件的参数名
          formData: {}, // 可选的额外的 form data
          success(res) {
            const data = JSON.parse(res.data);
            console.log('上传成功:', data);
          },
          fail(err) {
            console.error('上传失败:', err);
          }
        });
      });
    }
  }
});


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