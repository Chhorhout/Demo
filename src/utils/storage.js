// Shared localStorage utilities for FinanceFlow

export const STORAGE_KEYS = {
  TRANSACTIONS: 'financeflow_transactions',
  BUDGET_CATEGORIES: 'financeflow_budget_categories',
  BASE_INCOME: 'financeflow_base_income'
}

// Load base income from localStorage
export const loadBaseIncome = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.BASE_INCOME)
    if (stored) {
      return parseFloat(stored) || 0
    }
  } catch (error) {
    console.error('Error loading base income from localStorage:', error)
  }
  return 0
}

// Save base income to localStorage
export const saveBaseIncome = (amount) => {
  try {
    localStorage.setItem(STORAGE_KEYS.BASE_INCOME, amount.toString())
    // Dispatch event to notify other components
    window.dispatchEvent(new CustomEvent('baseIncomeUpdated'))
  } catch (error) {
    console.error('Error saving base income to localStorage:', error)
  }
}

// Load transactions from localStorage
export const loadTransactions = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)
    if (stored) {
      const parsed = JSON.parse(stored)
      return parsed.map(t => ({
        ...t,
        date: new Date(t.date)
      }))
    }
  } catch (error) {
    console.error('Error loading transactions from localStorage:', error)
  }
  return []
}

// Save transactions to localStorage
export const saveTransactions = (transactions) => {
  try {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions))
  } catch (error) {
    console.error('Error saving transactions to localStorage:', error)
  }
}

// Load budget categories from localStorage
export const loadBudgetCategories = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.BUDGET_CATEGORIES)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error('Error loading budget categories from localStorage:', error)
  }
  return null
}

// Save budget categories to localStorage
export const saveBudgetCategories = (categories) => {
  try {
    const serializable = categories.map(({ icon, ...rest }) => rest)
    localStorage.setItem(STORAGE_KEYS.BUDGET_CATEGORIES, JSON.stringify(serializable))
  } catch (error) {
    console.error('Error saving budget categories to localStorage:', error)
  }
}

// Calculate spent amounts for each budget category from transactions
export const calculateCategorySpending = (transactions, categories, iconMap) => {
  const categorySpending = {}
  
  transactions.forEach(transaction => {
    // Only count expenses (negative amounts), not income
    if (transaction.amount < 0) {
      const category = transaction.category
      if (!categorySpending[category]) {
        categorySpending[category] = 0
      }
      categorySpending[category] += Math.abs(transaction.amount)
    }
  })
  
  // Update categories with calculated spending
  // Match transaction categories directly with budget category names
  return categories.map(category => {
    const categoryName = category.name
    // Use the category name directly - transactions now use budget category names
    const spent = categorySpending[categoryName] || 0
    
    // Preserve icon component if it exists
    const icon = category.icon || (iconMap && iconMap[category.iconName])
    
    return {
      ...category,
      spent,
      icon: icon || category.icon
    }
  })
}

