import {
  BookOpen,
  Car,
  Check,
  Coffee,
  Download,
  Dumbbell,
  Edit2,
  FileText,
  Film,
  Filter,
  Gamepad2,
  Gift,
  GraduationCap,
  Heart,
  HelpCircle,
  Home,
  Moon,
  MoreHorizontal,
  Music,
  Plane,
  Plus,
  Search,
  ShoppingCart,
  Sun,
  Trash2,
  TrendingUp,
  Utensils,
  X,
  XCircle
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import { loadBudgetCategories } from '../utils/storage'

// Icon map for categories - will be populated from budget categories
const defaultCategoryIcons = {
  Food: { icon: Coffee, color: 'bg-orange-500' },
  Shopping: { icon: ShoppingCart, color: 'bg-pink-500' },
  Housing: { icon: Home, color: 'bg-blue-500' },
  Transportation: { icon: Car, color: 'bg-green-500' },
  Travel: { icon: Plane, color: 'bg-purple-500' },
  Health: { icon: Heart, color: 'bg-red-500' },
  Income: { icon: TrendingUp, color: 'bg-green-500' }
}

// Icon component map for mapping icon names to components
const iconComponentMap = {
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
  Gift,
  TrendingUp
}

// Default transactions
const defaultTransactions = [
  {
    id: 1,
    description: 'Grocery Shopping',
    category: 'Food',
    amount: -85.50,
    date: new Date().toISOString(),
    time: '2:30 PM'
  },
  {
    id: 2,
    description: 'Coffee Shop',
    category: 'Food',
    amount: -5.50,
    date: new Date().toISOString(),
    time: '9:15 AM'
  },
  {
    id: 3,
    description: 'Salary Deposit',
    category: 'Income',
    amount: 3500.00,
    date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    time: '12:00 PM'
  },
  {
    id: 4,
    description: 'Netflix Subscription',
    category: 'Shopping',
    amount: -15.00,
    date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
    time: '10:00 AM'
  },
  {
    id: 5,
    description: 'Electric Bill',
    category: 'Housing',
    amount: -120.00,
    date: new Date(Date.now() - 2 * 86400000).toISOString(), // 2 days ago
    time: '3:00 PM'
  },
  {
    id: 6,
    description: 'Uber Ride',
    category: 'Transportation',
    amount: -25.00,
    date: new Date(Date.now() - 2 * 86400000).toISOString(), // 2 days ago
    time: '6:45 PM'
  },
  {
    id: 7,
    description: 'Restaurant Dinner',
    category: 'Food',
    amount: -65.00,
    date: new Date(Date.now() - 3 * 86400000).toISOString(), // 3 days ago
    time: '7:30 PM'
  },
  {
    id: 8,
    description: 'Gas Station',
    category: 'Transportation',
    amount: -45.00,
    date: new Date(Date.now() - 3 * 86400000).toISOString(), // 3 days ago
    time: '8:00 AM'
  },
  {
    id: 9,
    description: 'Freelance Payment',
    category: 'Income',
    amount: 500.00,
    date: new Date(Date.now() - 4 * 86400000).toISOString(), // 4 days ago
    time: '2:00 PM'
  },
  {
    id: 10,
    description: 'Online Shopping',
    category: 'Shopping',
    amount: -120.00,
    date: new Date(Date.now() - 4 * 86400000).toISOString(), // 4 days ago
    time: '11:00 AM'
  }
]

// LocalStorage keys
const STORAGE_KEY = 'financeflow_transactions'
const BASE_INCOME_KEY = 'financeflow_base_income'

// Load base income from localStorage
const loadBaseIncome = () => {
  try {
    const stored = localStorage.getItem(BASE_INCOME_KEY)
    if (stored) {
      return parseFloat(stored) || 0
    }
  } catch (error) {
    console.error('Error loading base income from localStorage:', error)
  }
  return 0
}

// Save base income to localStorage
const saveBaseIncome = (amount) => {
  try {
    localStorage.setItem(BASE_INCOME_KEY, amount.toString())
    // Dispatch event to notify other components
    window.dispatchEvent(new CustomEvent('baseIncomeUpdated'))
  } catch (error) {
    console.error('Error saving base income to localStorage:', error)
  }
}

// Load transactions from localStorage
const loadTransactionsFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      // Convert date strings back to Date objects
      return parsed.map(t => ({
        ...t,
        date: new Date(t.date)
      }))
    }
  } catch (error) {
    console.error('Error loading transactions from localStorage:', error)
  }
  return defaultTransactions.map(t => ({
    ...t,
    date: new Date(t.date)
  }))
}

