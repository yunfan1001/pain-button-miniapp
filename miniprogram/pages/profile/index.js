Page({
  data: {
    userInfo: null,
    painRecords: [],
    loading: true,
    emotionLabels: {
      angry: '愤怒',
      disappointed: '失望',
      frustrated: '挫败',
      anxious: '焦虑',
      sad: '悲伤',
      confused: '困惑',
    },
  },

  onLoad: function () {
    this.loadUserInfo();
    this.loadPainRecords();
  },

  onShow: function () {
    // 每次显示页面时刷新数据
    this.loadPainRecords();
  },

  loadUserInfo: function () {
    const app = getApp();
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo,
      });
    } else {
      this.setData({
        userInfo: {
          nickName: '测试用户',
          avatarUrl: '',
        }
      });
    }
  },

  loadPainRecords: function () {
    const app = getApp();
    if (!app.globalData.openid) {
      this.setData({ loading: false });
      return;
    }

    const db = wx.cloud.database();
    db.collection('pains')
      .where({
        openid: app.globalData.openid,
      })
      .orderBy('timestamp', 'desc')
      .get()
      .then(res => {
        console.log('获取痛苦记录:', res);
        this.setData({
          painRecords: res.data,
          loading: false,
        });
      })
      .catch(err => {
        console.error('获取记录失败:', err);
        this.setData({ loading: false });
      });
  },

  onRecordTap: function (e) {
    const recordId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/reflection/index?id=${recordId}`,
    });
  },

  formatDate: function (timestamp) {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}`;
  },

  onLogout: function () {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          const app = getApp();
          app.logout();
        }
      }
    });
  },
});
