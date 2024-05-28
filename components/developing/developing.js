// components/developing/developing.js
Component({

    /**
     * 组件的属性列表
     */
    properties: {
        showDeveloping:true
    },

    /**
     * 组件的初始数据
     */
    data: {
        
    },

    /**
     * 组件的方法列表
     */
    methods: {
        closeDevelopDialog(e){
            this.triggerEvent('changeDeveloping',false)
        },
    }
})