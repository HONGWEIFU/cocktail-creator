import React, { useState } from 'react'
import { Star, Wine, Settings, Heart, Zap, Coffee, Music, ShoppingCart, ChevronRight, Clock } from 'lucide-react'

/**
 * MuseMix - 完整整合版
 * - Vite + React + Tailwind + lucide-react
 * - 年龄验证 → 首页 → AI 调酒师 → 推荐结果 → 配方详情
 * - 已整合更完整的库存与 12 款精选鸡尾酒（可继续扩展）
 * - 支持缺料清单、风味条、无酒精切换
 */

// ---- 扩展库存（来自你的示例，做了可运行化简化：忽略数量字段） ----
const MOCK_INVENTORY = {
  spirits: [
    { id: 'bourbon', name: '波本威士忌', nameEn: 'Bourbon Whiskey', available: true },
    { id: 'vodka', name: '伏特加', nameEn: 'Vodka', available: true },
    { id: 'gin', name: '金酒', nameEn: 'Gin', available: true },
    { id: 'rum', name: '白朗姆', nameEn: 'White Rum', available: true },
    { id: 'dark-rum', name: '深色朗姆', nameEn: 'Dark Rum', available: false },
    { id: 'tequila', name: '龙舌兰', nameEn: 'Tequila', available: true },
    { id: 'whiskey', name: '威士忌', nameEn: 'Whiskey', available: true },
    { id: 'cognac', name: '干邑', nameEn: 'Cognac', available: false }
  ],
  mixers: [
    { id: 'lemon', name: '柠檬汁', nameEn: 'Lemon Juice', available: true },
    { id: 'lime', name: '青柠汁', nameEn: 'Lime Juice', available: true },
    { id: 'simple', name: '简单糖浆', nameEn: 'Simple Syrup', available: false },
    { id: 'honey', name: '蜂蜜', nameEn: 'Honey', available: true },
    { id: 'orange', name: '橙汁', nameEn: 'Orange Juice', available: true },
    { id: 'cranberry', name: '蔓越莓汁', nameEn: 'Cranberry Juice', available: true },
    { id: 'ginger-beer', name: '姜汁啤酒', nameEn: 'Ginger Beer', available: true },
    { id: 'soda', name: '苏打水', nameEn: 'Soda Water', available: true },
    { id: 'tonic', name: '汤力水', nameEn: 'Tonic Water', available: true },
    { id: 'grenadine', name: '石榴糖浆', nameEn: 'Grenadine', available: true }
  ]
}

