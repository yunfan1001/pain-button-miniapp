Page({
  data: {
    loading: false,
  },

  onLoad: function () {
    // 检查是否已登录
    const app = getApp();
    if (app.globalData.isLoggedIn && app.globalData.userInfo) {
      // 已登录，跳转到首页
      wx.switchTab({
        url: '/pages/home/index',
      });
    }
  },

  onGetUserProfile: function () {
    const self = this;
    const app = getApp();

    // 检查是否有 openid
    if (!app.globalData.openid) {
      wx.showToast({
        title: '获取用户信息失败，请重试',
        icon: 'none',
      });
      return;
    }

    self.setData({ loading: true });

    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        console.log('getUserProfile success:', res);
        const userInfo = res.userInfo;

        // 保存用户信息到云数据库
        wx.cloud.database().collection('users').where({
          openid: app.globalData.openid,
        }).get().then(dbRes => {
          if (dbRes.data.length > 0) {
            // 用户已存在，更新信息
            return wx.cloud.database().collection('users').doc(dbRes.data[0]._id).update({
              data: {
                nickName: userInfo.nickName,
                avatarUrl: userInfo.avatarUrl,
                updateTime: new Date(),
              }
            });
          } else {
            // 新用户，添加到数据库
            return wx.cloud.database().collection('users').add({
              data: {
                openid: app.globalData.openid,
                nickName: userInfo.nickName,
                avatarUrl: userInfo.avatarUrl,
                createTime: new Date(),
              }
            });
          }
        }).then(res => {
          console.log('用户信息已保存到数据库');
          // 保存到全局和本地存储
          app.setUserInfo(userInfo);
          
          self.setData({ loading: false });
          
          wx.showToast({
            title: '登录成功',
            icon: 'success',
            duration: 1500,
          });

          // 延迟跳转，让用户看到成功提示
          setTimeout(() => {
            wx.switchTab({
              url: '/pages/home/index',
            });
          }, 1500);
        }).catch(err => {
          console.error('保存用户信息失败:', err);
          self.setData({ loading: false });
          wx.showToast({
            title: '保存用户信息失败，请重试',
            icon: 'none',
          });
        });
      },
      fail: (err) => {
        console.error('getUserProfile failed:', err);
        self.setData({ loading: false });
        wx.showToast({
          title: '授权失败，请重试',
          icon: 'none',
        });
      }
    });
  },
});
