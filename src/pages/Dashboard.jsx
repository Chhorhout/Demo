import {
  BarChart3,
  Car,
  Coffee,
  Heart,
  HelpCircle,
  Home,
  Lightbulb,
  Moon,
  PiggyBank,
  Plane,
  Plus,
  ShoppingCart,
  Target,
  TrendingDown,
  TrendingUp,
  User,
  Wallet
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import { loadBaseIncome, loadTransactions } from '../utils/storage'

// Category icons mapping
const categoryIcons = {
  Food: { icon: Coffee, color: 'bg-orange-500' },
  Shopping: { icon: ShoppingCart, color: 'bg-pink-500' },
  Housing: { icon: Home, color: 'bg-blue-500' },
  Transportation: { icon: Car, color: 'bg-green-500' },
  Travel: { icon: Plane, color: 'bg-purple-500' },
  Health: { icon: Heart, color: 'bg-red-500' },
  Income: { icon: TrendingUp, color: 'bg-green-500' }
}

const categoryColors = {
  Housing: '#3B82F6',
  Food: '#F97316',
  Transportation: '#10B981',
  Shopping: '#EC4899',
  Travel: '#8B5CF6',
  Health: '#EF4444',
  Income: '#10B981'
}

export default function Dashboard() {
  const { toggleTheme } = useTheme()
  const [transactions, setTransactions] = useState([])
  const [baseIncome, setBaseIncome] = useState(0)

  // Load transactions and base income on mount and listen for storage changes
  useEffect(() => {
    const loadData = () => {
      const loaded = loadTransactions()
      setTransactions(loaded)
      const income = loadBaseIncome()
      setBaseIncome(income)
    }
    
    loadData()
    
    // Listen for storage changes (when transactions are updated in other tabs/components)
    const handleStorageChange = (e) => {
      if (e.key === 'financeflow_transactions' || e.key === 'financeflow_base_income') {
        loadData()
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    
    // Also listen for custom events for same-tab updates
    window.addEventListener('transactionsUpdated', loadData)
    window.addEventListener('baseIncomeUpdated', loadData)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('transactionsUpdated', loadData)
      window.removeEventListener('baseIncomeUpdated', loadData)
    }
  }, [])

  // Calculate totals from transactions and base income
  const { totalIncome, totalExpenses, totalBalance, savings } = useMemo(() => {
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
    
    const balance = income - expenses
    const savingsAmount = balance > 0 ? balance : 0
    
    return {
      totalIncome: income,
      totalExpenses: expenses,
      totalBalance: balance,
      savings: savingsAmount
    }
  }, [transactions, baseIncome])

  // Calculate spending by category
  const spendingData = useMemo(() => {
    const categorySpending = {}
    
    transactions.forEach(transaction => {
      if (transaction.amount < 0) { // Only expenses
        const category = transaction.category
        if (!categorySpending[category]) {
          categorySpending[category] = 0
        }
        categorySpending[category] += Math.abs(transaction.amount)
      }
    })
    
    return Object.entries(categorySpending)
      .map(([category, amount]) => ({
        category,
        amount,
        color: categoryColors[category] || '#8B5CF6'
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5) // Top 5 categories
  }, [transactions])

  const totalSpending = spendingData.reduce((sum, item) => sum + item.amount, 0) || 1
  let cumulativePercentage = 0

  // Calculate angles for donut chart
  const donutSegments = spendingData.map((item) => {
    const percentage = (item.amount / totalSpending) * 100
    const startAngle = cumulativePercentage * 3.6 // Convert to degrees
    const endAngle = (cumulativePercentage + percentage) * 3.6
    cumulativePercentage += percentage
    
    const radius = 80
    const innerRadius = 50
    const centerX = 120
    const centerY = 120
    
    const startAngleRad = (startAngle - 90) * (Math.PI / 180)
    const endAngleRad = (endAngle - 90) * (Math.PI / 180)
    
    const x1 = centerX + radius * Math.cos(startAngleRad)
    const y1 = centerY + radius * Math.sin(startAngleRad)
    const x2 = centerX + radius * Math.cos(endAngleRad)
    const y2 = centerY + radius * Math.sin(endAngleRad)
    
    const x3 = centerX + innerRadius * Math.cos(endAngleRad)
    const y3 = centerY + innerRadius * Math.sin(endAngleRad)
    const x4 = centerX + innerRadius * Math.cos(startAngleRad)
    const y4 = centerY + innerRadius * Math.sin(startAngleRad)
    
    const largeArcFlag = percentage > 50 ? 1 : 0
    
    const pathData = [
      `M ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4}`,
      'Z'
    ].join(' ')
    
    return { ...item, pathData, percentage }
  })

  // Calculate spending trend (last 6 months)
  const spendingTrend = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    const now = new Date()
    const trend = []
    
    for (let i = 5; i >= 0; i--) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0)
      
      const monthSpending = transactions
        .filter(t => {
          const tDate = new Date(t.date)
          return tDate >= monthDate && tDate <= monthEnd && t.amount < 0
        })
        .reduce((sum, t) => sum + Math.abs(t.amount), 0)
      
      trend.push({
        month: months[(now.getMonth() - i + 12) % 12],
        amount: monthSpending || 0
      })
    }
    
    return trend
  }, [transactions])

  const maxAmount = Math.max(...spendingTrend.map(d => d.amount), 100) || 100
  const chartHeight = 200
  const chartWidth = 400
  const padding = 40

  // Get recent transactions (last 5)
  const recentTransactions = useMemo(() => {
    return transactions
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)
      .map(t => {
        const categoryInfo = categoryIcons[t.category] || categoryIcons.Food
        const date = new Date(t.date)
        const now = new Date()
        const diffTime = Math.abs(now - date)
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
        
        let timeLabel = ''
        if (diffDays === 0) timeLabel = 'Today'
        else if (diffDays === 1) timeLabel = 'Yesterday'
        else timeLabel = `${diffDays} days ago`
        
        return {
          ...t,
          icon: categoryInfo.icon,
          iconColor: categoryInfo.color,
          time: timeLabel
        }
      })
  }, [transactions])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">FinanceFlow</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-1">Dashboard</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle theme"
          >
            <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
          <button className="p-2 rounded-lg bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <User className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Balance */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Wallet className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Balance</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            ${totalBalance.toFixed(2)}
          </p>
          <p className={`text-sm ${totalBalance >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {totalBalance >= 0 ? '+' : ''}${totalBalance.toFixed(2)}
          </p>
        </div>

        {/* Income */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Income</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            ${totalIncome.toFixed(2)}
          </p>
          <p className="text-sm text-green-600 dark:text-green-400">
            {transactions.filter(t => t.amount > 0).length} transactions
          </p>
        </div>

        {/* Expenses */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
              <TrendingDown className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Expenses</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            ${totalExpenses.toFixed(2)}
          </p>
          <p className="text-sm text-red-600 dark:text-red-400">
            {transactions.filter(t => t.amount < 0).length} transactions
          </p>
        </div>

        {/* Savings */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <PiggyBank className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <h3 className="text-sm text-gray-600 dark:text-gray-400 mb-1">Savings</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            ${savings.toFixed(2)}
          </p>
          <p className={`text-sm ${savings > 0 ? 'text-green-600 dark:text-green-400' : 'text-gray-600 dark:text-gray-400'}`}>
            {savings > 0 ? 'Available' : 'No savings'}
          </p>
        </div>
      </div>

      {/* Middle Row - Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Spending by Category */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Spending by Category</h2>
          <div className="flex items-center justify-center">
            <div className="relative">
              <svg width="240" height="240" viewBox="0 0 240 240">
                {donutSegments.length === 0 ? (
                  <circle
                    cx="120"
                    cy="120"
                    r="80"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="20"
                    className="dark:stroke-gray-700"
                  />
                ) : (
                  donutSegments.map((segment, index) => (
                    <path
                      key={index}
                      d={segment.pathData}
                      fill={segment.color}
                      stroke="white"
                      strokeWidth="2"
                    />
                  ))
                )}
              </svg>
            </div>
          </div>
          {spendingData.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400 py-4">
              No spending data yet
            </p>
          ) : (
            <div className="mt-6 flex flex-wrap gap-4 justify-center">
              {spendingData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{item.category}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Spending Trend */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Spending Trend</h2>
          <div className="relative" style={{ height: chartHeight }}>
            <svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="overflow-visible">
              {/* Y-axis labels */}
              {[0, 650, 1300, 1950, 2600].map((value, index) => {
                const y = chartHeight - padding - (value / maxAmount) * (chartHeight - padding * 2)
                return (
                  <g key={index}>
                    <line
                      x1={padding}
                      y1={y}
                      x2={chartWidth - padding}
                      y2={y}
                      stroke="#E5E7EB"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={padding - 10}
                      y={y + 4}
                      textAnchor="end"
                      className="text-xs fill-gray-500 dark:fill-gray-400"
                    >
                      {value}
                    </text>
                  </g>
                )
              })}
              
              {/* Line chart */}
              <polyline
                points={spendingTrend.map((item, index) => {
                  const x = padding + (index / (spendingTrend.length - 1)) * (chartWidth - padding * 2)
                  const y = chartHeight - padding - (item.amount / maxAmount) * (chartHeight - padding * 2)
                  return `${x},${y}`
                }).join(' ')}
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              
              {/* Data points */}
              {spendingTrend.map((item, index) => {
                const x = padding + (index / (spendingTrend.length - 1)) * (chartWidth - padding * 2)
                const y = chartHeight - padding - (item.amount / maxAmount) * (chartHeight - padding * 2)
                return (
                  <g key={index}>
                    <circle
                      cx={x}
                      cy={y}
                      r="6"
                      fill="#8B5CF6"
                      className="hover:r-8 transition-all cursor-pointer"
                    />
                    {/* Tooltip for May */}
                    {item.month === 'May' && (
                      <g>
                        <rect
                          x={x - 50}
                          y={y - 35}
                          width="100"
                          height="25"
                          rx="4"
                          fill="#1F2937"
                          className="dark:fill-gray-700"
                        />
                        <text
                          x={x}
                          y={y - 18}
                          textAnchor="middle"
                          className="text-xs fill-white"
                        >
                          May amount: {item.amount}
                        </text>
                      </g>
                    )}
                  </g>
                )
              })}
              
              {/* X-axis labels */}
              {spendingTrend.map((item, index) => {
                const x = padding + (index / (spendingTrend.length - 1)) * (chartWidth - padding * 2)
                return (
                  <text
                    key={index}
                    x={x}
                    y={chartHeight - padding + 20}
                    textAnchor="middle"
                    className="text-xs fill-gray-600 dark:fill-gray-400"
                  >
                    {item.month}
                  </text>
                )
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Row - Transactions and Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Recent Transactions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recent Transactions</h2>
            <button className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentTransactions.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400 py-4">
                No transactions yet
              </p>
            ) : (
              recentTransactions.map((transaction) => {
                const IconComponent = transaction.icon
                return (
                  <div
                    key={transaction.id}
                    className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className={`${transaction.iconColor} p-3 rounded-lg`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-white">{transaction.description}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{transaction.category}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${transaction.amount > 0 ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
                        {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{transaction.time}</p>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">AI Insights</h2>
          </div>
          <div className="space-y-4">
            {/* Smart Tip */}
            <div className="p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-100 dark:bg-yellow-900/40 rounded-lg">
                  <Lightbulb className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Smart Tip</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    You're spending 23% more on food this month. Consider meal prepping to save $150/month.
                  </p>
                </div>
              </div>
            </div>

            {/* Goal Update */}
            <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/40 rounded-lg">
                  <Target className="w-5 h-5 text-red-600 dark:text-red-400" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Goal Update</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    You're on track to reach your vacation goal 2 weeks early!
                  </p>
                </div>
              </div>
            </div>

            {/* Pattern Detected */}
            <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/40 rounded-lg">
                  <BarChart3 className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Pattern Detected</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Your spending peaks on weekends. Budget $200 more for those days.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 rounded-full shadow-lg flex items-center justify-center text-white transition-all hover:scale-110 z-50">
        <Plus className="w-6 h-6" />
      </button>

      {/* Help Icon */}
      <button className="fixed bottom-24 right-8 w-10 h-10 bg-gray-800 dark:bg-gray-700 hover:bg-gray-900 dark:hover:bg-gray-600 rounded-full shadow-lg flex items-center justify-center text-white transition-all z-50">
        <HelpCircle className="w-5 h-5" />
      </button>
    </div>
  )
}
