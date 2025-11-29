import { useEffect, useMemo, useState } from 'react';
import { loadBaseIncome, loadTransactions } from '../utils/storage';

import FinancialHealth from '../components/AnalyticsComponent/FinancialHealth';
import IncomeExpenseChart from '../components/AnalyticsComponent/IncomeExpenseChart';
import SavingsTrend from '../components/AnalyticsComponent/SavingsTrend';
import SpendByCategory from '../components/AnalyticsComponent/SpendByCategory';
import StateCard from '../components/AnalyticsComponent/StateCard';
import WeeklySpendingPattern from '../components/AnalyticsComponent/WeeklySpendingPattern';

const Analytics = () => {
  const [transactions, setTransactions] = useState([]);
  const [baseIncome, setBaseIncome] = useState(0);

  // Load transactions and base income on mount and listen for storage changes
  useEffect(() => {
    const loadData = () => {
      const loaded = loadTransactions();
      setTransactions(loaded);
      const income = loadBaseIncome();
      setBaseIncome(income);
    };
    
    loadData();
    
    // Listen for storage changes (when transactions are updated in other tabs/components)
    const handleStorageChange = (e) => {
      if (e.key === 'financeflow_transactions' || e.key === 'financeflow_base_income') {
        loadData();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Also listen for custom events for same-tab updates
    window.addEventListener('transactionsUpdated', loadData);
    window.addEventListener('baseIncomeUpdated', loadData);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('transactionsUpdated', loadData);
      window.removeEventListener('baseIncomeUpdated', loadData);
    };
  }, []);

  
  // Calculate Monthly Income and Expenses
  const incomeExpensesData = useMemo(() => {
    const monthlyData = {};

    transactions.forEach(t => {
      const date = new Date(t.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const shortMonth = date.toLocaleDateString('en-US', { month: 'short' });

      if (!monthlyData[key]) {
        monthlyData[key] = { month: shortMonth, income: 0, expenses: 0 };
      }

      if (t.amount > 0) monthlyData[key].income += t.amount;
      else monthlyData[key].expenses += Math.abs(t.amount);
    });

    const sorted = Object.values(monthlyData).sort((a, b) => {
      const order = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      return order.indexOf(a.month) - order.indexOf(b.month);
    });

    return sorted.slice(-6);
  }, [transactions]);

// Find average income and expense
  const { avgIncome, avgExpenses } = useMemo(() => {
    if (incomeExpensesData.length === 0) return { avgIncome: 0, avgExpenses: 0 };

    const totalIncome = incomeExpensesData.reduce((s, m) => s + m.income, 0);
    const totalExpenses = incomeExpensesData.reduce((s, m) => s + m.expenses, 0);

    return {
      avgIncome: totalIncome / incomeExpensesData.length,
      avgExpenses: totalExpenses / incomeExpensesData.length
    };
  }, [incomeExpensesData]);

  // Calculate saving rate
  const savingsRate = useMemo(() => {
    if (avgIncome === 0) return 0;
    return ((avgIncome - avgExpenses) / avgIncome * 100).toFixed(1);
  }, [avgIncome, avgExpenses]);
  

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Financial Analytics
        </h1>
        <StateCard
          avgIncome={avgIncome}
          avgExpenses={avgExpenses}
          savingsRate={savingsRate}
          baseIncome={baseIncome}
        />

        <IncomeExpenseChart transactions={transactions || []} />
        <SpendByCategory transactions={transactions || []} />
        <WeeklySpendingPattern transactions={transactions || []} />
        <SavingsTrend transactions={transactions || []} />
        <FinancialHealth transactions={transactions || []} baseIncome={baseIncome} />

      </div>
    </div>
  );
};

export default Analytics;