// ---- 12 款精选鸡尾酒（整合自你的列表，字段与渲染保持一致） ----
const COCKTAIL_RECIPES = [
  {
    id: 'whiskey-sour',
    name: '威士忌酸',
    nameEn: 'Whiskey Sour',
    story: '雨后初晴的平衡心境，酸甜交融如人生百味',
    moodTags: ['contemplative', 'balanced', 'classic'],
    fortuneMatch: ['smooth-sailing', 'new-opportunities'],
    color: '#D97706',
    ingredients: [
      { id: 'bourbon', name: '波本威士忌', nameEn: 'Bourbon Whiskey', amount: { ml: 60, oz: 2 }, required: true, alternatives: [{ id: 'whiskey', name: '其他威士忌', nameEn: 'Other Whiskey' }] },
      { id: 'lemon', name: '新鲜柠檬汁', nameEn: 'Fresh Lemon Juice', amount: { ml: 30, oz: 1 }, required: true, alternatives: [] },
      { id: 'simple', name: '简单糖浆', nameEn: 'Simple Syrup', amount: { ml: 15, oz: 0.5 }, required: true, alternatives: [{ id: 'honey', name: '蜂蜜稀释液', nameEn: 'Honey Syrup' }] }
    ],
    instructions: [
      '在摇壶中加入所有液体配料',
      '加满冰块，用力摇晃15秒',
      '双重过滤到岩石杯',
      '用柠檬片和樱桃装饰'
    ],
    flavorProfile: { sour: 4, sweet: 3, bitter: 1, strong: 3, refreshing: 4 },
    estimatedABV: '18-22%',
    musicSuggestion: 'Jazz Standards，如《Autumn Leaves》'
  },
  {
    id: 'moscow-mule',
    name: '莫斯科骡子',
    nameEn: 'Moscow Mule',
    story: '清爽如风，带着微辣的活力与冒险精神',
    moodTags: ['energetic', 'refreshing', 'adventurous'],
    fortuneMatch: ['energy-boost', 'social-success'],
    color: '#EAB308',
    ingredients: [
      { id: 'vodka', name: '伏特加', nameEn: 'Vodka', amount: { ml: 50, oz: 1.5 }, required: true, alternatives: [] },
      { id: 'lime', name: '新鲜青柠汁', nameEn: 'Fresh Lime Juice', amount: { ml: 15, oz: 0.5 }, required: true, alternatives: [{ id: 'lemon', name: '柠檬汁', nameEn: 'Lemon Juice' }] },
      { id: 'ginger-beer', name: '姜汁啤酒', nameEn: 'Ginger Beer', amount: { ml: 120, oz: 4 }, required: true, alternatives: [] }
    ],
    instructions: [
      '在铜杯中加入伏特加和青柠汁',
      '加入碎冰',
      '倒入姜汁啤酒',
      '用青柠片装饰'
    ],
    flavorProfile: { sour: 3, sweet: 2, bitter: 1, strong: 2, refreshing: 5 },
    estimatedABV: '12-15%',
    musicSuggestion: 'Upbeat Pop，如《Good 4 U》'
  },
  {
    id: 'gin-tonic',
    name: '金汤力',
    nameEn: 'Gin & Tonic',
    story: '英伦风情的优雅，柑橘与奎宁的完美邂逅',
    moodTags: ['sophisticated', 'refreshing', 'classic'],
    fortuneMatch: ['smooth-sailing', 'refined-taste'],
    color: '#10B981',
    ingredients: [
      { id: 'gin', name: '金酒', nameEn: 'Gin', amount: { ml: 50, oz: 1.5 }, required: true, alternatives: [] },
      { id: 'tonic', name: '汤力水', nameEn: 'Tonic Water', amount: { ml: 150, oz: 5 }, required: true, alternatives: [] }
    ],
    instructions: [
      '在高球杯中加入冰块',
      '倒入金酒',
      '加入汤力水',
      '用青柠片装饰并轻轻搅拌'
    ],
    flavorProfile: { sour: 2, sweet: 1, bitter: 3, strong: 3, refreshing: 5 },
    estimatedABV: '12-15%',
    musicSuggestion: 'Indie Folk，如《The Night We Met》'
  },
  {
    id: 'margarita',
    name: '玛格丽特',
    nameEn: 'Margarita',
    story: '墨西哥的热情阳光，龙舌兰与青柠的火热拥抱',
    moodTags: ['passionate', 'party', 'vibrant'],
    fortuneMatch: ['passion-ignite', 'celebration'],
    color: '#F59E0B',
    ingredients: [
      { id: 'tequila', name: '龙舌兰', nameEn: 'Tequila', amount: { ml: 50, oz: 1.5 }, required: true, alternatives: [] },
      { id: 'lime', name: '新鲜青柠汁', nameEn: 'Fresh Lime Juice', amount: { ml: 25, oz: 0.75 }, required: true, alternatives: [] },
      { id: 'simple', name: '简单糖浆', nameEn: 'Simple Syrup', amount: { ml: 15, oz: 0.5 }, required: true, alternatives: [{ id: 'honey', name: '蜂蜜糖浆', nameEn: 'Honey Syrup' }] }
    ],
    instructions: [
      '用盐边装饰酒杯',
      '摇壶中加入所有配料和冰块',
      '用力摇晃15秒',
      '过滤到玛格丽特杯中'
    ],
    flavorProfile: { sour: 4, sweet: 3, bitter: 1, strong: 4, refreshing: 4 },
    estimatedABV: '20-25%',
    musicSuggestion: 'Latin Pop，如《Despacito》'
  },
  {
    id: 'old-fashioned',
    name: '古典鸡尾酒',
    nameEn: 'Old Fashioned',
    story: '时光沉淀的经典，威士忌的纯粹与优雅',
    moodTags: ['sophisticated', 'contemplative', 'timeless'],
    fortuneMatch: ['wisdom-gained', 'tradition-honored'],
    color: '#92400E',
    ingredients: [
      { id: 'bourbon', name: '波本威士忌', nameEn: 'Bourbon Whiskey', amount: { ml: 60, oz: 2 }, required: true, alternatives: [{ id: 'whiskey', name: '黑麦威士忌', nameEn: 'Rye Whiskey' }] },
      { id: 'simple', name: '简单糖浆', nameEn: 'Simple Syrup', amount: { ml: 10, oz: 0.25 }, required: true, alternatives: [{ id: 'honey', name: '蜂蜜', nameEn: 'Honey' }] }
    ],
    instructions: [
      '在古典杯中加入糖浆',
      '加入安格式苦酒2滴',
      '加入威士忌，轻轻搅拌',
      '加入大冰球，橙皮扭转装饰'
    ],
    flavorProfile: { sour: 1, sweet: 2, bitter: 2, strong: 5, refreshing: 2 },
    estimatedABV: '30-35%',
    musicSuggestion: 'Classic Blues，如《The Thrill Is Gone》'
  },
  {
    id: 'mojito',
    name: '莫吉托',
    nameEn: 'Mojito',
    story: '古巴的清凉海风，薄荷与朗姆的热带浪漫',
    moodTags: ['refreshing', 'tropical', 'relaxed'],
    fortuneMatch: ['vacation-vibes', 'refreshing-start'],
    color: '#059669',
    ingredients: [
      { id: 'rum', name: '白朗姆酒', nameEn: 'White Rum', amount: { ml: 50, oz: 1.5 }, required: true, alternatives: [] },
      { id: 'lime', name: '新鲜青柠汁', nameEn: 'Fresh Lime Juice', amount: { ml: 25, oz: 0.75 }, required: true, alternatives: [] },
      { id: 'simple', name: '简单糖浆', nameEn: 'Simple Syrup', amount: { ml: 15, oz: 0.5 }, required: true, alternatives: [{ id: 'honey', name: '蜂蜜糖浆', nameEn: 'Honey Syrup' }] },
      { id: 'soda', name: '苏打水', nameEn: 'Soda Water', amount: { ml: 100, oz: 3 }, required: true, alternatives: [] }
    ],
    instructions: [
      '在高球杯中放入薄荷叶',
      '加入青柠汁和糖浆，轻柔捣压薄荷',
      '加入朗姆酒和碎冰',
      '顶部加苏打水，薄荷枝装饰'
    ],
    flavorProfile: { sour: 3, sweet: 3, bitter: 1, strong: 3, refreshing: 5 },
    estimatedABV: '15-18%',
    musicSuggestion: 'Bossa Nova，如《Girl From Ipanema》'
  },
  {
    id: 'cosmopolitan',
    name: '四海为家',
    nameEn: 'Cosmopolitan',
    story: '都市女性的时尚宣言，粉红色的浪漫与自信',
    moodTags: ['fashionable', 'confident', 'urban'],
    fortuneMatch: ['confidence-boost', 'social-success'],
    color: '#EC4899',
    ingredients: [
      { id: 'vodka', name: '伏特加', nameEn: 'Vodka', amount: { ml: 45, oz: 1.5 }, required: true, alternatives: [] },
      { id: 'cranberry', name: '蔓越莓汁', nameEn: 'Cranberry Juice', amount: { ml: 30, oz: 1 }, required: true, alternatives: [] },
      { id: 'lime', name: '新鲜青柠汁', nameEn: 'Fresh Lime Juice', amount: { ml: 15, oz: 0.5 }, required: true, alternatives: [] }
    ],
    instructions: [
      '在摇壶中加入所有配料',
      '加满冰块，用力摇晃',
      '双重过滤到马天尼杯',
      '用青柠片装饰杯边'
    ],
    flavorProfile: { sour: 3, sweet: 3, bitter: 1, strong: 3, refreshing: 4 },
    estimatedABV: '18-22%',
    musicSuggestion: 'Modern Pop，如《Levitating》'
  },
  {
    id: 'manhattan',
    name: '曼哈顿',
    nameEn: 'Manhattan',
    story: '纽约的夜晚传奇，威士忌与苦艾酒的都市交响',
    moodTags: ['sophisticated', 'urban', 'classic'],
    fortuneMatch: ['business-success', 'refined-taste'],
    color: '#7C2D12',
    ingredients: [
      { id: 'whiskey', name: '黑麦威士忌', nameEn: 'Rye Whiskey', amount: { ml: 60, oz: 2 }, required: true, alternatives: [{ id: 'bourbon', name: '波本威士忌', nameEn: 'Bourbon' }] }
    ],
    instructions: [
      '在调酒杯中加入威士忌',
      '加入甜苦艾酒和安格式苦酒',
      '加冰块搅拌30秒',
      '过滤到马天尼杯，樱桃装饰'
    ],
    flavorProfile: { sour: 1, sweet: 2, bitter: 3, strong: 5, refreshing: 2 },
    estimatedABV: '28-32%',
    musicSuggestion: 'Smooth Jazz，如《Fly Me To The Moon》'
  },
  {
    id: 'daiquiri',
    name: '代基里',
    nameEn: 'Daiquiri',
    story: '海明威的最爱，朗姆与青柠的纯净诗意',
    moodTags: ['literary', 'pure', 'tropical'],
    fortuneMatch: ['creative-flow', 'inspiration-strike'],
    color: '#FBBF24',
    ingredients: [
      { id: 'rum', name: '白朗姆酒', nameEn: 'White Rum', amount: { ml: 60, oz: 2 }, required: true, alternatives: [] },
      { id: 'lime', name: '新鲜青柠汁', nameEn: 'Fresh Lime Juice', amount: { ml: 25, oz: 0.75 }, required: true, alternatives: [] },
      { id: 'simple', name: '简单糖浆', nameEn: 'Simple Syrup', amount: { ml: 15, oz: 0.5 }, required: true, alternatives: [{ id: 'honey', name: '蜂蜜糖浆', nameEn: 'Honey Syrup' }] }
    ],
    instructions: [
      '摇壶中加入所有配料',
      '加满冰块，用力摇晃15秒',
      '双重过滤到轿跑杯',
      '青柠皮装饰'
    ],
    flavorProfile: { sour: 4, sweet: 2, bitter: 1, strong: 3, refreshing: 4 },
    estimatedABV: '20-25%',
    musicSuggestion: 'Cuban Jazz，如《Besame Mucho》'
  },
  {
    id: 'negroni',
    name: '内格罗尼',
    nameEn: 'Negroni',
    story: '意式苦甜人生，金酒与苦艾酒的哲学对话',
    moodTags: ['sophisticated', 'contemplative', 'italian'],
    fortuneMatch: ['wisdom-gained', 'balance-found'],
    color: '#DC2626',
    ingredients: [
      { id: 'gin', name: '金酒', nameEn: 'Gin', amount: { ml: 30, oz: 1 }, required: true, alternatives: [] }
    ],
    instructions: [
      '古典杯中加入大冰块',
      '倒入金酒、金巴利和甜苦艾酒',
      '轻轻搅拌均匀',
      '用橙皮装饰'
    ],
    flavorProfile: { sour: 1, sweet: 2, bitter: 5, strong: 4, refreshing: 3 },
    estimatedABV: '24-28%',
    musicSuggestion: 'Italian Classical，如《Nessun Dorma》'
  },
  {
    id: 'pina-colada',
    name: '椰林飘香',
    nameEn: 'Piña Colada',
    story: '加勒比海的热带梦境，椰子与菠萝的甜蜜邂逅',
    moodTags: ['tropical', 'vacation', 'sweet'],
    fortuneMatch: ['vacation-vibes', 'sweet-life'],
    color: '#F59E0B',
    ingredients: [
      { id: 'rum', name: '白朗姆酒', nameEn: 'White Rum', amount: { ml: 50, oz: 1.5 }, required: true, alternatives: [] },
      { id: 'orange', name: '菠萝汁', nameEn: 'Pineapple Juice', amount: { ml: 90, oz: 3 }, required: true, alternatives: [{ id: 'orange', name: '橙汁', nameEn: 'Orange Juice' }] }
    ],
    instructions: [
      '所有配料加入搅拌机',
      '加入1杯碎冰，搅拌30秒',
      '倒入飓风杯',
      '菠萝片和樱桃装饰'
    ],
    flavorProfile: { sour: 2, sweet: 5, bitter: 0, strong: 2, refreshing: 4 },
    estimatedABV: '12-15%',
    musicSuggestion: 'Reggae，如《Three Little Birds》'
  },
  {
    id: 'espresso-martini',
    name: '浓缩咖啡马天尼',
    nameEn: 'Espresso Martini',
    story: '都市夜生活的完美伴侣，咖啡与伏特加的激情碰撞',
    moodTags: ['energetic', 'modern', 'sophisticated'],
    fortuneMatch: ['energy-boost', 'night-out'],
    color: '#78350F',
    ingredients: [
      { id: 'vodka', name: '伏特加', nameEn: 'Vodka', amount: { ml: 50, oz: 1.5 }, required: true, alternatives: [] },
      { id: 'simple', name: '简单糖浆', nameEn: 'Simple Syrup', amount: { ml: 10, oz: 0.25 }, required: true, alternatives: [{ id: 'honey', name: '蜂蜜糖浆', nameEn: 'Honey Syrup' }] }
    ],
    instructions: [
      '制作一份浓缩咖啡，冷却',
      '摇壶中加入伏特加、咖啡利口酒、咖啡',
      '加入糖浆和冰块，用力摇晃',
      '双重过滤到马天尼杯，咖啡豆装饰'
    ],
    flavorProfile: { sour: 1, sweet: 3, bitter: 4, strong: 4, refreshing: 2 },
    estimatedABV: '20-25%',
    musicSuggestion: 'Electronic House，如《One More Time》'
  }
]

