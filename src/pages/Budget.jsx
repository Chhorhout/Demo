import {
  AlertCircle,
  BookOpen,
  Car,
  Coffee,
  DollarSign,
  Dumbbell,
  Edit2,
  Film,
  Gamepad2,
  Gift,
  GraduationCap,
  Heart,
  HelpCircle,
  Home,
  Lightbulb,
  Moon,
  MoreHorizontal,
  Music,
  PieChart,
  Plane,
  Plus,
  ShoppingCart,
  Sun,
  Target,
  Trash2,
  TrendingUp,
  Utensils,
  X
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import { calculateCategorySpending, loadBaseIncome, loadTransactions } from '../utils/storage'

// Icon map for serialization
const iconMap = {
  Coffee,
  Home,
  Car,
  ShoppingCart,
  Plane,
  Heart,
  MoreHorizontal,
  Utensils,
  Gamepad2,
  GraduationCap,
  Dumbbell,
  Music,
  Film,
  BookOpen,
  Gift
}

// Available icons for categories
const availableIcons = [
  { icon: Coffee, iconName: 'Coffee', name: 'Coffee', color: '#F97316', bgColor: 'bg-orange-500' },
  { icon: Home, iconName: 'Home', name: 'Home', color: '#3B82F6', bgColor: 'bg-blue-500' },
  { icon: Car, iconName: 'Car', name: 'Car', color: '#10B981', bgColor: 'bg-green-500' },
  { icon: ShoppingCart, iconName: 'ShoppingCart', name: 'Shopping', color: '#EC4899', bgColor: 'bg-pink-500' },
  { icon: Plane, iconName: 'Plane', name: 'Plane', color: '#8B5CF6', bgColor: 'bg-purple-500' },
  { icon: Heart, iconName: 'Heart', name: 'Heart', color: '#EF4444', bgColor: 'bg-red-500' },
  { icon: MoreHorizontal, iconName: 'MoreHorizontal', name: 'More', color: '#60A5FA', bgColor: 'bg-blue-400' },
  { icon: Utensils, iconName: 'Utensils', name: 'Utensils', color: '#F59E0B', bgColor: 'bg-amber-500' },
  { icon: Gamepad2, iconName: 'Gamepad2', name: 'Gaming', color: '#8B5CF6', bgColor: 'bg-purple-500' },
  { icon: GraduationCap, iconName: 'GraduationCap', name: 'Education', color: '#06B6D4', bgColor: 'bg-cyan-500' },
  { icon: Dumbbell, iconName: 'Dumbbell', name: 'Fitness', color: '#F97316', bgColor: 'bg-orange-500' },
  { icon: Music, iconName: 'Music', name: 'Music', color: '#EC4899', bgColor: 'bg-pink-500' },
  { icon: Film, iconName: 'Film', name: 'Entertainment', color: '#3B82F6', bgColor: 'bg-blue-500' },
  { icon: BookOpen, iconName: 'BookOpen', name: 'Books', color: '#10B981', bgColor: 'bg-green-500' },
  { icon: Gift, iconName: 'Gift', name: 'Gifts', color: '#EF4444', bgColor: 'bg-red-500' }
]

// Default categories
const defaultCategories = [
  {
    id: 1,
    name: 'Food & Dining',
    iconName: 'Coffee',
    iconColor: 'bg-orange-500',
    spent: 450,
    budget: 600,
    color: '#F97316'
  },
  {
    id: 2,
    name: 'Housing',
    iconName: 'Home',
    iconColor: 'bg-blue-500',
    spent: 1200,
    budget: 1200,
    color: '#3B82F6'
  },
  {
    id: 3,
    name: 'Transportation',
    iconName: 'Car',
    iconColor: 'bg-green-500',
    spent: 180,
    budget: 300,
    color: '#10B981'
  },
  {
    id: 4,
    name: 'Shopping',
    iconName: 'ShoppingCart',
    iconColor: 'bg-pink-500',
    spent: 320,
    budget: 400,
    color: '#EC4899'
  },
  {
    id: 5,
    name: 'Travel',
    iconName: 'Plane',
    iconColor: 'bg-purple-500',
    spent: 150,
    budget: 500,
    color: '#8B5CF6'
  },
  {
    id: 6,
    name: 'Healthcare',
    iconName: 'Heart',
    iconColor: 'bg-red-500',
    spent: 80,
    budget: 200,
    color: '#EF4444'
  },
  {
    id: 7,
    name: 'Entertainment',
    iconName: 'MoreHorizontal',
    iconColor: 'bg-blue-400',
    spent: 120,
    budget: 250,
    color: '#60A5FA'
  }
]

// LocalStorage key
const STORAGE_KEY = 'financeflow_budget_categories'

// Load categories from localStorage
const loadCategoriesFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      // Validate and ensure iconName exists
      return parsed.map(cat => ({
        ...cat,
        icon: iconMap[cat.iconName] || Coffee // Fallback to Coffee if icon not found
      }))
    }
  } catch (error) {
    console.error('Error loading categories from localStorage:', error)
  }
  return defaultCategories.map(cat => ({
    ...cat,
    icon: iconMap[cat.iconName]
  }))
}

