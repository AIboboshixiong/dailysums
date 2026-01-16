Page({
  data:{ groups: [] },
  onLoad(opt){
    const level = opt.level || getApp().globalData.level || "grade1";
    this.setData({ groups: this.makeGroups(level) });
  },
  makeGroups(level){
    switch(level) {
      case 'numSenseA':
        return [
          {
            title: "基础认知",
            items: [
              { key:"add5", name:"5以内加法", example:"2 + 3 = ?" },
              { key:"sub5", name:"5以内减法", example:"4 - 1 = ?" }
            ]
          },
          {
            title: "10以内入门",
            items: [
              { key:"add10", name:"10以内加法", example:"3 + 6 = ?" },
              { key:"sub10", name:"10以内减法", example:"9 - 2 = ?" }
            ]
          }
        ];
      case 'numSenseB':
        return [
          {
            title: "20以内基础",
            items: [
              { key:"addNoCarry20", name:"20以内不进位加法", example:"12 + 5 = ?" },
              { key:"subNoBorrow20", name:"20以内不退位减法", example:"16 - 4 = ?" }
            ]
          },
          {
            title: "进阶挑战",
            items: [
              { key:"add20", name:"20以内进位加法", example:"8 + 7 = ?" },
              { key:"sub20", name:"20以内退位减法", example:"15 - 8 = ?" },
              { key:"unknownAdd10", name:"10以内括号填数(加)", example:"3 + ( ) = 9" },
              { key:"unknownSub10", name:"10以内括号填数(减)", example:"8 - ( ) = 2" }
            ]
          }
        ];
      case 'grade1':
        return [
          {
            title: "50以内基础",
            items: [
              { key:"addNoCarry50", name:"50以内不进位加法", example:"23 + 12 = ?" },
              { key:"subNoBorrow50", name:"50以内不退位减法", example:"45 - 20 = ?" }
            ]
          },
          {
            title: "进位退位与混合",
            items: [
              { key:"add50", name:"50以内进位加法", example:"28 + 15 = ?" },
              { key:"sub50", name:"50以内退位减法", example:"42 - 18 = ?" },
              { key:"mix20", name:"20以内连加连减", example:"5 + 8 - 4 = ?" },
              { key:"unknownAdd20", name:"20以内括号填数", example:"12 + ( ) = 20" }
            ]
          }
        ];
      case 'grade2':
        return [
          {
            title: "100以内运算",
            items: [
              { key:"add100", name:"100以内加法", example:"36 + 48 = ?" },
              { key:"sub100", name:"100以内减法", example:"72 - 39 = ?" },
              { key:"mix100", name:"100以内加减混合", example:"35 - 18 + 24 = ?" }
            ]
          },
          {
            title: "乘除法入门",
            items: [
              { key:"mulTable9", name:"表内乘法", example:"3 × 7 = ?" },
              { key:"divTable9", name:"表内除法", example:"24 ÷ 6 = ?" }
            ]
          }
        ];
      case 'grade3':
        return [
          {
            title: "乘除法进阶",
            items: [
              { key:"mul2d1d", name:"两位数乘一位数", example:"24 × 3 = ?" },
              { key:"div2d1d", name:"两位数除以一位数", example:"48 ÷ 4 = ?" }
            ]
          },
          {
            title: "综合运算",
            items: [
              { key:"mix100", name:"100以内加减混合", example:"56 + 27 - 30 = ?" },
              { key:"add1000", name:"1000以内加法", example:"350 + 420 = ?" },
              { key:"sub1000", name:"1000以内减法", example:"800 - 325 = ?" }
            ]
          }
        ];
      case 'grade4':
        return [
          {
            title: "大数运算",
            items: [
              { key:"add1000", name:"1000以内加法", example:"568 + 234 = ?" },
              { key:"sub1000", name:"1000以内减法", example:"902 - 456 = ?" }
            ]
          },
          {
            title: "综合挑战",
            items: [
              { key:"mul2d1d", name:"两位数乘法(强化)", example:"86 × 7 = ?" },
              { key:"div2d1d", name:"除法(强化)", example:"96 ÷ 8 = ?" },
              { key:"mix100", name:"百数混合速算", example:"72 - 38 + 55 = ?" }
            ]
          }
        ];
      default:
        return [
          { title:"20以内数的运算", items: [
            { key:"add20", name:"20以内加法", example:"5 + 6 = ?" },
            { key:"sub20", name:"20以内减法", example:"13 - 6 = ?" }
          ]}
        ];
    }
  },
  start(e){
    const key = e.currentTarget.dataset.key;
    getApp().globalData.topic = key;
    wx.navigateTo({ url: `/pages/settings/settings?topic=${key}` });
  }
})
