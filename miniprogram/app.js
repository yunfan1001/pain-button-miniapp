// app.js
App({
  onLaunch: function () {
    this.globalData = {
      env: "cloud1-7gx0bnf0e1234567", // 请替换为你的云环境 ID
      userInfo: null,
      openid: null,
      isLoggedIn: false,
    };
    
    if (!wx.cloud) {
      console.error("请使用 2.2.3 或以上的基础库以使用云能力");
    } else {
      wx.cloud.init({
        env: this.globalData.env,
        traceUser: true,
      });
    }

    // 检查是否已登录
    this.checkLogin();
  },

  checkLogin: function () {
    const self = this;
    // 从本地存储获取 openid
    const openid = wx.getStorageSync('openid');
    const userInfo = wx.getStorageSync('userInfo');
    
    if (openid && userInfo) {
      self.globalData.openid = openid;
      self.globalData.userInfo = userInfo;
      self.globalData.isLoggedIn = true;
      console.log('已登录，openid:', openid);
    } else {
      // 获取新的 openid
      self.getOpenid();
    }
  },

  getOpenid: function () {
    const self = this;
    wx.cloud.callFunction({
      name: 'login',
      complete: res => {
        console.log('云函数返回结果:', res);
        if (res.result && res.result.openid) {
          self.globalData.openid = res.result.openid;
          // 保存到本地存储
          wx.setStorageSync('openid', res.result.openid);
        } else if (res.errMsg) {
          console.error('获取 openid 失败:', res.errMsg);
          // 使用临时 openid 用于测试
          const tempOpenid = 'test_openid_' + Date.now();
          self.globalData.openid = tempOpenid;
          wx.setStorageSync('openid', tempOpenid);
        }
      }
    });
  },

  // 登录成功后调用
  setUserInfo: function (userInfo) {
    this.globalData.userInfo = userInfo;
    this.globalData.isLoggedIn = true;
    // 保存到本地存储
    wx.setStorageSync('userInfo', userInfo);
  },

  // 退出登录
  logout: function () {
    this.globalData.userInfo = null;
    this.globalData.isLoggedIn = false;
    wx.removeStorageSync('userInfo');
    wx.reLaunch({
      url: '/pages/login/index',
    });
  }
});
