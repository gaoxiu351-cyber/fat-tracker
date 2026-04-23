// data/foods.js - 常见食物营养数据库（每100g）
const foods = [
  // ===== 主食 =====
  { name: '白米饭', category: '主食', calories: 116, protein: 2.6, fat: 0.3, carbs: 25.9, icon: '🍚' },
  { name: '馒头', category: '主食', calories: 221, protein: 7.0, fat: 1.1, carbs: 45.7, icon: '🍞' },
  { name: '面条(煮)', category: '主食', calories: 110, protein: 3.5, fat: 0.1, carbs: 24.3, icon: '🍜' },
  { name: '全麦面包', category: '主食', calories: 246, protein: 8.5, fat: 3.5, carbs: 46.1, icon: '🍞' },
  { name: '燕麦片', category: '主食', calories: 367, protein: 15.0, fat: 6.7, carbs: 61.6, icon: '🥣' },
  { name: '红薯', category: '主食', calories: 86, protein: 1.6, fat: 0.2, carbs: 20.1, icon: '🍠' },
  { name: '玉米', category: '主食', calories: 112, protein: 4.0, fat: 1.2, carbs: 22.8, icon: '🌽' },
  { name: '紫薯', category: '主食', calories: 82, protein: 1.3, fat: 0.1, carbs: 18.8, icon: '🍠' },
  { name: '糯米', category: '主食', calories: 348, protein: 7.3, fat: 1.0, carbs: 78.3, icon: '🍚' },
  { name: '杂粮饭', category: '主食', calories: 124, protein: 3.2, fat: 0.8, carbs: 26.1, icon: '🍚' },

  // ===== 肉类 =====
  { name: '鸡胸肉', category: '肉类', calories: 133, protein: 31.4, fat: 1.2, carbs: 0, icon: '🍗' },
  { name: '鸡腿肉', category: '肉类', calories: 181, protein: 26.4, fat: 8.0, carbs: 0, icon: '🍗' },
  { name: '瘦牛肉', category: '肉类', calories: 125, protein: 19.9, fat: 4.2, carbs: 2.0, icon: '🥩' },
  { name: '牛腩', category: '肉类', calories: 332, protein: 17.1, fat: 28.8, carbs: 0, icon: '🥩' },
  { name: '猪瘦肉', category: '肉类', calories: 143, protein: 20.3, fat: 6.2, carbs: 1.5, icon: '🥩' },
  { name: '猪排骨', category: '肉类', calories: 264, protein: 16.7, fat: 21.0, carbs: 1.0, icon: '🍖' },
  { name: '虾仁', category: '肉类', calories: 93, protein: 18.6, fat: 0.8, carbs: 2.8, icon: '🦐' },
  { name: '三文鱼', category: '肉类', calories: 139, protein: 17.2, fat: 7.8, carbs: 0, icon: '🐟' },
  { name: '鲈鱼', category: '肉类', calories: 105, protein: 18.6, fat: 3.4, carbs: 0, icon: '🐟' },
  { name: '鸭肉', category: '肉类', calories: 240, protein: 15.5, fat: 19.7, carbs: 0.1, icon: '🦆' },

  // ===== 蛋奶豆制品 =====
  { name: '鸡蛋(煮)', category: '蛋奶', calories: 144, protein: 13.3, fat: 8.8, carbs: 2.8, icon: '🥚' },
  { name: '鸡蛋清', category: '蛋奶', calories: 48, protein: 11.6, fat: 0.1, carbs: 0.7, icon: '🥚' },
  { name: '牛奶', category: '蛋奶', calories: 54, protein: 3.0, fat: 3.2, carbs: 3.4, icon: '🥛' },
  { name: '酸奶(原味)', category: '蛋奶', calories: 72, protein: 3.1, fat: 2.7, carbs: 9.3, icon: '🥛' },
  { name: '豆腐', category: '蛋奶', calories: 81, protein: 8.1, fat: 3.7, carbs: 4.2, icon: '🧈' },
  { name: '豆浆', category: '蛋奶', calories: 31, protein: 3.0, fat: 1.6, carbs: 1.2, icon: '🥛' },

  // ===== 蔬菜 =====
  { name: '西兰花', category: '蔬菜', calories: 34, protein: 4.1, fat: 0.6, carbs: 4.3, icon: '🥦' },
  { name: '菠菜', category: '蔬菜', calories: 24, protein: 2.6, fat: 0.3, carbs: 3.6, icon: '🥬' },
  { name: '番茄', category: '蔬菜', calories: 15, protein: 0.9, fat: 0.2, carbs: 3.3, icon: '🍅' },
  { name: '黄瓜', category: '蔬菜', calories: 15, protein: 0.8, fat: 0.2, carbs: 2.9, icon: '🥒' },
  { name: '生菜', category: '蔬菜', calories: 13, protein: 1.3, fat: 0.3, carbs: 2.1, icon: '🥬' },
  { name: '胡萝卜', category: '蔬菜', calories: 37, protein: 1.0, fat: 0.2, carbs: 8.1, icon: '🥕' },
  { name: '白菜', category: '蔬菜', calories: 17, protein: 1.5, fat: 0.1, carbs: 3.2, icon: '🥬' },
  { name: '芹菜', category: '蔬菜', calories: 14, protein: 0.8, fat: 0.1, carbs: 3.9, icon: '🥬' },
  { name: '茄子', category: '蔬菜', calories: 21, protein: 1.1, fat: 0.2, carbs: 4.6, icon: '🍆' },
  { name: '青椒', category: '蔬菜', calories: 22, protein: 1.0, fat: 0.2, carbs: 5.4, icon: '🫑' },

  // ===== 水果 =====
  { name: '苹果', category: '水果', calories: 53, protein: 0.2, fat: 0.2, carbs: 13.5, icon: '🍎' },
  { name: '香蕉', category: '水果', calories: 93, protein: 1.4, fat: 0.2, carbs: 22.3, icon: '🍌' },
  { name: '橙子', category: '水果', calories: 48, protein: 0.8, fat: 0.2, carbs: 11.1, icon: '🍊' },
  { name: '葡萄', category: '水果', calories: 44, protein: 0.5, fat: 0.2, carbs: 10.3, icon: '🍇' },
  { name: '西瓜', category: '水果', calories: 25, protein: 0.5, fat: 0.1, carbs: 5.8, icon: '🍉' },
  { name: '猕猴桃', category: '水果', calories: 56, protein: 0.8, fat: 0.6, carbs: 11.9, icon: '🥝' },
  { name: '草莓', category: '水果', calories: 30, protein: 1.0, fat: 0.2, carbs: 7.1, icon: '🍓' },
  { name: '蓝莓', category: '水果', calories: 57, protein: 0.7, fat: 0.3, carbs: 14.5, icon: '🫐' },

  // ===== 坚果零食 =====
  { name: '杏仁', category: '坚果', calories: 578, protein: 22.0, fat: 45.4, carbs: 19.7, icon: '🥜' },
  { name: '核桃', category: '坚果', calories: 627, protein: 14.9, fat: 58.8, carbs: 19.1, icon: '🥜' },
  { name: '花生', category: '坚果', calories: 563, protein: 24.8, fat: 44.3, carbs: 21.7, icon: '🥜' },
  { name: '腰果', category: '坚果', calories: 559, protein: 17.3, fat: 36.7, carbs: 41.6, icon: '🥜' },

  // ===== 饮品调料 =====
  { name: '可乐', category: '饮品', calories: 43, protein: 0, fat: 0, carbs: 10.6, icon: '🥤' },
  { name: '拿铁咖啡', category: '饮品', calories: 40, protein: 2.5, fat: 1.5, carbs: 4.5, icon: '☕' },
  { name: '美式咖啡', category: '饮品', calories: 2, protein: 0.1, fat: 0, carbs: 0, icon: '☕' },
  { name: '绿茶', category: '饮品', calories: 1, protein: 0.2, fat: 0, carbs: 0, icon: '🍵' },
  { name: '橄榄油', category: '调料', calories: 899, protein: 0, fat: 99.9, carbs: 0, icon: '🫒' },
  { name: '蜂蜜', category: '调料', calories: 321, protein: 0.4, fat: 0, carbs: 82.4, icon: '🍯' },
]

module.exports = foods
