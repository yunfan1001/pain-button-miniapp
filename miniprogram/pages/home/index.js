Page({
  data: {
    userInfo: null,
  },

  onLoad: function () {
    this.loadUserInfo();
  },

  onShow: function () {
    // 每次显示页面时检查登录状态
    // const app = getApp();
    // if (!app.globalData.isLoggedIn) {
    //   wx.reLaunch({
    //     url: '/pages/login/index',
    //   });
    // } else {
    //   this.loadUserInfo();
    // }
    this.loadUserInfo();
  },

  loadUserInfo: function () {
    const app = getApp();
    // 如果没有用户信息，使用默认值
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo,
      });
    } else {
      // 使用默认用户信息用于测试
      this.setData({
        userInfo: {
          nickName: '测试用户',
          avatarUrl: 'https://mmbiz.qpic.cn/mmbiz_png/icTdbqWNd4nEZ7zPyHEQRQiZSHIVDXqWFicWkE7BTDZeGHQduKPOJrfSdJaIGThNQjaPll2g3TgMISJian7mCHSA/0',
        }
      });
    }
  },
});