const MOODS = [
  { id: 'relaxed', name: '放松', emoji: '😌', energy: 2 },
  { id: 'excited', name: '兴奋', emoji: '🎉', energy: 5 },
  { id: 'contemplative', name: '沉思', emoji: '🤔', energy: 3 },
  { id: 'social', name: '社交', emoji: '🍻', energy: 4 },
  { id: 'energetic', name: '活力', emoji: '⚡', energy: 5 },
  { id: 'sophisticated', name: '优雅', emoji: '🎩', energy: 3 },
  { id: 'adventurous', name: '冒险', emoji: '🌟', energy: 4 },
  { id: 'fashionable', name: '时尚', emoji: '💄', energy: 3 },
]

const FORTUNES = [
  { id: 'smooth-sailing', name: '一帆风顺', emoji: '⛵' },
  { id: 'new-opportunities', name: '新机会降临', emoji: '🚪' },
  { id: 'energy-boost', name: '活力充沛', emoji: '⚡' },
  { id: 'social-success', name: '社交成功', emoji: '🤝' },
  { id: 'refined-taste', name: '品味提升', emoji: '🍷' },
  { id: 'vacation-vibes', name: '度假气息', emoji: '🏝️' },
  { id: 'celebration', name: '值得庆祝', emoji: '🎉' },
  { id: 'wisdom-gained', name: '收获智慧', emoji: '🧠' }
]

