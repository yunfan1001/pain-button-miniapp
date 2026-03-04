Page({
  data: {
    recordId: '',
    record: null,
    loading: true,
    questions: {
      why: '',
      root: '',
      avoid: '',
      action: '',
    },
    emotionLabels: {
      angry: '愤怒',
      disappointed: '失望',
      frustrated: '挫败',
      anxious: '焦虑',
      sad: '悲伤',
      confused: '困惑',
    },
  },

  onLoad: function (options) {
    const recordId = options.id;
    this.setData({ recordId });
    this.loadRecord(recordId);
  },

  loadRecord: function (recordId) {
    const db = wx.cloud.database();
    db.collection('pains').doc(recordId).get().then(res => {
      console.log('获取记录详情:', res);
      const record = res.data;
      const questions = record.reflectionQuestions || {
        why: '',
        root: '',
        avoid: '',
        action: '',
      };
      this.setData({
        record: record,
        questions: questions,
        loading: false,
      });
    }).catch(err => {
      console.error('获取记录失败:', err);
      this.setData({ loading: false });
      wx.showToast({
        title: '加载失败',
        icon: 'none',
      });
    });
  },

  onQuestionInput: function (e) {
    const field = e.currentTarget.dataset.field;
    const value = e.detail.value;
    const questions = this.data.questions;
    questions[field] = value;
    this.setData({ questions });
  },

  onSave: function () {
    const { recordId, questions } = this.data;
    const db = wx.cloud.database();

    db.collection('pains').doc(recordId).update({
      data: {
        reflectionQuestions: questions,
        laterReflection: JSON.stringify(questions),
        reflectionTime: new Date(),
      }
    }).then(res => {
      console.log('反思已保存:', res);
      wx.showToast({
        title: '反思已保存',
        icon: 'success',
        duration: 1500,
      });
      // 延迟返回，确保用户看到成功提示
      setTimeout(() => {
        wx.navigateBack({
          delta: 1
        });
      }, 1500);
    }).catch(err => {
      console.error('保存失败:', err);
      wx.showToast({
        title: '保存失败，请重试',
        icon: 'none',
      });
    });
  },

  onBack: function () {
    wx.navigateBack({
      delta: 1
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
});
