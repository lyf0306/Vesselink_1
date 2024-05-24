import * as echarts from '../../ec-canvas/echarts';
const tabService = require("../../utils/tab-service");

// var week = {
//     1: '星期一',
//     2: '星期二',
//     3: '星期三',
//     4: '星期四',
//     5: '星期五',
//     6: '星期六',
//     7: '星期日',
// }
var app = getApp();

// var dateStringConstant='2024-02-04';
// var date=new Date()
// var fullYear=date.getFullYear();
// var fullMonth=date.getMonth();
// var fullDay=date.getDate();

// pages/bloodsugar/bloodsugar.js
// var 声明是全局作用域或函数作用域，而 let 和 var 是块作用域。 var 变量可以在其范围内更新和重新声明； let 变量可以被更新但不能重新声明； var 变量既不能更新也不能重新声明。

function goTimeTrans(date) {
    var date = new Date(parseInt(date * 1000)); //如果date为13位不需要乘1000
    var Y = date.getFullYear() + '-';
    var M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1) + '-';
    var D = (date.getDate() < 10 ? '0' + (date.getDate()) : date.getDate()) + ' ';
    var h = (date.getHours() < 10 ? '0' + date.getHours() : date.getHours()) + ':';
    var m = (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()) + ':';
    var s = (date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds());
    return Y + M + D + h + m + s;
}
let processedBgs = []
// let avg_bg = "0.0"
// let percentage_ = "0"
// 将获得到的bg数据放到js的各项数据上
function sortBy(field) {
    //根据传过来的字段进行排序
    return (x, y) => {
        return x[field] - y[field]
    }
}

function bgsToJSData(bgs, predict = false) {
    if (predict)
        predictedData = [];
    else
        existedData = [];

    processedBgs = [];
    // var avgbg = 0;
    // var len = 0;
    // var currentDayStart = parseInt(new Date().getTime() / 1000);

    // 按时间排序
    if (bgs && bgs.length > 0) {
        bgs.sort(sortBy('time'));
        // bgs = bgs.filter(item => item.time <= currentTime);
    } else {
        console.log('bgs 是 null 或空数组');
    }

    // for (let i in bgs) {
    //     len += 1;
    //     var tmpbg = bgs[i];
    //     tmpbg.time = goTimeTrans(tmpbg.time);
    //     processedBgs.push(tmpbg);
    //     avgbg += bgs[i].value;
    // }
    // if (len == 0) {
    //     avgbg = 0;
    // } else {
    //     avgbg = avgbg / len;
    // }

    // // 保留一位小数
    // avg_bg = avgbg.toFixed(1).toString();
    // // 至此今日平均血糖值数据更新完毕
    // percentage_ = Math.round(avg_bg / 20 * 100);


    // 折线图数据更新完毕
    for (let i in bgs) {
        var tmpbg = bgs[i];
        // console.log(tmpbg.time);
        // console.log(typeof(tmpbg.time));
        tmpbg.time = goTimeTrans(tmpbg.time);
        processedBgs.push(tmpbg);
    }
    for (let i in processedBgs) {
        var tmpval = new Object();
        tmpval.value = [];
        tmpval.value.push(processedBgs[i].time);
        tmpval.value.push(processedBgs[i].value);
        if (predict)
            predictedData.push(tmpval);
        else
            existedData.push(tmpval);
    }

}

function jsTimeTrans(d) {
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + ' ' + d.getHours() + ':' + d.getMinutes() + ':' + d.getSeconds();
}


function time_label_formatter(value, index) {
    // console.log(value)
    // return "{HH}:{mm}";
    return "{H}点";
    // let remainder = index % 2;
    // if (index == 0) {
    //     remainder = 0;
    // }
    // if (remainder == 0) {
    //     return "{HH}:{mm}";
    // } else {
    //     return "";
    // }
}