function percent(n, d) { if (!d) return 0; return Math.round((n / d) * 100) }
function inventoryHas(id) {
  return !!((MOCK_INVENTORY.spirits||[]).find(s=>s.id===id && s.available) || (MOCK_INVENTORY.mixers||[]).find(m=>m.id===id && m.available))
}
function computeShoppingList(recipe) {
  const missing = []
  ;(recipe.ingredients||[]).forEach(ing=>{
    const main = inventoryHas(ing.id)
    const altOk = (ing.alternatives||[]).some(a=>inventoryHas(a.id))
    if (!main && !altOk) missing.push({ id: ing.id, name: ing.name, nameEn: ing.nameEn })
  })
  return missing
}
function scoreRecipe({ recipe, mood, fortune, energyLevel }) {
  let score = 0
  if (mood && (recipe.moodTags||[]).includes(mood.id)) score += 40
  if (fortune && (recipe.fortuneMatch||[]).includes(fortune.id)) score += 25
  const ideal = mood?.energy ?? 3
  const diff = Math.abs(energyLevel - ideal)
  score += Math.max(0, 15 - diff * 3)
  let available = 0, total = 0, invScore = 0
  ;(recipe.ingredients||[]).forEach(ing=>{
    total++
    const main = inventoryHas(ing.id)
    const alt = (ing.alternatives||[]).some(a=>inventoryHas(a.id))
    if (main) { available++; invScore += 20 }
    else if (alt) { available++; invScore += 12 }
  })
  score += invScore
  score += Math.random() * 10
  return { score, available, total, matchPercentage: percent(available, total) }
}

