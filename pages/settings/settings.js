const { getSettings, setSettings } = require("../../utils/storage.js");
Page({
  data:{
    topic:"",
    topicName:"",
    counts:[5,10,15,20,30,50],
    printCounts:[10,20,30,40,50,60,80,100],
    settings: getApp().globalData.settings,
    
    // Custom Picker Data
    pickerVisible: false,
    pickerTitle: '',
    pickerList: [],
    currentPickerKey: ''
  },
  onLoad(opt){
    const topic = opt.topic || getApp().globalData.topic || "add20";
    this.setData({ topic, topicName: this.readable(topic) });
    const s = getSettings() || getApp().globalData.settings;
    this.setData({ settings: s });
  },
  readable(key){
    const map = {
      add20:"20以内加法", sub20:"20以内减法", mix20:"20以内加减混合",
      addNoCarry50:"50以内不进位加法", add50:"50以内进位加法",
      subNoBorrow50:"50以内不退位减法", sub50:"50以内退位减法",
      mix50:"50以内加减混合",
      add100:"100以内加法", sub100:"100以内减法", mix100:"100以内加减混合"
    };
    return map[key] || key;
  },
  
  // Custom Picker Logic
  openPicker(e) {
    const key = e.currentTarget.dataset.key;
    let list = [];
    let title = "";

    if (key === 'onlineCount') {
      title = "选择题目数量";
      list = this.data.counts.map(n => ({ label: n + "题", value: n }));
    } else if (key === 'scorePos') {
      title = "选择得数位置";
      list = [
        { label: "在右边", value: "right" },
        { label: "在下方", value: "bottom" }
      ];
    } else if (key === 'autoConfirm') {
      title = "自动确认设置";
      list = [
        { label: "关闭", value: 0 },
        { label: "是 (10秒)", value: 1 },
        { label: "是 (5秒)", value: 2 }
      ];
    } else if (key === 'printCount') {
      title = "选择打印题量";
      list = this.data.printCounts.map(n => ({ label: n + "题", value: n }));
    }

    this.setData({
      pickerVisible: true,
      pickerTitle: title,
      pickerList: list,
      currentPickerKey: key
    });
  },

  closePicker() {
    this.setData({ pickerVisible: false });
  },
  
  noop() {},

  onPickerSelect(e) {
    const key = this.data.currentPickerKey;
    let s = { ...this.data.settings };
    const value = e.currentTarget.dataset.value;
 
    if (key === 'onlineCount') {
      s.onlineCount = Number(value);
    } else if (key === 'scorePos') {
      s.scorePos = value;
    } else if (key === 'autoConfirm') {
      const idx = Number(value);
      if (idx === 0) {
        s.autoConfirm = false;
        s.autoConfirmSec = 0;
      } else if (idx === 1) {
        s.autoConfirm = true;
        s.autoConfirmSec = 10;
      } else if (idx === 2) {
        s.autoConfirm = true;
        s.autoConfirmSec = 5;
      }
    } else if (key === 'printCount') {
      s.printCount = Number(value);
    }
 
    this.setData({ settings: s, pickerVisible: false });
    setSettings(s);
  },

  toggleSpeak(e){
    const s = { ...this.data.settings, speak: e.detail.value };
    this.setData({ settings: s }); setSettings(s);
  },
  goPractice(){
    wx.navigateTo({ url: `/pages/practice/practice?topic=${this.data.topic}` });
  },
  goPrint(){
    wx.navigateTo({ url: `/pages/print/print?topic=${this.data.topic}` });
  }
})
