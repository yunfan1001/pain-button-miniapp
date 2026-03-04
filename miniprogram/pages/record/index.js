Page({
  data: {
    selectedEmotion: '',
    description: '',
    emotions: [
      { id: 'angry', label: '愤怒', icon: '😠' },
      { id: 'disappointed', label: '失望', icon: '😞' },
      { id: 'frustrated', label: '挫败', icon: '😤' },
      { id: 'anxious', label: '焦虑', icon: '😰' },
      { id: 'sad', label: '悲伤', icon: '😢' },
      { id: 'confused', label: '困惑', icon: '😕' },
    ],
  },

  onLoad: function () {
  },

  onEmotionSelect: function (e) {
    const emotionId = e.currentTarget.dataset.emotion;
    this.setData({
      selectedEmotion: emotionId,
    });
  },

  onDescriptionInput: function (e) {
    this.setData({
      description: e.detail.value,
    });
  },

  onSubmit: function () {
    if (!this.data.selectedEmotion) {
      wx.showToast({
        title: '请选择情绪类型',
        icon: 'none',
      });
      return;
    }

    if (!this.data.description.trim()) {
      wx.showToast({
        title: '请输入描述',
        icon: 'none',
      });
      return;
    }

    const app = getApp();
    const db = wx.cloud.database();

    db.collection('pains').add({
      data: {
        openid: app.globalData.openid,
        emotion: this.data.selectedEmotion,
        description: this.data.description,
        timestamp: new Date(),
        laterReflection: '',
        reflectionQuestions: {
          why: '',
          root: '',
          avoid: '',
          action: '',
        },
      }
    }).then(res => {
      console.log('痛苦记录已保存:', res);
      wx.showToast({
        title: '记录已保存',
        icon: 'success',
        duration: 1500,
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }).catch(err => {
      console.error('保存失败:', err);
      wx.showToast({
        title: '保存失败，请重试',
        icon: 'none',
      });
    });
  },

  onCancel: function () {
    wx.navigateBack();
  },
});
