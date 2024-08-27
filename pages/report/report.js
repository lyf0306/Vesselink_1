// pages/report/report.js
var app = getApp();
//引入echarts(注意不是ec-canvas/ec-canvas，而是ec-canvas/echarts)
import * as echarts from "../../ec-canvas/echarts";

//血糖图表
let sugarChart;
let sugarChartData = [{
        'value': 175,
        'name': '正常'
    },
    {
        'value': 120,
        'name': '偏高'
    },
    {
        'value': 36,
        'name': '偏低'
    }
]
let sugarChartOption = {
    tooltip: {
        show: false,
        trigger: 'item',
        formatter: "{a} <br/>{b}: {c} ({d}%)",
    },
    legend: {
        orient: 'vertical',
        left: '75%', //图例距离左的距离
        y: 'center', //图例上下居中
    },
    color: ['#00D868', '#F19696', '#ffca28'], //黄色FF82AB
    series: [        {
        name: '血糖',
        type: 'pie',
        center: ["38%", "50%"], // 饼图左右、上下位置
        radius: ['42.87%', '0.00%'], //外径、内径
        avoidLabelOverlap: true,
        itemStyle: {
            borderRadius: [0, 0, 5, 5],
            borderColor: '#fff',
            borderWidth: 2
        },
        label: {
            show: true,
            position: 'inside',
            fontSize: 12,
            fontWeight:'bold',
            color:'#fff',
            formatter: "{d}%",
        },
        labelLayout: {
            verticalAlign: "center",

        },
        emphasis: {
            scale: false, //是否开启选中放大
            label: {
                show: true,
            },
        },
        data: sugarChartData
    },
    // {
    //         name: '血糖',
    //         type: 'pie',
    //         center: ["38%", "50%"], // 饼图左右、上下位置
    //         radius: ['42.87%', '0.00%'], //外径、内径
    //         avoidLabelOverlap: true,
    //         itemStyle: {
    //             borderRadius: [0, 0, 5, 5],
    //             borderColor: '#fff',
    //             borderWidth: 2
    //         },
    //         labelLine: {

    //             show: true,
    //             length: 90, // 第一段指示线长度
    //             length2: 10, //第二段指示线长度
    //             lineStyle: {
    //                 color: ['#00D868', '#F19696', '#F9F06F'] // 指示线颜色  
    //             },
    //         },
    //         label: {
    //             show: false,
    //             position: 'outside',
    //             fontSize: 10,
    //             formatter: "{b}\n{c}次\n({d}%)",
    //             padding: [0, -20],
    //         },
    //         labelLayout: {
    //             verticalAlign: "bottom",
    //             dy: -10,
    //         },
    //         emphasis: {
    //             scale: false, //是否开启选中放大
    //             label: {
    //                 show: true,
    //                 fontSize: 14,
    //             },
    //         },

    //         data: sugarChartData
    //     },

    ]
}

function initSugarChart(canvas, width, height, dpr) {
    sugarChart = echarts.init(canvas, null, {
        width: width,
        height: height,
        devicePixelRatio: dpr // new
    });
    canvas.setChart(sugarChart);
    sugarChart.setOption(sugarChartOption);
    return sugarChart;
}


//饮食图表
let foodChart;
let foodChartData = []
let foodChartOption = {

    grid: {
        //  left: '20%', //距离左侧边距
        //  right: '0%',
        //  top: '10%',
        //  bottom:'25%',
        containLabel: false
    },
    legend: {
        orient: 'horizontal',
        // left: '75%', //图例距离左的距离
        x: 'center', //可设定图例在左、右、居中
        y: 'bottom', //可设定图例在上、下、居中
    },
    dataZoom: [{
        type: 'inside', //1平移 缩放
        throttle: '50', //设置触发视图刷新的频率。单位为毫秒（ms）。
        minValueSpan: 5, //用于限制窗口大小的最小值,在类目轴上可以设置为 5 表示 5 个类目
        start: 1, //数据窗口范围的起始百分比 范围是：0 ~ 100。表示 0% ~ 100%。
        end: 10, //数据窗口范围的结束百分比。范围是：0 ~ 100。
        zoomLock: true, //如果设置为 true 则锁定选择区域的大小，也就是说，只能平移，不能缩放。
    }],
    color: ['#F9F06F', '#F19696', '#00D868'],
    tooltip: {
        trigger: 'item', // 触发类型，可选值: 'item'（数据项触发），'axis'（坐标轴触发），'none'（不触发）
        axisPointer: {
            type: 'line', // 设置触发提示的指示器类型 
            // 可选值: 'line'（直线指示器），'shadow'（阴影指示器），'cross'（十字准星指示器）
        },
        backgroundColor: 'rgba(0,47,54,1)', // 设置背景颜色
        textStyle: {
            color: '#fff', // 设置文本颜色
            fontSize: 12, // 设置文字大小

        },
        padding: [5, 10], // 内边距
        //  formatter: `2023年{b}<br/>US$ {c}`, 
    },


    xAxis: {
        type: 'category',
        data: ['12', '13', '14', '15', '16', '17', '18'],
        axisLine: {
            onZero: true
        },
        axisTick: {
            show: true,
            inside: true //刻度内置
        },
        splitLine: { //网格线
            show: true
        },
    },
    yAxis: {
        type: 'value',
        axisLine: {
            show: true,
            onZero: true,
            symbol: ['none', 'arrow'],
            symbolSize: [5, 10],
            symbolOffset: [0, 8]
        },

    },
    series: [{
            name: "蛋白质",
            data: [0, 0, 0, 0, 20, 0, 5],
            type: 'line',
            smooth: false, //
        },
        {
            name: "碳水",
            data: [10, 10, 10, 10, 25, 0, 6],
            type: 'line',
            smooth: false, //
        },
        {
            name: "脂肪",
            data: [5, 5, 5, 5, 20, 30, 60],
            type: 'line',
            smooth: false, //
        }
    ]
};

function initFoodChart(canvas, width, height, dpr) {
    foodChart = echarts.init(canvas, null, {
        width: width,
        height: height,
        devicePixelRatio: dpr // new
    });
    canvas.setChart(foodChart);
    foodChart.setOption(foodChartOption);
    return foodChart;
}

Page({

    /**
     * 页面的初始数据
     */
    data: {
        sugarChart: {
            onInit: initSugarChart
        },
        foodChart: {
            onInit: initFoodChart
        },
        showedModel: "sugar",
        sugarData: {
            sumTimes: 2,
            normalTimes: 1,
            highTimes: 1,
            lowTimes: 0,
        },
        foodData: {
            sumTimes: 7,
            threeTimes: 3,
            twoTimes: 3,
            oneTimes: 1,
            snackTimes: 3
        }
    },
    modelChange(e) {
        var model = e.currentTarget.dataset.model;
        this.setData({
            showedModel: model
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