function formatDate(date) {
    // var year = date.getFullYear();
    // var month = (date.getMonth() + 1).toString().padStart(2, '0');
    // var day = date.getDate().toString().padStart(2, '0');
    // return `${year}-${month}-${day}`;
    var month = (date.getMonth() + 1).toString();
    var day = date.getDate().toString();
    return `${month}月${day}日`;
}

function startToCurrentFilter(bgs) {

    // 获取当前时间的时间戳（以秒为单位）
    var currentTime = parseInt(new Date().getTime() / 1000);

    // var date=new Date();//测试后删除
    // date.setFullYear(fullYear,fullMonth,fullDay);//测试后删除
    // var currentTime = parseInt(date.getTime() / 1000);//测试后删除

    // // 获取今天零时的时间戳
    // var startOfDay = new Date(fullYear,fullMonth,fullDay);
    // var startOfDay = new Date();
    // startOfDay.setHours(0, 0, 0, 0);
    // var startOfDayTimestamp = parseInt(startOfDay.getTime() / 1000);

    // 按时间排序并过滤出当前时间以前的数据
    if (bgs && bgs.length > 0) {
        
        bgs = bgs.filter(item =>  item.time <= currentTime);
    } else {
        console.log('bgs 是 null 或空数组');
    }
    return bgs;
}

function currentToEndFilter(bgs) {

    // 获取当前时间的时间戳（以秒为单位）
    var currentTime = parseInt(new Date().getTime() / 1000);
    
    // var time=new Date();//测试后删除
    // time.setFullYear(fullYear,fullMonth,fullDay);//测试后删除
    // var currentTime = parseInt(time.getTime() / 1000);//测试后删除

    // 获取今天23:59的时间戳
    var endOfDay = new Date();
    // endOfDay.setFullYear(fullYear,fullMonth,fullDay);//测试后删除
    endOfDay.setHours(23, 59, 59, 999);
    var endOfDayTimestamp = parseInt(endOfDay.getTime() / 1000);
    

    // 按时间排序并过滤出当天的数据
    if (bgs && bgs.length > 0) {
        bgs = bgs.filter(item => {
            var itemTimestamp = item.time;
            return itemTimestamp > currentTime && itemTimestamp <= endOfDayTimestamp;
        });
    } else {
        console.log('bgs 是 null 或空数组');
    }
    return bgs;

}



function initChart(canvas, width, height, dpr) {
    chart = echarts.init(canvas, null, {
        width: width,
        height: height,
        devicePixelRatio: dpr // new
    });
    option.series[0].data = existedData;
    option.series[1].data = predictedData;
    canvas.setChart(chart);
    chart.setOption(option,true); 
    return chart;
}


