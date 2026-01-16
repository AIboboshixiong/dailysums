Page({
  data: {
    levels: [
      { key:"numSenseA", name:"数感启蒙", desc:"数数、加减", bg:"#2BB3AE" },
      { key:"numSenseB", name:"数感进阶", desc:"老版本", bg:"#67B1FF" },
      { key:"numSenseC", name:"数感启蒙", desc:"出题版", bg:"#9A6BFF" },
      { key:"kindergarten", name:"幼小衔接", desc:"加减", bg:"#18C964" },
      { key:"grade1", name:"一年级", desc:"加减", bg:"#FFA64D" },
      { key:"grade2", name:"二年级", desc:"加减乘除", bg:"#22C1A6" },
      { key:"grade3", name:"三年级", desc:"综合", bg:"#58A6FF" },
      { key:"grade4", name:"四年级", desc:"综合", bg:"#FF6F6F" }
    ]
  },
  goLevel(e) {
    const key = e.currentTarget.dataset.key;
    getApp().globalData.level = key;
    wx.navigateTo({ url: `/pages/category/category?level=${key}` });
  }
})
