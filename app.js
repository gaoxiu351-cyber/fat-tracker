// app.js
App({
  onLaunch() {
    const today = this.getTodayKey()
    const logs = wx.getStorageSync('foodLogs') || {}
    if (!logs[today]) {
      logs[today] = []
      wx.setStorageSync('foodLogs', logs)
    }
  },

  getTodayKey() {
    const d = new Date()
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
  },

  getTargets() {
    return wx.getStorageSync('dailyTargets') || {
      calories: 2000,
      protein: 150,
      fat: 65,
      carbs: 250
    }
  },

  setTargets(targets) {
    wx.setStorageSync('dailyTargets', targets)
  },

  getTodayLogs() {
    const today = this.getTodayKey()
    const logs = wx.getStorageSync('foodLogs') || {}
    return logs[today] || []
  },

  addFoodLog(entry) {
    const today = this.getTodayKey()
    const logs = wx.getStorageSync('foodLogs') || {}
    if (!logs[today]) logs[today] = []
    logs[today].push({
      ...entry,
      id: Date.now(),
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    })
    wx.setStorageSync('foodLogs', logs)
  },

  removeFoodLog(id) {
    const today = this.getTodayKey()
    const logs = wx.getStorageSync('foodLogs') || {}
    if (logs[today]) {
      logs[today] = logs[today].filter(item => item.id !== id)
      wx.setStorageSync('foodLogs', logs)
    }
  },

  getTodaySummary() {
    const targets = this.getTargets()
    const logs = this.getTodayLogs()
    const consumed = logs.reduce((sum, item) => ({
      calories: sum.calories + (item.calories || 0),
      protein: sum.protein + (item.protein || 0),
      fat: sum.fat + (item.fat || 0),
      carbs: sum.carbs + (item.carbs || 0)
    }), { calories: 0, protein: 0, fat: 0, carbs: 0 })

    return {
      targets,
      consumed,
      remaining: {
        calories: Math.max(0, targets.calories - consumed.calories),
        protein: Math.max(0, targets.protein - consumed.protein),
        fat: Math.max(0, targets.fat - consumed.fat),
        carbs: Math.max(0, targets.carbs - consumed.carbs)
      },
      percentage: {
        calories: Math.min(100, (consumed.calories / targets.calories) * 100),
        protein: Math.min(100, (consumed.protein / targets.protein) * 100),
        fat: Math.min(100, (consumed.fat / targets.fat) * 100),
        carbs: Math.min(100, (consumed.carbs / targets.carbs) * 100)
      }
    }
  }
})