export default function App() {
  const [currentView, setCurrentView] = useState('home')
  const [userAge, setUserAge] = useState(null) // null | 'adult' | 'minor'
  const [showMocktail, setShowMocktail] = useState(false)

  const [selectedMood, setSelectedMood] = useState(null)
  const [selectedFortune, setSelectedFortune] = useState(null)
  const [energyLevel, setEnergyLevel] = useState(3)

  const [recommendations, setRecommendations] = useState([])
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleAgeVerification = (isAdult) => {
    setUserAge(isAdult ? 'adult' : 'minor')
    if (!isAdult) setShowMocktail(true)
  }

  const handleGenerate = async () => {
    setIsGenerating(true)
    await new Promise(r=>setTimeout(r, 700))
    const scored = COCKTAIL_RECIPES.map(r=>{
      const s = scoreRecipe({ recipe: r, mood: selectedMood, fortune: selectedFortune, energyLevel })
      return { ...r, ...s }
    }).sort((a,b)=>b.score-a.score).slice(0,4)
    setRecommendations(scored)
    setCurrentView('results')
    setIsGenerating(false)
  }

  const HomeView = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
      {userAge === null && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center">
              <Wine className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2 text-gray-900">年龄验证</h2>
            <p className="text-gray-600 mb-6 text-sm">Age Verification</p>
            <p className="mb-8 text-gray-700">您是否已满18周岁？<br/>Are you 18 years or older?</p>
            <div className="flex gap-3">
              <button onClick={() => handleAgeVerification(true)} className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-2xl font-semibold">是 | Yes</button>
              <button onClick={() => handleAgeVerification(false)} className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 text-white py-4 rounded-2xl font-semibold">否 | No</button>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">🍸 调酒指导</h1>
          <p className="text-gray-600">为你调制完美心情</p>
        </div>
        <button className="w-10 h-10 bg-gray-100 rounded-2xl flex items-center justify-center">
          <Settings className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="space-y-4">
        <button onClick={() => setCurrentView('bartender')} className="w-full bg-gradient-to-br from-pink-500 to-rose-600 rounded-3xl p-6 text-white shadow">
          <div className="flex items-center gap-3">
            <Heart className="w-6 h-6" />
            <div className="text-left">
              <div className="font-bold text-lg">今日心情匹配</div>
              <div className="text-pink-100 text-sm">Daily Mood Match</div>
            </div>
          </div>
          <div className="mt-4 text-left"><div className="bg-white/20 rounded-2xl p-4 inline-block">开始心情调酒 ✨</div></div>
        </button>

        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => setCurrentView('bartender')} className="bg-white rounded-3xl p-6 shadow border border-gray-100">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-3 mx-auto"><Zap className="w-6 h-6 text-white" /></div>
            <div className="font-bold text-gray-900 text-center">AI智能推荐</div>
          </button>
          <button onClick={() => { setShowMocktail(true); setCurrentView('bartender') }} className="bg-white rounded-3xl p-6 shadow border border-gray-100">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-3 mx-auto"><Coffee className="w-6 h-6 text-white" /></div>
            <div className="font-bold text-gray-900 text-center">无酒精模式</div>
          </button>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div><div className="font-bold text-lg">最近制作</div><div className="text-gray-600 text-sm">Recent Cocktails</div></div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl">
              <div className="w-10 h-10 bg-amber-400 rounded-2xl" />
              <div className="flex-1">
                <div className="font-semibold">威士忌酸</div>
                <div className="text-gray-600 text-sm flex items-center gap-2"><Clock className="w-3 h-3" /> 2小时前 • 评分 4.8⭐</div>
              </div>
              <button className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center"><Heart className="w-4 h-4 text-pink-600 fill-current" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const BartenderView = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 p-6">
      <div className="flex items-center mb-4">
        <button onClick={() => setCurrentView('home')} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center mr-2">
          <ChevronRight className="w-4 h-4 rotate-180 text-gray-700" />
        </button>
        <h2 className="text-xl font-bold">AI 调酒师</h2>
      </div>

      <div className="bg-white rounded-3xl shadow p-5 border border-gray-100 mb-6">
        <div className="flex items-center gap-2 mb-4"><Heart className="w-5 h-5 text-rose-500" /><div className="font-bold">选择你的心情</div></div>
        <div className="grid grid-cols-2 gap-3">
          {MOODS.map(m => (
            <button key={m.id} onClick={()=>setSelectedMood(m)} className={`p-4 rounded-2xl border-2 transition ${selectedMood?.id===m.id?'border-purple-500 bg-purple-50':'border-gray-200 hover:border-gray-300'}`}>
              <div className="text-2xl mb-1">{m.emoji}</div>
              <div className="font-semibold">{m.name}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow p-5 border border-gray-100 mb-6">
        <div className="flex items-center justify-between mb-2"><div className="font-bold">🎯 能量水平</div><div className="text-sm text-gray-600">{energyLevel}/5</div></div>
        <input type="range" min="1" max="5" value={energyLevel} onChange={e=>setEnergyLevel(parseInt(e.target.value))} className="w-full" />
      </div>

      <div className="bg-white rounded-3xl shadow p-5 border border-gray-100 mb-6">
        <div className="flex items-center gap-2 mb-4"><Star className="w-5 h-5 text-amber-500" /><div className="font-bold">今日运势（可选）</div></div>
        <div className="grid grid-cols-2 gap-3">
          {FORTUNES.map(f => (
            <button key={f.id} onClick={()=>setSelectedFortune(f)} className={`p-4 rounded-2xl border-2 transition ${selectedFortune?.id===f.id?'border-amber-500 bg-amber-50':'border-gray-200 hover:border-gray-300'}`}>
              <div className="text-2xl mb-1">{f.emoji}</div>
              <div className="font-semibold">{f.name}</div>
            </button>
          ))}
        </div>
      </div>

      <button onClick={handleGenerate} disabled={!selectedMood || isGenerating}
        className={`w-full py-4 rounded-2xl font-semibold shadow ${!selectedMood||isGenerating?'bg-gray-300 text-gray-600':'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600'}`}>
        {isGenerating ? '生成中…' : '生成推荐 🍸'}
      </button>
    </div>
  )

  const ResultsView = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
      <div className="flex items-center mb-4">
        <button onClick={() => setCurrentView('bartender')} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center mr-2">
          <ChevronRight className="w-4 h-4 rotate-180 text-gray-700" />
        </button>
        <h2 className="text-xl font-bold">AI 推荐结果</h2>
      </div>
      {isGenerating ? (
        <div className="p-6 bg-white rounded-3xl shadow text-center">生成中…</div>
      ) : (
        <div className="space-y-4">
          {recommendations.map(r => (
            <button key={r.id} onClick={()=>{setSelectedRecipe(r); setCurrentView('detail')}} className="w-full text-left bg-white rounded-3xl shadow p-5 border border-gray-100 hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg font-bold">{r.name}</div>
                  <div className="text-sm text-gray-600">{r.nameEn}</div>
                </div>
                <div className="text-right text-sm text-gray-700">库存命中 {r.matchPercentage}%</div>
              </div>
              <p className="text-gray-700 mt-2">{r.story}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  )

  const RecipeDetailView = () => {
    const recipe = selectedRecipe
    if (!recipe) return null
    const shoppingList = computeShoppingList(recipe)
    return (
      <div className="min-h-screen bg-gradient-to-br from-white to-slate-50 p-6">
        <div className="flex items-center mb-4">
          <button onClick={() => setCurrentView('results')} className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center mr-2">
            <ChevronRight className="w-4 h-4 rotate-180 text-gray-700" />
          </button>
          <h2 className="text-xl font-bold">配方详情</h2>
        </div>

        <div className="bg-white rounded-3xl shadow p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold">{recipe.name}</h3>
              <p className="text-gray-600">{recipe.nameEn}</p>
            </div>
            <button onClick={()=>setShowMocktail(v=>!v)} className="w-10 h-10 rounded-2xl bg-gray-100 flex items-center justify-center" title="切换无酒精">
              <Coffee className="w-5 h-5" />
            </button>
          </div>

          <p className="mt-3 text-gray-800">{recipe.story}</p>

          <div className="mt-4 space-y-2">
            {Object.entries(recipe.flavorProfile||{}).map(([k,v]) => (
              <div key={k} className="flex items-center gap-3">
                <div className="w-16 text-sm text-gray-700">{k==='sour'?'酸':k==='sweet'?'甜':k==='bitter'?'苦':k==='strong'?'烈':'清爽'}</div>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500" style={{ width: `${(v/5)*100}%` }} />
                </div>
                <div className="w-8 text-sm text-gray-600">{v}/5</div>
              </div>
            ))}
          </div>

          <h4 className="mt-6 font-bold">配料（ml / oz）</h4>
          <ul className="mt-2 space-y-1">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="text-gray-800">
                <strong>{ing.name}</strong>
                <span className="text-gray-600 ml-2">{ing.amount.ml} ml / {ing.amount.oz} oz</span>
              </li>
            ))}
          </ul>

          <h4 className="mt-6 font-bold">步骤</h4>
          <ol className="mt-2 list-decimal list-inside space-y-1 text-gray-800">
            {(recipe.instructions||[]).map((ins, i) => (<li key={i}>{ins}</li>))}
          </ol>

          {shoppingList.length > 0 && (
            <div className="mt-6 bg-rose-50 border border-rose-200 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2"><ShoppingCart className="w-5 h-5 text-rose-600" /><div className="font-bold text-rose-800">缺料清单</div></div>
              <ul className="space-y-1">
                {shoppingList.map(x => (<li key={x.id} className="text-rose-800">{x.name} <span className="text-rose-600 text-sm">({x.nameEn})</span></li>))}
              </ul>
            </div>
          )}

          {recipe.musicSuggestion && (
            <div className="mt-6 bg-purple-50 border border-purple-200 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2"><Music className="w-5 h-5 text-purple-600" /><div className="font-bold text-purple-800">氛围音乐</div></div>
              <p className="text-purple-800">{recipe.musicSuggestion}</p>
            </div>
          )}

          <p className="mt-6 text-xs text-gray-500">责任提示：请理性饮酒，勿酒驾；未成年人/孕期/服药人群请选择无酒精选项。</p>
        </div>
      </div>
    )
  }

  let view = null
  if (currentView === 'home') view = <HomeView />
  else if (currentView === 'bartender') view = <BartenderView />
  else if (currentView === 'results') view = <ResultsView />
  else if (currentView === 'detail') view = <RecipeDetailView />

  return (
    <div className="max-w-sm mx-auto bg-black rounded-3xl overflow-hidden shadow-2xl" style={{height:'844px'}}>
      <div className="bg-white h-full overflow-auto">{view}</div>
    </div>
  )
}