// Save categories to localStorage
const saveCategoriesToStorage = (categories) => {
  try {
    // Convert to serializable format (remove icon component, keep iconName)
    const serializable = categories.map(({ icon, ...rest }) => rest)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable))
  } catch (error) {
    console.error('Error saving categories to localStorage:', error)
  }
}

export default function Budget() {
  const { theme, toggleTheme } = useTheme()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [deleteCategoryId, setDeleteCategoryId] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [baseIncome, setBaseIncome] = useState(0)
  
  // Load categories from localStorage on mount
  const [categories, setCategories] = useState(() => loadCategoriesFromStorage())

  // Load transactions and base income, update when they change
  useEffect(() => {
    const loadData = () => {
      const loaded = loadTransactions()
      setTransactions(loaded)
      const income = loadBaseIncome()
      setBaseIncome(income)
    }
    
    loadData()
    
    // Listen for transaction and income updates
    const handleUpdate = () => {
      loadData()
    }
    
    window.addEventListener('transactionsUpdated', handleUpdate)
    window.addEventListener('baseIncomeUpdated', handleUpdate)
    window.addEventListener('storage', (e) => {
      if (e.key === 'financeflow_transactions' || e.key === 'financeflow_base_income') {
        loadData()
      }
    })
    
    return () => {
      window.removeEventListener('transactionsUpdated', handleUpdate)
      window.removeEventListener('baseIncomeUpdated', handleUpdate)
    }
  }, [])

  // Save to localStorage whenever categories change
  useEffect(() => {
    saveCategoriesToStorage(categories)
    // Dispatch event to notify Transactions page
    window.dispatchEvent(new CustomEvent('budgetCategoriesUpdated'))
  }, [categories])

  // Update category spent amounts from transactions
  useEffect(() => {
    if (transactions.length >= 0 && categories.length > 0) {
      const updatedCategories = calculateCategorySpending(transactions, categories, iconMap)
      // Only update if spent amounts have changed to avoid infinite loop
      const hasChanged = updatedCategories.some((cat, index) => 
        Math.abs(cat.spent - (categories[index]?.spent || 0)) > 0.01
      )
      if (hasChanged) {
        setCategories(updatedCategories)
      }
    }
  }, [transactions]) // eslint-disable-line react-hooks/exhaustive-deps

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    budget: '',
    selectedIcon: availableIcons[0]
  })

  // Handle edit category
  const handleEditCategory = (category) => {
    const iconOption = availableIcons.find(icon => icon.iconName === category.iconName) || availableIcons[0]
    setFormData({
      name: category.name,
      budget: category.budget.toString(),
      selectedIcon: iconOption
    })
    setEditingCategory(category.id)
    setIsModalOpen(true)
  }

  // Handle save edited category
  const handleSaveEdit = () => {
    if (!formData.name.trim() || !formData.budget || parseFloat(formData.budget) <= 0) {
      alert('Please fill in all fields with valid values')
      return
    }

    const updatedCategories = categories.map(cat => {
      if (cat.id === editingCategory) {
        return {
          ...cat,
          name: formData.name.trim(),
          budget: parseFloat(formData.budget),
          iconName: formData.selectedIcon.iconName,
          icon: formData.selectedIcon.icon,
          iconColor: formData.selectedIcon.bgColor,
          color: formData.selectedIcon.color
        }
      }
      return cat
    })

    setCategories(updatedCategories)
    setFormData({ name: '', budget: '', selectedIcon: availableIcons[0] })
    setEditingCategory(null)
    setIsModalOpen(false)
  }

  // Helper function to get icon component from iconName
  const getIconComponent = (iconName) => {
    return iconMap[iconName] || Coffee
  }

  // Calculate totals from categories
  const { totalBudget, totalSpent, remaining, budgetPercentage } = useMemo(() => {
    const budget = categories.reduce((sum, cat) => sum + cat.budget, 0)
    const spent = categories.reduce((sum, cat) => sum + cat.spent, 0)
    const rem = budget - spent
    const percentage = budget > 0 ? Math.round((spent / budget) * 100) : 0
    return { totalBudget: budget, totalSpent: spent, remaining: rem, budgetPercentage: percentage }
  }, [categories])

  // Calculate additional KPIs
  const kpiMetrics = useMemo(() => {
    const overBudgetCount = categories.filter(cat => cat.spent >= cat.budget).length
    const averageSpending = categories.length > 0 ? totalSpent / categories.length : 0
    const averageBudget = categories.length > 0 ? totalBudget / categories.length : 0
    const savingsRate = totalBudget > 0 ? ((remaining / totalBudget) * 100) : 0
    
    return {
      overBudgetCount,
      averageSpending,
      averageBudget,
      savingsRate: Math.max(0, savingsRate)
    }
  }, [categories, totalSpent, totalBudget, remaining])

  // Donut chart calculation
  const radius = 80
  const innerRadius = 50
  const centerX = 100
  const centerY = 100
  const circumference = 2 * Math.PI * radius
  const percentage = budgetPercentage / 100
  const offset = circumference * (1 - percentage)

  const getPercentageColor = (percentage) => {
    if (percentage >= 100) return 'text-red-500'
    if (percentage >= 80) return 'text-orange-500'
    return 'text-green-500'
  }

  const getBadgeColor = (percentage) => {
    if (percentage >= 100) return 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
    if (percentage >= 80) return 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400'
    return 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
  }

  const getProgressBarColor = (category) => {
    if (category.spent >= category.budget) return 'bg-red-500'
    return category.color // Returns hex color string
  }

  const handleAddCategory = () => {
    if (!formData.name.trim() || !formData.budget || parseFloat(formData.budget) <= 0) {
      alert('Please fill in all fields with valid values')
      return
    }

    const newCategory = {
      id: Date.now(),
      name: formData.name.trim(),
      iconName: formData.selectedIcon.iconName,
      icon: formData.selectedIcon.icon,
      iconColor: formData.selectedIcon.bgColor,
      spent: 0,
      budget: parseFloat(formData.budget),
      color: formData.selectedIcon.color
    }

    setCategories([...categories, newCategory])
    setFormData({ name: '', budget: '', selectedIcon: availableIcons[0] })
    setIsModalOpen(false)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingCategory(null)
    setFormData({ name: '', budget: '', selectedIcon: availableIcons[0] })
  }

  const handleDeleteCategory = (id) => {
    setDeleteCategoryId(id)
  }

  const confirmDeleteCategory = () => {
    if (deleteCategoryId) {
      setCategories(categories.filter(cat => cat.id !== deleteCategoryId))
      setDeleteCategoryId(null)
    }
  }

  const cancelDeleteCategory = () => {
    setDeleteCategoryId(null)
  }

  const getCategoryToDelete = () => {
    return categories.find(cat => cat.id === deleteCategoryId)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">FinanceFlow</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-1">Budget</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
            ) : (
              <Sun className="w-5 h-5 text-yellow-500" />
            )}
          </button>
        </div>
      </div>

      {/* KPI Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Overall Budget Usage KPI */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <PieChart className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <span className={`text-sm font-semibold px-2 py-1 rounded ${
              budgetPercentage >= 100 ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' :
              budgetPercentage >= 80 ? 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400' :
              'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
            }`}>
              {budgetPercentage >= 100 ? 'Over' : budgetPercentage >= 80 ? 'Warning' : 'Good'}
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Budget Usage</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{budgetPercentage}%</p>
          <p className="text-xs text-gray-500 dark:text-gray-500">${totalSpent.toFixed(0)} / ${totalBudget.toFixed(0)}</p>
        </div>

        {/* Total Budget KPI */}
        <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <Target className="w-5 h-5 text-white" />
              </div>
            </div>
            <h3 className="text-sm font-medium text-purple-200 mb-1">Total Budget</h3>
            <p className="text-3xl font-bold text-white">${totalBudget.toFixed(2)}</p>
            <p className="text-xs text-purple-200 mt-1">{categories.length} categories</p>
          </div>
        </div>

        {/* Total Spent KPI */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-white/20 rounded-lg">
                <DollarSign className="w-5 h-5 text-white" />
              </div>
            </div>
            <h3 className="text-sm font-medium text-blue-200 mb-1">Total Spent</h3>
            <p className="text-3xl font-bold text-white">${totalSpent.toFixed(2)}</p>
            <p className="text-xs text-blue-200 mt-1">Avg: ${kpiMetrics.averageSpending.toFixed(2)}</p>
          </div>
        </div>

        {/* Remaining Budget KPI */}
        <div className={`rounded-xl p-6 shadow-sm relative overflow-hidden ${
          remaining >= 0 
            ? 'bg-gradient-to-br from-green-600 to-green-800' 
            : 'bg-gradient-to-br from-red-600 to-red-800'
        }`}>
          <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-white/20 rounded-lg">
                {remaining >= 0 ? (
                  <TrendingUp className="w-5 h-5 text-white" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-white" />
                )}
              </div>
            </div>
            <h3 className={`text-sm font-medium mb-1 ${
              remaining >= 0 ? 'text-green-200' : 'text-red-200'
            }`}>Remaining</h3>
            <p className="text-3xl font-bold text-white">
              ${Math.abs(remaining).toFixed(2)}
            </p>
            <p className={`text-xs mt-1 ${
              remaining >= 0 ? 'text-green-200' : 'text-red-200'
            }`}>
              {remaining >= 0 ? `${kpiMetrics.savingsRate.toFixed(1)}% savings rate` : 'Over budget'}
            </p>
          </div>
        </div>
      </div>

      {/* Additional KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Categories Over Budget KPI */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${
              kpiMetrics.overBudgetCount > 0 
                ? 'bg-red-100 dark:bg-red-900/30' 
                : 'bg-green-100 dark:bg-green-900/30'
            }`}>
              <AlertCircle className={`w-6 h-6 ${
                kpiMetrics.overBudgetCount > 0 
                  ? 'text-red-600 dark:text-red-400' 
                  : 'text-green-600 dark:text-green-400'
              }`} />
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Over Budget</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            {kpiMetrics.overBudgetCount}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500">
            {categories.length > 0 
              ? `${Math.round((kpiMetrics.overBudgetCount / categories.length) * 100)}% of categories`
              : 'No categories'}
          </p>
        </div>

        {/* Average Budget per Category KPI */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Avg Budget</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            ${kpiMetrics.averageBudget.toFixed(2)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500">Per category</p>
        </div>

        {/* Average Spending per Category KPI */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
              <TrendingUp className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Avg Spending</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            ${kpiMetrics.averageSpending.toFixed(2)}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500">Per category</p>
        </div>
      </div>

      {/* Budget by Category Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Budget by Category</h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-medium transition-all shadow-lg"
          >
            <Plus className="w-5 h-5" />
            Add Category
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            // Get icon component from iconName (for localStorage compatibility)
            const IconComponent = category.icon || getIconComponent(category.iconName)
            const percentage = Math.round((category.spent / category.budget) * 100)
            const isOverBudget = category.spent >= category.budget
            const categoryRemaining = category.budget - category.spent

            return (
              <div
                key={category.id}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 relative group hover:shadow-md transition-shadow"
              >
                {/* Header Section */}
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`${category.iconColor} p-3 rounded-lg shrink-0`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                        {category.name}
                      </h3>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        ${category.spent.toFixed(2)} / ${category.budget.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  {/* Percentage Badge - Oval/Pill Shape */}
                  <span className={`px-3 py-1.5 rounded-full text-sm font-bold ${getBadgeColor(percentage)} shrink-0 ml-2`}>
                    {percentage}%
                  </span>
                </div>

                {/* Progress Bar Section */}
                <div className="mb-4">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 relative">
                    {/* Progress Fill */}
                    <div
                      className={`h-3 rounded-full transition-all duration-500 ${
                        isOverBudget ? 'bg-red-500' : ''
                      }`}
                      style={{
                        width: `${Math.min(percentage, 100)}%`,
                        backgroundColor: isOverBudget ? undefined : category.color
                      }}
                    />
                  </div>
                </div>

                {/* Remaining or Over Budget Text */}
                <div className="flex items-center justify-between mb-3">
                  {isOverBudget ? (
                    <p className="text-sm font-medium text-red-500 dark:text-red-400">
                      Over budget by ${Math.abs(categoryRemaining).toFixed(2)}
                    </p>
                  ) : (
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-0.5 bg-yellow-500 dark:bg-yellow-400 border-t border-b border-dashed"></div>
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        ${categoryRemaining.toFixed(2)} remaining
                      </p>
                    </div>
                  )}
                </div>

                {/* Action Buttons at Bottom */}
                <div className="flex gap-2 pt-3 border-t border-gray-200 dark:border-gray-700 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleEditCategory(category)}
                    className="flex-1 relative px-4 py-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 group/edit flex items-center justify-center gap-2"
                    aria-label="Edit category"
                  >
                    <Edit2 className="w-4 h-4 transition-transform group-hover/edit:rotate-12" />
                    <span className="text-sm font-medium">Edit</span>
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(category.id)}
                    className="px-4 py-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-all flex items-center justify-center gap-2 text-red-500 dark:text-red-400"
                    aria-label="Delete category"
                  >
                    <X className="w-4 h-4" />
                    <span className="text-sm font-medium">Delete</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Budget Tips Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-6 h-6 text-yellow-500" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Budget Tips</h2>
        </div>
        <div className="space-y-3">
          <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50">
            <p className="font-medium text-gray-900 dark:text-white mb-1">
              Housing budget is fully utilized
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Consider reviewing your housing expenses for next month
            </p>
          </div>
          <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50">
            <p className="font-medium text-gray-900 dark:text-white mb-1">
              You're doing great with Transportation!
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              You've only spent 60% of your transportation budget
            </p>
          </div>
        </div>
      </div>

      {/* Help Icon */}
      <button className="fixed bottom-8 right-8 w-10 h-10 bg-gray-800 dark:bg-gray-700 hover:bg-gray-900 dark:hover:bg-gray-600 rounded-full shadow-lg flex items-center justify-center text-white transition-all z-50">
        <HelpCircle className="w-5 h-5" />
      </button>

      {/* Delete Confirmation Modal */}
      {deleteCategoryId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-full mb-4">
                <Trash2 className="w-12 h-12 text-red-600 dark:text-red-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Delete Category?
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Are you sure you want to delete <span className="font-semibold text-gray-900 dark:text-white">{getCategoryToDelete()?.name}</span>? This action cannot be undone.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={cancelDeleteCategory}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteCategory}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Category Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {editingCategory ? 'Edit Category' : 'Add New Category'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Category Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter category name"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Budget Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Budget Amount ($)
                </label>
                <input
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Icon Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Icon
                </label>
                <div className="grid grid-cols-5 gap-3">
                  {availableIcons.map((iconOption, index) => {
                    const IconComponent = iconOption.icon
                    const isSelected = formData.selectedIcon.iconName === iconOption.iconName
                    return (
                      <button
                        key={index}
                        onClick={() => setFormData({ ...formData, selectedIcon: iconOption })}
                        className={`p-3 rounded-lg transition-all ${
                          isSelected
                            ? 'ring-2 ring-purple-500 ring-offset-2 dark:ring-offset-gray-800'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      >
                        <div className={`${iconOption.bgColor} p-2 rounded-lg`}>
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleCloseModal}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={editingCategory ? handleSaveEdit : handleAddCategory}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-medium transition-all shadow-lg"
                >
                  {editingCategory ? 'Save Changes' : 'Add Category'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
