// pages/history/history.js
const app = getApp()

Page({
  data: {
    logs: [],
    summary: null,
    isEmpty: true
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const logs = app.getTodayLogs()
    const summary = app.getTodaySummary()
    // 按时间倒序
    const sortedLogs = [...logs].reverse()
    this.setData({
      logs: sortedLogs,
      summary,
      isEmpty: sortedLogs.length === 0
    })
  },

  onDeleteItem(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      confirmColor: '#FF6B6B',
      success: (res) => {
        if (res.confirm) {
          app.removeFoodLog(id)
          this.loadData()
          wx.showToast({ title: '已删除', icon: 'success' })
        }
      }
    })
  },

  onClearAll() {
    wx.showModal({
      title: '清空今日记录',
      content: '确定要清空今天所有的饮食记录吗？此操作不可撤销。',
      confirmColor: '#FF6B6B',
      success: (res) => {
        if (res.confirm) {
          const today = app.getTodayKey()
          const logs = wx.getStorageSync('foodLogs') || {}
          logs[today] = []
          wx.setStorageSync('foodLogs', logs)
          this.loadData()
          wx.showToast({ title: '已清空', icon: 'success' })
        }
      }
    })
  }
})
