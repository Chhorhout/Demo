import { useState, useEffect, useMemo } from 'react';
import { loadTransactions, loadBaseIncome, loadBudgetCategories } from '../utils/storage';

import StateCard from '../components/AnalyticsComponent/StateCard';
import IncomeExpenseChart from '../components/AnalyticsComponent/IncomeExpenseChart';
import SpendByCategory from '../components/AnalyticsComponent/SpendByCategory';
import WeeklySpendingPattern from '../components/AnalyticsComponent/WeeklySpendingPattern';
import SavingsTrend from '../components/AnalyticsComponent/SavingsTrend';
import FinancialHealth from '../components/AnalyticsComponent/FinancialHealth';

const Analytics = () => {
  const [transactions, setTransactions] = useState([]);
  const [baseIncome, setBaseIncome] = useState(0);
  const [budgetCategories, setBudgetCategories] = useState([]);

  useEffect(() => {
    setTransactions(loadTransactions());
    setBaseIncome(loadBaseIncome());
    setBudgetCategories(loadBudgetCategories() || []);
  }, []);

  // -----------------------------
  // 1) Monthly Income & Expenses
  // -----------------------------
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

  // -----------------------------
  // 2) Average Monthly Stats
  // -----------------------------
  const { avgIncome, avgExpenses } = useMemo(() => {
    if (incomeExpensesData.length === 0) return { avgIncome: 0, avgExpenses: 0 };

    const totalIncome = incomeExpensesData.reduce((s, m) => s + m.income, 0);
    const totalExpenses = incomeExpensesData.reduce((s, m) => s + m.expenses, 0);

    return {
      avgIncome: totalIncome / incomeExpensesData.length,
      avgExpenses: totalExpenses / incomeExpensesData.length
    };
  }, [incomeExpensesData]);

  // -----------------------------
  // 3) Savings Rate
  // -----------------------------
  const savingsRate = useMemo(() => {
    if (avgIncome === 0) return 0;
    return ((avgIncome - avgExpenses) / avgIncome * 100).toFixed(1);
  }, [avgIncome, avgExpenses]);

  // -----------------------------
  // 4) Category Spending (Pie)
  // -----------------------------
  const categoryData = useMemo(() => {
    const categoryTotals = {};

    transactions.forEach(t => {
      if (t.amount < 0) {
        const cat = t.category;
        if (!categoryTotals[cat]) categoryTotals[cat] = 0;
        categoryTotals[cat] += Math.abs(t.amount);
      }
    });

    const colors = ['#4F7CFF', '#FF9A3C', '#10B981', '#EC4899', '#8B5CF6', '#EF4444', '#6B7280', '#F59E0B'];

    return Object.entries(categoryTotals).map(([name, value], i) => ({
      name,
      value: Math.round(value),
      color: colors[i % colors.length]
    }));
  }, [transactions]);

  // -----------------------------
  // 5) Weekly Spending Pattern
  // -----------------------------
  const weeklySpendingData = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const weeks = [
      { week: 'Week 1', amount: 0 },
      { week: 'Week 2', amount: 0 },
      { week: 'Week 3', amount: 0 },
      { week: 'Week 4', amount: 0 }
    ];

    transactions.forEach(t => {
      const date = new Date(t.date);
      if (date.getMonth() === currentMonth && date.getFullYear() === currentYear && t.amount < 0) {
        const index = Math.min(Math.floor((date.getDate() - 1) / 7), 3);
        weeks[index].amount += Math.abs(t.amount);
      }
    });

    return weeks.map(w => ({ ...w, amount: Math.round(w.amount) }));
  }, [transactions]);

  // -----------------------------
  // 6) Savings Trend
  // -----------------------------
  const savingsTrendData = useMemo(() => {
    return incomeExpensesData.map(m => ({
      month: m.month,
      savings: Math.round(m.income - m.expenses)
    }));
  }, [incomeExpensesData]);

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-6">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
          Financial Analytics
        </h1>

        {/* 1. STATE CARDS */}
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