// Save transactions to localStorage
const saveTransactionsToStorage = (transactions) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  } catch (error) {
    console.error('Error saving transactions to localStorage:', error)
  }
}

// Format date for display
const formatDate = (date) => {
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  
  const transactionDate = new Date(date)
  const isToday = transactionDate.toDateString() === today.toDateString()
  const isYesterday = transactionDate.toDateString() === yesterday.toDateString()
  
  if (isToday) return 'Today'
  if (isYesterday) return 'Yesterday'
  
  return transactionDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

// Group transactions by date
const groupTransactionsByDate = (transactions) => {
  const grouped = {}
  transactions.forEach(transaction => {
    const dateKey = formatDate(transaction.date)
    if (!grouped[dateKey]) {
      grouped[dateKey] = []
    }
    grouped[dateKey].push(transaction)
  })
  
  // Sort transactions within each group by time (newest first)
  Object.keys(grouped).forEach(key => {
    grouped[key].sort((a, b) => {
      const dateA = new Date(a.date)
      const dateB = new Date(b.date)
      return dateB - dateA
    })
  })
  
  return grouped
}

export default function Transactions() {
  const { theme, toggleTheme } = useTheme()
  const [transactions, setTransactions] = useState(() => loadTransactionsFromStorage())
  const [baseIncome, setBaseIncome] = useState(() => loadBaseIncome())
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [deleteTransactionId, setDeleteTransactionId] = useState(null)
  const [isEditingIncome, setIsEditingIncome] = useState(false)
  const [incomeInput, setIncomeInput] = useState('')
  
  // Load budget categories and create category list
  const [budgetCategories, setBudgetCategories] = useState([])
  const [categoryIcons, setCategoryIcons] = useState(defaultCategoryIcons)
  const [categories, setCategories] = useState(['All', 'Food', 'Shopping', 'Housing', 'Transportation', 'Travel', 'Health', 'Income'])
  
  // Load budget categories on mount and when they change
  useEffect(() => {
    const loadCategories = () => {
      const loaded = loadBudgetCategories()
      if (loaded && loaded.length > 0) {
        setBudgetCategories(loaded)
        
        // Build category icons map from budget categories
        const iconsMap = { ...defaultCategoryIcons }
        loaded.forEach(cat => {
          const IconComponent = iconComponentMap[cat.iconName] || Coffee
          iconsMap[cat.name] = {
            icon: IconComponent,
            color: cat.iconColor || 'bg-gray-500'
          }
        })
        setCategoryIcons(iconsMap)
        
        // Build categories list: 'All' + Income + budget category names
        const categoryList = ['All', 'Income', ...loaded.map(cat => cat.name)]
        setCategories(categoryList)
      }
    }
    
    loadCategories()
    
    // Listen for category updates
    const handleCategoryUpdate = () => {
      loadCategories()
    }
    
    window.addEventListener('storage', (e) => {
      if (e.key === 'financeflow_budget_categories') {
        loadCategories()
      }
    })
    
    // Custom event for category updates (can be dispatched from Budget page)
    window.addEventListener('budgetCategoriesUpdated', handleCategoryUpdate)
    
    return () => {
      window.removeEventListener('budgetCategoriesUpdated', handleCategoryUpdate)
    }
  }, [])
  
  // Helper function to convert 12-hour format to 24-hour format (HH:MM)
  const convertTo24Hour = (time12h) => {
    if (!time12h) return ''
    const [time, period] = time12h.split(' ')
    if (!time || !period) return ''
    let [hours, minutes] = time.split(':')
    if (period === 'PM' && parseInt(hours) !== 12) {
      hours = (parseInt(hours) + 12).toString()
    } else if (period === 'AM' && parseInt(hours) === 12) {
      hours = '00'
    }
    return `${hours.padStart(2, '0')}:${minutes || '00'}`
  }

  // Helper function to convert 24-hour format to 12-hour format
  const convertTo12Hour = (time24h) => {
    if (!time24h) return ''
    const [hours, minutes] = time24h.split(':')
    const hour24 = parseInt(hours)
    const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24
    const period = hour24 >= 12 ? 'PM' : 'AM'
    return `${hour12}:${minutes || '00'} ${period}`
  }

  // Get current time in 24-hour format for default
  const getCurrentTime24 = () => {
    const now = new Date()
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
  }

  const [formData, setFormData] = useState({
    description: '',
    category: categories.length > 1 ? categories[1] : 'Food',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    time: getCurrentTime24()
  })
  
  // Update form category when categories change
  useEffect(() => {
    if (categories.length > 1 && !categories.includes(formData.category)) {
      setFormData(prev => ({
        ...prev,
        category: categories[1] // Set to first non-'All' category
      }))
    }
  }, [categories])

  // Save to localStorage whenever transactions change
  useEffect(() => {
    saveTransactionsToStorage(transactions)
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('transactionsUpdated'))
  }, [transactions])

  // Listen for base income updates from other tabs
  useEffect(() => {
    const handleBaseIncomeUpdate = () => {
      const income = loadBaseIncome()
      setBaseIncome(income)
    }
    
    window.addEventListener('baseIncomeUpdated', handleBaseIncomeUpdate)
    window.addEventListener('storage', (e) => {
      if (e.key === BASE_INCOME_KEY) {
        handleBaseIncomeUpdate()
      }
    })
    
    return () => {
      window.removeEventListener('baseIncomeUpdated', handleBaseIncomeUpdate)
    }
  }, [])

  // Filter and search transactions
  const filteredTransactions = useMemo(() => {
    let filtered = transactions

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(t => t.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(t =>
        t.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    return filtered.sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [transactions, selectedCategory, searchQuery])

  // Calculate summary totals
  const { totalIncome, totalExpenses, netCashFlow } = useMemo(() => {
    const transactionIncome = transactions
      .filter(t => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0)
    
    // Total income = base income + transaction income
    const income = baseIncome + transactionIncome
    
    const expenses = Math.abs(
      transactions
        .filter(t => t.amount < 0)
        .reduce((sum, t) => sum + t.amount, 0)
    )
    
    return {
      totalIncome: income,
      totalExpenses: expenses,
      netCashFlow: income - expenses
    }
  }, [transactions, baseIncome])

  // Group filtered transactions by date
  const groupedTransactions = useMemo(() => {
    return groupTransactionsByDate(filteredTransactions)
  }, [filteredTransactions])

  const handleAddTransaction = () => {
    if (!formData.description.trim() || !formData.amount) {
      alert('Please fill in all required fields')
      return
    }

    const amount = parseFloat(formData.amount)
    if (isNaN(amount) || amount === 0) {
      alert('Please enter a valid amount')
      return
    }

    // Combine date and time (formData.time is in 24-hour format HH:MM)
    const [hours, minutes] = formData.time.split(':')
    const transactionDate = new Date(formData.date)
    transactionDate.setHours(parseInt(hours), parseInt(minutes))

    // Convert to 12-hour format for storage
    const time12Hour = convertTo12Hour(formData.time)

    const newTransaction = {
      id: editingTransaction ? editingTransaction.id : Date.now(),
      description: formData.description.trim(),
      category: formData.category,
      amount: formData.category === 'Income' ? Math.abs(amount) : -Math.abs(amount),
      date: transactionDate.toISOString(),
      time: time12Hour
    }

    if (editingTransaction) {
      setTransactions(transactions.map(t => t.id === editingTransaction.id ? newTransaction : t))
    } else {
      setTransactions([newTransaction, ...transactions])
    }

    // Reset form - use first available category
    const defaultCategory = categories.length > 1 ? categories[1] : 'Food'
    setFormData({
      description: '',
      category: defaultCategory,
      amount: '',
      date: new Date().toISOString().split('T')[0],
      time: getCurrentTime24()
    })
    setEditingTransaction(null)
    setIsModalOpen(false)
  }

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction)
    const date = new Date(transaction.date)
    // Convert stored 12-hour format to 24-hour format for the time input
    const time24Hour = convertTo24Hour(transaction.time)
    setFormData({
      description: transaction.description,
      category: transaction.category,
      amount: Math.abs(transaction.amount).toString(),
      date: date.toISOString().split('T')[0],
      time: time24Hour || getCurrentTime24()
    })
    setIsModalOpen(true)
  }

  const handleDeleteTransaction = (id) => {
    setDeleteTransactionId(id)
  }

  const confirmDeleteTransaction = () => {
    if (deleteTransactionId) {
      setTransactions(transactions.filter(t => t.id !== deleteTransactionId))
      setDeleteTransactionId(null)
    }
  }

  const cancelDeleteTransaction = () => {
    setDeleteTransactionId(null)
  }

  const getTransactionToDelete = () => {
    return transactions.find(t => t.id === deleteTransactionId)
  }

  const handleExport = () => {
    const csv = [
      ['Description', 'Category', 'Amount', 'Date', 'Time'],
      ...transactions.map(t => [
        t.description,
        t.category,
        t.amount.toFixed(2),
        new Date(t.date).toLocaleDateString(),
        t.time
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const openAddModal = () => {
    setEditingTransaction(null)
    const defaultCategory = categories.length > 1 ? categories[1] : 'Food'
    setFormData({
      description: '',
      category: defaultCategory,
      amount: '',
      date: new Date().toISOString().split('T')[0],
      time: getCurrentTime24()
    })
    setIsModalOpen(true)
  }

  const handleEditIncome = () => {
    setIncomeInput(totalIncome.toFixed(2))
    setIsEditingIncome(true)
  }

  const handleSaveIncome = () => {
    const newIncome = parseFloat(incomeInput)
    if (!isNaN(newIncome) && newIncome >= 0) {
      // Calculate transaction income to determine base income
      const transactionIncome = transactions
        .filter(t => t.amount > 0)
        .reduce((sum, t) => sum + t.amount, 0)
      
      const newBaseIncome = newIncome - transactionIncome
      setBaseIncome(newBaseIncome)
      saveBaseIncome(newBaseIncome)
      setIsEditingIncome(false)
    } else {
      alert('Please enter a valid income amount')
    }
  }

  const handleCancelEditIncome = () => {
    setIsEditingIncome(false)
    setIncomeInput('')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">FinanceFlow</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-1">Transactions</p>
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

      {/* Search and Actions */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-purple-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-xl p-6 shadow-sm relative">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-sm font-medium text-green-100">Total Income</h3>
            {!isEditingIncome && (
              <button
                onClick={handleEditIncome}
                className="p-1.5 hover:bg-green-700 rounded-lg transition-colors"
                aria-label="Edit income"
                title="Edit income"
              >
                <Edit2 className="w-4 h-4 text-white" />
              </button>
            )}
          </div>
          {isEditingIncome ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white">+$</span>
                <input
                  type="number"
                  value={incomeInput}
                  onChange={(e) => setIncomeInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveIncome()
                    if (e.key === 'Escape') handleCancelEditIncome()
                  }}
                  className="flex-1 text-3xl font-bold text-white bg-transparent border-b-2 border-green-300 focus:outline-none focus:border-green-100"
                  autoFocus
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleSaveIncome}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-700 hover:bg-green-600 rounded-lg transition-colors text-white font-medium"
                  aria-label="Save income"
                >
                  <Check className="w-4 h-4" />
                  Save
                </button>
                <button
                  onClick={handleCancelEditIncome}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-700/50 hover:bg-green-700 rounded-lg transition-colors text-white font-medium"
                  aria-label="Cancel edit"
                >
                  <XCircle className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="text-3xl font-bold text-white mb-2">+${totalIncome.toFixed(2)}</p>
              <p className="text-xs text-green-200">
                {baseIncome > 0 ? `Base: $${baseIncome.toFixed(2)}` : 'Click edit to set base income'}
              </p>
            </>
          )}
        </div>
        <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-medium text-red-100 mb-2">Total Expenses</h3>
          <p className="text-3xl font-bold text-white">-${totalExpenses.toFixed(2)}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-600 to-purple-800 rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-medium text-blue-100 mb-2">Net Cash Flow</h3>
          <p className={`text-3xl font-bold ${netCashFlow >= 0 ? 'text-green-300' : 'text-red-300'}`}>
            {netCashFlow >= 0 ? '+' : ''}${netCashFlow.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-6">
        {Object.keys(groupedTransactions).length === 0 ? (
          <div className="text-center py-12">
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full">
                <FileText className="w-12 h-12 text-gray-400 dark:text-gray-500" />
              </div>
              <div>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  No transactions found
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Start tracking your finances by adding your first transaction
                </p>
                <button
                  onClick={openAddModal}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-medium transition-all shadow-lg"
                >
                  <Plus className="w-4 h-4" />
                  Add Transaction
                </button>
              </div>
            </div>
          </div>
        ) : (
          Object.entries(groupedTransactions).map(([dateKey, dateTransactions]) => (
            <div key={dateKey}>
              <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
                {dateKey}
              </h2>
              <div className="space-y-3">
                {dateTransactions.map((transaction) => {
                  const categoryInfo = categoryIcons[transaction.category] || defaultCategoryIcons[transaction.category] || defaultCategoryIcons.Food || { icon: Coffee, color: 'bg-gray-500' }
                  const IconComponent = categoryInfo?.icon || Coffee
                  const isIncome = transaction.amount > 0
                  const displayDate = new Date(transaction.date)
                  const dateStr = formatDate(transaction.date)
                  const fullDate = dateStr === 'Today' || dateStr === 'Yesterday' 
                    ? `${dateStr}, ${transaction.time}`
                    : `${dateStr}, ${transaction.time}`

                  return (
                    <div
                      key={transaction.id}
                      className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow group"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`${categoryInfo?.color || 'bg-gray-500'} p-3 rounded-lg`}>
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                            {transaction.description}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {transaction.category}
                          </p>
                        </div>
                        <div className="text-right">
                          <p
                            className={`font-bold ${
                              isIncome
                                ? 'text-green-600 dark:text-green-400'
                                : 'text-red-600 dark:text-red-400'
                            }`}
                          >
                            {isIncome ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {fullDate}
                          </p>
                        </div>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleEditTransaction(transaction)}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                            aria-label="Edit transaction"
                          >
                            <svg className="w-4 h-4 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDeleteTransaction(transaction.id)}
                            className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg"
                            aria-label="Delete transaction"
                          >
                            <X className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating Action Buttons */}
      <button
        onClick={openAddModal}
        className="fixed bottom-8 right-8 w-14 h-14 bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 rounded-full shadow-lg flex items-center justify-center text-white transition-all hover:scale-110 z-50"
      >
        <Plus className="w-6 h-6" />
      </button>

      <button className="fixed bottom-24 right-8 w-10 h-10 bg-gray-800 dark:bg-gray-700 hover:bg-gray-900 dark:hover:bg-gray-600 rounded-full shadow-lg flex items-center justify-center text-white transition-all z-50">
        <HelpCircle className="w-5 h-5" />
      </button>

      {/* Delete Confirmation Modal */}
      {deleteTransactionId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-full mb-4">
                <Trash2 className="w-12 h-12 text-red-600 dark:text-red-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Delete Transaction?
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Are you sure you want to delete <span className="font-semibold text-gray-900 dark:text-white">{getTransactionToDelete()?.description}</span>? This action cannot be undone.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={cancelDeleteTransaction}
                className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteTransaction}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Transaction Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {editingTransaction ? 'Edit Transaction' : 'Add New Transaction'}
              </h2>
              <button
                onClick={() => {
                  setIsModalOpen(false)
                  setEditingTransaction(null)
                }}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter transaction description"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  {categories.filter(c => c !== 'All').map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Amount ($)
                </label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Time
                </label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setIsModalOpen(false)
                    setEditingTransaction(null)
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddTransaction}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-medium transition-all shadow-lg"
                >
                  {editingTransaction ? 'Update' : 'Add'} Transaction
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
