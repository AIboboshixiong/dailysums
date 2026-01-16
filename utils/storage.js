const KEY = "Kousuan_Settings_V1";
function getSettings() {
  const s = wx.getStorageSync(KEY);
  return s || null;
}
function setSettings(s) {
  wx.setStorageSync(KEY, s);
  const app = getApp();
  if (app) {
    app.globalData.settings = s;
  }
}
module.exports = { getSettings, setSettings };
