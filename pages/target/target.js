// pages/target/target.js
const app = getApp()

Page({
  data: {
    calories: '',
    protein: '',
    fat: '',
    carbs: '',
    saved: false
  },

  onLoad() {
    const targets = app.getTargets()
    this.setData({
      calories: String(targets.calories),
      protein: String(targets.protein),
      fat: String(targets.fat),
      carbs: String(targets.carbs)
    })
  },

  onCalorieInput(e) { this.setData({ calories: e.detail.value }) },
  onProteinInput(e) { this.setData({ protein: e.detail.value }) },
  onFatInput(e) { this.setData({ fat: e.detail.value }) },
  onCarbsInput(e) { this.setData({ carbs: e.detail.value }) },

  onSave() {
    const { calories, protein, fat, carbs } = this.data
    if (!calories || !protein || !fat || !carbs) {
      wx.showToast({ title: '请填写所有目标值', icon: 'none' })
      return
    }
    if (Number(calories) <= 0) {
      wx.showToast({ title: '热量需大于0', icon: 'none' })
      return
    }
    app.setTargets({
      calories: Number(calories),
      protein: Number(protein),
      fat: Number(fat),
      carbs: Number(carbs)
    })
    this.setData({ saved: true })
    wx.showToast({ title: '已保存', icon: 'success' })
  },

  onPreset(e) {
    const preset = e.currentTarget.dataset.preset
    const presets = {
      lose_fast: { calories: 1400, protein: 140, fat: 45, carbs: 130, name: '快速减脂' },
      lose_normal: { calories: 1700, protein: 150, fat: 55, carbs: 170, name: '温和减脂' },
      maintain: { calories: 2200, protein: 160, fat: 70, carbs: 260, name: '维持体重' }
    }
    const p = presets[preset]
    if (p) {
      this.setData({
        calories: String(p.calories),
        protein: String(p.protein),
        fat: String(p.fat),
        carbs: String(p.carbs)
      })
      wx.showToast({ title: `已选择「${p.name}」方案`, icon: 'none' })
    }
  }
})
