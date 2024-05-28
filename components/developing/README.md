.json中添加
"developing":"/components/developing/developing",

.js中添加
data中添加：
showDeveloping:false
添加一个方法：
changeDeveloping(e){
    this.setData({
        showDeveloping:e.detail
    })
},

.wxml中添加
<developing showDeveloping="{{showDeveloping}}" bind:changeDeveloping="changeDeveloping">
</developing>