let existedData = []
let predictedData = []
let chart;
let option = {
    grid: {
        containLabel: true,

    },
    tooltip: {
        show: true,
        //坐标轴触发
        //trigger:'cross',
        trigger: 'axis',
        //指示器线型
        axisPointer: {
            type: 'line',
            axis: 'x',
            snap: true
        }
    },

    dataZoom: [{
        type: 'inside',
        xAxisIndex: 0,
        start: 0, //数据窗口范围的起始百分比0-100
        end: 100, //数据窗口范围的结束百分比0-100
        filterMode: 'empty',
        zoomOnMouseWheel: true,
        moveOnMouseWheel: false
    }],
    xAxis: {
        type: 'time',
        boundaryGap: false, // 距离坐标原点是否有间隙
        min: '',
        max: '',
        interval: 3600,
        maxInterval: 4 * 60 * 60 * 1000,
        axisLabel: { //  如果这个字段不设置，echarts会根据屏宽及横坐标数据自动给出间隔
            // minInterval: 14400000, // 间隔长度，可自定义（如果是时间格式，echarts会自动处理） 不行感觉没用
            // maxInterval: 14400000,
            interval: 0,
            formatter: time_label_formatter,
            rotate: 0, // 横坐标上label的倾斜度
            showMinLabel: false,
            showMaxLabel: false,
            hideOverlap: false
        },
        axisLine: {
            show: true // 显示横轴线
        },
    },
    yAxis: {
        type: 'value',
        name: 'mmol/L',
        min: 0,
        max: 20,
        interval: 3,

        boundaryGap: false, // 距离坐标原点是否有间隙
        axisLabel: {
            formatter: '{value}',
            showMinLabel: false,
            showMaxLabel: false,
        },
        axisLine: {
            show: true, // 显示纵轴线
            // symbol:'arrow',
            lineStyle: {
                width: 1,
                type: [3, 5], //'dotted'
                dashOffset: 0,
            },
            symbol: ['none', 'arrow'],
            symbolSize: [5, 10]
        },
        axisPointer: {
            snap: true
        }
    },
    series: [{
            name: "existed",
            type: 'line',
            smooth: true,
            symbol: "none",
            // triggerLineEvent:false,
            data: existedData,
            lineStyle: {
                // 阴影部分
                width: 3, // 线条颜色、粗细
                color: '#6dd4ee',
                shadowOffsetX: 0, // 折线的X偏移
                shadowOffsetY: 0, // 折线的Y偏移
                shadowBlur: 0, // 折线模糊
                // shadowColor: 'rgba(255, 181, 102, 0.4)' //折线颜色
            },
            // areaStyle: {
            //     color: {
            //         type: 'linear',
            //         // 线性渐变，前四个参数分别是 x0, y0, x2, y2, 范围从 0 - 1，相当于在图形包围盒中的百分比，如果 globalCoord 为 `true`，则该四个值是绝对的像素位置
            //         x: 0,
            //         y: 0,
            //         x2: 0,
            //         y2: 1,
            //         colorStops: [{
            //                 offset: 0,
            //                 color: 'rgba(18, 176, 207, 1)' // 0% 处的颜色
            //             },
            //             {
            //                 offset: 1,
            //                 color: 'rgba(18, 176, 207, 0)' // 100% 处的颜色
            //             }
            //         ],
            //         global: false // 缺省为 false
            //     },
            // },

        },
        {
            name: "predicted",
            type: 'line',
            smooth: true,
            symbol: "none",
            data: predictedData,
            lineStyle: {
                // 阴影部分
                width: 3, // 线条颜色、粗细
                // color: '#84e0b8',
                color: '#ff6c37',
                shadowOffsetX: 0, // 折线的X偏移
                shadowOffsetY: 0, // 折线的Y偏移
                shadowBlur: 0, // 折线模糊
                // shadowColor: 'rgba(255, 181, 102, 0.4)' //折线颜色
            },
            // areaStyle: {
            //     color: {
            //         type: 'linear',
            //         x: 0,
            //         y: 0,
            //         x2: 0,
            //         y2: 1,
            //         colorStops: [{
            //                 offset: 0,
            //                 color: 'rgba(150, 255, 209, 1)' // 0% 处的颜色
            //             },
            //             {
            //                 offset: 1,
            //                 color: 'rgba(150, 255, 209, 0)' // 100% 处的颜色
            //             }
            //         ],
            //         global: false // 缺省为 false
            //     },
            // },

        },
        {
            name: "markline",
            //标识线放在最后，否则遮挡渐变效果
            type: 'line',
            markLine: {
                symbol: ['none', 'none'], //['none']表示是一条横线；['arrow', 'none']表示线的左边是箭头，右边没右箭头；['none','arrow']表示线的左边没有箭头，右边有箭头
                label: {
                    position: "end" //将警示值放在哪个位置，三个值“start”,"middle","end" 开始 中点 结束
                },
                data: [{
                        name: "高值警戒",
                        silent: false, //鼠标悬停事件 true没有，false有
                        lineStyle: { //警戒线的样式 ，虚实 颜色
                            type: "solid", //样式  solid 和 dotted
                            color: "#6eba99",
                            width: 2 //宽度
                        },
                        yAxis: 3.9 // 警戒线的标注值，可以有多个yAxis,多条警示线 或者采用 {type : 'average', name: '平均值'}，type值有 max min average，分为最大，最小，平均值
                    },
                    {
                        name: "低值警戒",
                        silent: false, //鼠标悬停事件 true没有，false有
                        lineStyle: { //警戒线的样式 ，虚实 颜色
                            type: "solid", //样式  solid 和 dotted
                            color: "#6eba99",
                            width: 2 //宽度
                        },
                        yAxis: 10
                    }
                ]

            }
        },
    ]
}




