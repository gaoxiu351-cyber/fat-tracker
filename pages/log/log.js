// pages/log/log.js
const app = getApp()
const foods = require('../../data/foods.js')

// 按分类整理食物
const categories = [...new Set(foods.map(f => f.category))]

Page({
  data: {
    categories: ['全部', ...categories],
    currentCategory: '全部',
    searchKeyword: '',
    filteredFoods: foods,
    selectedFood: null,
    quantity: '100',
    showDetail: false,
    quickQuantities: [50, 100, 150, 200, 250, 300]
  },

  onLoad() {
    this.setData({ filteredFoods: foods })
  },

  onShow() {
    // 清除选中状态
  },

  onCategoryTap(e) {
    const category = e.currentTarget.dataset.category
    const keyword = this.data.searchKeyword
    let filtered = category === '全部' ? foods : foods.filter(f => f.category === category)
    if (keyword) {
      filtered = filtered.filter(f => f.name.includes(keyword))
    }
    this.setData({ currentCategory: category, filteredFoods: filtered })
  },

  onSearchInput(e) {
    const keyword = e.detail.value
    const category = this.data.currentCategory
    let filtered = category === '全部' ? foods : foods.filter(f => f.category === category)
    if (keyword) {
      filtered = filtered.filter(f => f.name.includes(keyword))
    }
    this.setData({ searchKeyword: keyword, filteredFoods: filtered })
  },

  onFoodTap(e) {
    const index = e.currentTarget.dataset.index
    const food = this.data.filteredFoods[index]
    this.setData({ selectedFood: food, quantity: '100', showDetail: true })
  },

  onQuantityInput(e) {
    this.setData({ quantity: e.detail.value })
  },

  onQuickQty(e) {
    const qty = e.currentTarget.dataset.qty
    this.setData({ quantity: String(qty) })
  },

  onCloseDetail() {
    this.setData({ showDetail: false, selectedFood: null })
  },

  onConfirmAdd() {
    const { selectedFood, quantity } = this.data
    if (!selectedFood) return
    const qty = Number(quantity)
    if (!qty || qty <= 0) {
      wx.showToast({ title: '请输入有效克数', icon: 'none' })
      return
    }
    const ratio = qty / 100
    app.addFoodLog({
      name: selectedFood.name,
      icon: selectedFood.icon,
      quantity: qty,
      calories: Math.round(selectedFood.calories * ratio * 10) / 10,
      protein: Math.round(selectedFood.protein * ratio * 10) / 10,
      fat: Math.round(selectedFood.fat * ratio * 10) / 10,
      carbs: Math.round(selectedFood.carbs * ratio * 10) / 10
    })
    wx.showToast({ title: `已记录 ${selectedFood.name} ${qty}g`, icon: 'success' })
    this.setData({ showDetail: false, selectedFood: null })
  }
})
