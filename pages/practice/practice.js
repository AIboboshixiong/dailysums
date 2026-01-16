const { makePaper } = require("../../utils/question.js");
const { getSettings } = require("../../utils/storage.js");
const { speak } = require("../../utils/audio.js");

Page({
  data: {
    topic: "",
    total: 10,
    index: 0,
    qs: [],
    current: { expr: "", ans: null },
    input: "",
    // Numeric keys 1-9, 0, . (arranged for 3-column grid)
    keys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0"],
    time: 0,
    timeStr: "00:00",
    isFinished: false,
    correctCount: 0,
    wrongCount: 0,
    isError: false,
    answeringState: "answering",
    lastAnswerRight: null,
    firstAttemptDone: false,
    hintShown: false,
    lastInputAt: 0
  },

  onLoad(opt) {
    const topic = opt.topic || getApp().globalData.topic || "add20";
    const s = getSettings() || getApp().globalData.settings;
    const total = s.onlineCount;
    const qs = makePaper(topic, total);
    this.setData({ topic, total, qs, current: qs[0] });
    this.tick();
    if (getApp().globalData.settings.speak) speak("start");
  },

  tick() {
    this.timer = setInterval(() => {
      if (this.data.isFinished) return;
      const t = this.data.time + 1;
      const m = String(Math.floor(t / 60)).padStart(2, "0");
      const s = String(t % 60).padStart(2, "0");
      this.setData({ time: t, timeStr: `${m}:${s}` });

      const auto = getApp().globalData.settings.autoConfirm;
      const sec = getApp().globalData.settings.autoConfirmSec;
      // Auto confirm logic only if input is not empty
      if (
        auto &&
        this.data.answeringState === "answering" &&
        this.data.input !== "" &&
        sec > 0 &&
        (this.data.time - this.data.lastInputAt) >= sec
      ) {
        this.confirm();
      }
    }, 1000);
  },

  onUnload() {
    clearInterval(this.timer);
  },

  tapKey(e) {
    if (this.data.isFinished) return;
    const k = e.currentTarget.dataset.k;
    if (k === "⌫") {
      this.setData({ input: this.data.input.slice(0, -1) });
      return;
    }
    if (k === "." && this.data.input.includes(".")) {
      return;
    }
    // Limit length
    if (this.data.input.length >= 6) return;
    
    this.setData({ input: this.data.input + k, lastInputAt: this.data.time });
  },

  confirm() {
    if (this.data.isFinished) return;
    if (this.data.input === "") return;

    const cur = this.data.current;
    const right = Number(this.data.input) === cur.ans;

    if (right) {
      if (getApp().globalData.settings.speak) speak("right");
      const updates = {
        answeringState: "feedback",
        isError: false,
        lastAnswerRight: true
      };
      if (!this.data.firstAttemptDone) {
        updates.correctCount = this.data.correctCount + 1;
      }
      this.setData({ ...updates, firstAttemptDone: true });
    } else {
      if (getApp().globalData.settings.speak) speak("wrong");
      const updates = {
        isError: true,
        answeringState: "feedback",
        lastAnswerRight: false
      };
      if (!this.data.firstAttemptDone) {
        updates.wrongCount = this.data.wrongCount + 1;
      }
      this.setData({ ...updates, firstAttemptDone: true });
    }
  },

  nextQuestion() {
    const next = this.data.index + 1;
    if (next >= this.data.total) {
      this.finish();
    } else {
      this.setData({ 
        index: next, 
        current: this.data.qs[next], 
        input: "",
        answeringState: "answering",
        isError: false,
        lastAnswerRight: null,
        firstAttemptDone: false,
        hintShown: false
      });
      // Optionally speak start again?
    }
  },
 
  reAnswer() {
    if (this.data.isFinished) return;
    this.setData({
      answeringState: "answering",
      isError: false,
      lastAnswerRight: null,
      input: "",
      hintShown: false
    });
  },
  
  hint() {
    if (this.data.isFinished) return;
    const cur = this.data.current;
    this.setData({ 
      input: String(cur.ans),
      answeringState: "feedback",
      isError: false,
      lastAnswerRight: true,
      hintShown: true
    });
  },

  finish() {
    clearInterval(this.timer);
    this.setData({ isFinished: true });
    // Save record if needed (future feature)
  },

  restart() {
    // Reload current page setup
    const total = getApp().globalData.settings.onlineCount;
    const qs = makePaper(this.data.topic, total);
    this.setData({
      index: 0,
      qs,
      current: qs[0],
      input: "",
      time: 0,
      timeStr: "00:00",
      isFinished: false,
      correctCount: 0,
      wrongCount: 0,
      answeringState: 'answering',
      isError: false
    });
    this.tick();
  },

  goHome() {
    wx.switchTab({ url: '/pages/index/index' });
  }
});