Page({
    data: {
        config: {
            canvasSize: {
                width: 400,
                height: 400
            },
            percent: 80,
            barStyle: [{
                width: 20,
                fillStyle: '#f0f0f0'
            }, {
                width: 20,
                fillStyle: [{
                    position: 0,
                    color: '#56B37F'
                }, {
                    position: 1,
                    color: '#c0e674'
                }]
            }],
            needDot: true,
            dotStyle: [{
                r: 20,
                fillStyle: '#FCFCFC',
                shadow: 'rgba(0,0,0,.15)'
            }, {
                r: 10,
                fillStyle: '#56B37F'
            }]
        },
        percentage: 0,
        existedData: '',
        predictedData: '',
        showPredictNote: false,
        showNoContentNote: false,
        bloodSugarMin: 0,
        bloodSugarMax: 20,
        ec: {
            onInit: initChart
        },
        selectedTime: {
            minTime: '',
            maxTime: ''
        },
        dateList: [],

        pickerVisible:false,
        years:[
            {label:2021,value:2021},
            {label:2022,value:2022},
            {label:2023,value:2023},
            {label:2024,value:2024},
        ],
        months:[
            {label:1,value:1},
            {label:2,value:2},
            {label:3,value:3},
            {label:4,value:4},
        ],
        days:[
            {label:21,value:21},
            {label:22,value:22},
            {label:23,value:23},
            {label:24,value:24},
        ],


    },

    onTabsChange(e) {

    },

    onTabsClick(e) {
        var selectedDate = this.data.dateList[e.detail.value].timeStamp;
        this.showBloodSugarData(selectedDate);

        if (e.detail.value == this.data.dateList.length - 1) {
            var date=new Date();
            // date.setFullYear(fullYear,fullMonth,fullDay);//测试后删除
            this.getPredictedBloodSugarData(parseInt(date.getTime() / 1000), true);
        } else {
            this.setData({
                showPredictNote: false,
                predictedData: ""
            });

        }
    },
    uploadByHandClick(e){
        wx.navigateTo({
            url: '../../pages/bloodsugarrecord/bloodsugarrecord',
        })

    },
    uploadByFileClick(e){
        wx.navigateTo({
            url: '../../pages/bloodsugarfile/bloodsugarfile',
        })
    },
    uploadByDeviceClick(e){

    },
    onPickerChange(e){

    },
    onColumnChange(e){

    },
    onPickerCancel(e){

    },
    showPicker(e){
        this.setData({
            pickerVisible:true
        })
    },
    


    /*****处理函数*****/

    getBloodSugarData(time) {
        console.log(typeof(time) );
        var timeStart=time;
        var timeEnd=time+ 24 * 60 * 60 - 1;
        console.log(timeStart);
        console.log(timeEnd);
        wx.request({ // 调用接口
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/user?Action=ListBgs`,
            // url: 'https://124.220.110.138:443/bgmp/api/user?Action=ListBgs',
            method: 'POST',
            header: {
                "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token')
            },
            data: {
                "start": time,
                "end": time+ 24 * 60 * 60 - 1
            },
            
            success: (res) => { // 接口调用成功，获取token并缓存
                console.log(res);
                if (res.statusCode == 200) {
                    var bgs = startToCurrentFilter(res.data.message.bgs);
                    console.log(bgs);

                    bgsToJSData(bgs);
                    this.setData({
                        // avg_sugar: avg_bg,
                        // percentage: percentage_,
                        existedData: existedData,
                        showNoContentNote: existedData.length > 0 ? false : true,
                    });
                    // console.log(this.data.existedData);
                    option.series[0].data = existedData;
                    console.log("获取血糖数据完成");
                    chart.setOption(option,true); // 得重新设置Option才会生效
                } else {

                }
            },
            fail() {
                console.log("登录出现错误！");
            }
        })
    },
    showBloodSugarData(time) {
        var minTime = time * 1000;
        var maxTime = time * 1000 + 24 * 60 * 60 * 1000 - 1;
        this.setData({
            ['selectedTime.minTime']: minTime,
            ['selectedTime.maxTime']: maxTime,
        })
        option.xAxis.min = this.data.selectedTime.minTime;
        option.xAxis.max = this.data.selectedTime.maxTime;
        this.getBloodSugarData(time);
    },
    getPredictedBloodSugarData(time) {
        wx.request({ // 调用接口
            url: `${app.globalData.protocol}://${app.globalData.host}/bgmp/api/algorithm?Action=BgPredict`,
            method: 'POST',
            header: {
                "Content-Type": "application/json",
                "x-api-key": wx.getStorageSync('token')
            },
            data: {
                "time": time
            },
            success: (res) => { // 接口调用成功，获取token并缓存
                // console.log(res);
                if (res.statusCode == 200) {
                    var results = res.data.message;
                    if (results.length > 0) {
                        results = results.filter(item => {
                            //测试结束后放开
                            // var currentTime = parseInt(new Date().getTime() / 1000);
                            // var res = item.time > currentTime;
                            item.value = (item.value / 18).toFixed(1);
                            return res;
                        });
                    }
                    var todayResults = currentToEndFilter(results);
                    bgsToJSData(todayResults, true);

                    this.setData({
                        predictedData: predictedData,
                        showPredictNote: predictedData.length > 0 ? true : false,
                    });
                    // console.log(this.data.predictedData);
                    option.series[1].data = predictedData;
                    console.log("获取血糖预测数据完成");
                    if(chart){
                      chart.setOption(option,true); // 得重新设置Option才会生效
                    }
                    

                } else {

                }
            },
            fail() {
                console.log("登录出现错误！");
            }
        })
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
        // var currentDate = new Date(fullYear,fullMonth,fullDay);//测试后删除
        var currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);

        // 生成七天前的日期
        var dateList = [];
        for (let i = 6; i >= 0; i--) {
            var oneDay = {};
            var date = new Date(currentDate);
            // console.log(date);
            date.setDate(currentDate.getDate() - i);
            // console.log(date);
            var dateString = formatDate(date);
            oneDay.date = dateString;
            oneDay.timeStamp = parseInt(date.getTime() / 1000);
            dateList.push(oneDay);
        }

        // 更新数据
        this.setData({
            dateList: dateList,
        });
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
                selected: 1
            })
        }

        var lastDate = this.data.dateList[this.data.dateList.length - 1].timeStamp;
        console.log(new Date(lastDate*1000));
        this.showBloodSugarData(lastDate);
        if (this.data.existedData.length > 0)
            this.setData({
                showNoContentNote: false,
            });
        else
            this.setData({
                showNoContentNote: true,
            });
        this.getPredictedBloodSugarData(parseInt(new Date().getTime() / 1000));
        // var nowTime=new Date();//测试
        // nowTime.setFullYear(fullYear,fullMonth,fullDay);//测试
        // this.getPredictedBloodSugarData(parseInt(nowTime.getTime() / 1000));//测试

        if (this.data.predictedData.length > 0)
            this.setData({
                showPredictNote: true,
            });
        else
            this.setData({
                showPredictNote: false,
            });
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