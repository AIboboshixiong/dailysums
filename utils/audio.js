function speak(type) {
  // Simple haptic feedback
  // type: 'start', 'right', 'wrong', 'click'
  if (type === 'right') {
    wx.vibrateShort({ type: 'light' });
  } else if (type === 'wrong') {
    wx.vibrateLong();
  } else if (type === 'click') {
    wx.vibrateShort({ type: 'medium' });
  }
}
module.exports = { speak };