const { makePaper } = require("../../utils/question.js");
Page({
  data:{ topic:"", count:40, qs:[], showAns:false, paperHeight:800 },
  onLoad(opt){
    const topic = opt.topic || getApp().globalData.topic || "add20";
    const count = getApp().globalData.settings.printCount;
    const qs = makePaper(topic, count);
    this.setData({ topic, count, qs });
    this.draw();
  },
  regen(){
    const qs = makePaper(this.data.topic, this.data.count);
    this.setData({ qs, showAns:false });
    this.draw();
  },
  showAnswer(){
    this.setData({ showAns: !this.data.showAns });
    this.draw();
  },
  saveImage() {
    const query = wx.createSelectorQuery();
    query.select('#paper').fields({ node: true, size: true }).exec(res => {
      const canvas = res[0].node;
      wx.canvasToTempFilePath({
        canvas,
        success: (res) => {
          wx.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success: () => wx.showToast({ title: '已保存到相册' }),
            fail: () => wx.showToast({ title: '保存失败', icon: 'none' })
          })
        }
      })
    })
  },
  async draw(){
    const query = wx.createSelectorQuery();
    query.select('#paper').fields({ node: true, size: true }).exec(res=>{
      const canvas = res[0].node;
      const width = res[0].width;
      const ctx = canvas.getContext('2d');
      const topMargin = 150;
      const col = 2;
      const gapX = (width - 40) / col;
      const gapY = 40;
      const rows = Math.ceil(this.data.qs.length / col);
      const contentHeight = topMargin + rows * gapY + 40;
      const height = contentHeight;
      this.setData({ paperHeight: height });
      canvas.width = width * 2; canvas.height = height * 2;
      ctx.scale(2,2);
      ctx.fillStyle = "#fff"; ctx.fillRect(0,0,width,height);
      ctx.fillStyle = "#333"; ctx.font = "16px sans-serif";
      ctx.fillStyle = "#eee";
      ctx.fillRect(16,16,80,80);
      ctx.fillStyle = "#666";
      ctx.font = "12px sans-serif";
      ctx.fillText("二维码", 36, 60);
      ctx.fillStyle = "#333";
      ctx.font = "16px sans-serif";
      ctx.fillText("姓名：", 110, 40);
      ctx.beginPath(); ctx.moveTo(150,40); ctx.lineTo(270,40); ctx.stroke();
      ctx.fillText("得分：", 110, 80);
      ctx.beginPath(); ctx.moveTo(150,80); ctx.lineTo(230,80); ctx.stroke();
      // separator line
      ctx.strokeStyle = "#ddd";
      ctx.beginPath(); ctx.moveTo(16,110); ctx.lineTo(width-16,110); ctx.stroke();
      ctx.fillStyle = "#333"; ctx.font = "16px sans-serif";
      let x=20, y=topMargin, colCount=col;
      this.data.qs.forEach((q,i)=>{
        const body = this.data.showAns ? `${q.expr} ${q.ans}` : `${q.expr} (  )`;
        const txt = `${i+1}. ${body}`;
        const colIdx = i % colCount;
        const rowIdx = Math.floor(i/colCount);
        const px = x + colIdx * gapX;
        const py = y + rowIdx * gapY;
        ctx.fillText(txt, px, py);
      });
    });
  }
})
