// pages/index/index.js
const app = getApp()

Page({
  data: {
    summary: null,
    greeting: '',
    hasTargets: false
  },

  onReady() {
    // Canvas 2D 需要在 onReady 中初始化
    this.initCanvas()
  },

  onShow() {
    this.loadData()
  },

  initCanvas() {
    const query = wx.createSelectorQuery()
    query.select('#calorieCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        if (res[0] && res[0].node) {
          this.canvasNode = res[0].node
          this.canvasWidth = res[0].width
          this.canvasHeight = res[0].height
          this.drawRing(0)
        }
      })
  },

  loadData() {
    const targets = app.getTargets()
    const hasTargets = targets.calories > 0
    const summary = app.getTodaySummary()
    const hour = new Date().getHours()
    let greeting = ''
    if (hour < 6) greeting = '🌙 夜深了'
    else if (hour < 9) greeting = '🌅 早上好'
    else if (hour < 12) greeting = '☀️ 上午好'
    else if (hour < 14) greeting = '🍱 中午好'
    else if (hour < 18) greeting = '🌤 下午好'
    else if (hour < 22) greeting = '🌆 晚上好'
    else greeting = '🌙 夜深了'

    this.setData({ summary, greeting, hasTargets })

    // 绘制热量环
    if (this.canvasNode && summary) {
      this.drawRing(summary.percentage.calories)
    }
  },

  drawRing(percentage) {
    const canvas = this.canvasNode
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = wx.getSystemInfoSync().pixelRatio
    const w = this.canvasWidth
    const h = this.canvasHeight

    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.scale(dpr, dpr)

    const centerX = w / 2
    const centerY = h / 2
    const radius = Math.max(1, Math.min(w, h) / 2 - 20)
    const lineWidth = 16

    // 背景环
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
    ctx.strokeStyle = '#f0f0f0'
    ctx.lineWidth = lineWidth
    ctx.lineCap = 'round'
    ctx.stroke()

    // 进度环
    if (percentage > 0) {
      const startAngle = -Math.PI / 2
      const endAngle = startAngle + (Math.PI * 2 * Math.min(percentage, 100) / 100)
      
      const gradient = ctx.createLinearGradient(0, 0, w, h)
      gradient.addColorStop(0, '#1DB882')
      gradient.addColorStop(1, '#17a373')
      
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius, startAngle, endAngle)
      ctx.strokeStyle = gradient
      ctx.lineWidth = lineWidth
      ctx.lineCap = 'round'
      ctx.stroke()
    }
  },

  onSetTarget() {
    wx.navigateTo({ url: '/pages/target/target' })
  },

  onAddFood() {
    wx.switchTab({ url: '/pages/log/log' })
  },

  onCalorieDetail() {
    wx.switchTab({ url: '/pages/history/history' })
  }
})
