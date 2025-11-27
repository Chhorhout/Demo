import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { DollarSign, TrendingDown, TrendingUp, Calendar, HelpCircle } from 'lucide-react';

const Analytics = () => {
  const [timePeriod, setTimePeriod] = useState('week');

  // Income vs Expenses data
  const incomeExpensesData = [
    { month: 'Jan', income: 4300, expenses: 2900 },
    { month: 'Feb', income: 4500, expenses: 3100 },
    { month: 'Mar', income: 4400, expenses: 2900 },
    { month: 'Apr', income: 5000, expenses: 3400 },
    { month: 'May', income: 4700, expenses: 3100 },
    { month: 'Jun', income: 5100, expenses: 2900 },
  ];

  // Spending by Category data
  const categoryData = [
    { name: 'Housing', value: 40, color: '#4F7CFF' },
    { name: 'Food', value: 20, color: '#FF9A3C' },
    { name: 'Transportation', value: 15, color: '#10B981' },
    { name: 'Shopping', value: 10, color: '#EC4899' },
    { name: 'Entertainment', value: 8, color: '#8B5CF6' },
    { name: 'Healthcare', value: 4, color: '#EF4444' },
    { name: 'Others', value: 3, color: '#6B7280' },
  ];

  // Weekly Spending Pattern data
  const weeklySpendingData = [
    { week: 'Week 1', amount: 570 },
    { week: 'Week 2', amount: 710 },
    { week: 'Week 3', amount: 650 },
    { week: 'Week 4', amount: 920 },
  ];

  // Savings Trend data
  const savingsTrendData = [
    { month: 'Jan', savings: 1400 },
    { month: 'Feb', savings: 1400 },
    { month: 'Mar', savings: 1500 },
    { month: 'Apr', savings: 1600 },
    { month: 'May', savings: 1600 },
    { month: 'Jun', savings: 2200 },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 text-white p-4 rounded-lg shadow-lg">
          <p className="font-semibold">{payload[0].payload.month}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Financial Analytics</h1>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={() => setTimePeriod('week')}
              className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 rounded-lg font-medium transition-colors ${
                timePeriod === 'week'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Week
            </button>
            <button
              onClick={() => setTimePeriod('month')}
              className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 rounded-lg font-medium transition-colors ${
                timePeriod === 'month'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setTimePeriod('year')}
              className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 rounded-lg font-medium transition-colors ${
                timePeriod === 'year'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Year
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Avg Monthly Income */}
          <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="bg-blue-500 rounded-full p-2">
                <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <h3 className="text-gray-700 font-medium text-sm sm:text-base">Avg. Monthly Income</h3>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">$4,650</p>
            <p className="text-green-600 font-medium text-sm sm:text-base">+12.5%</p>
          </div>

          {/* Avg Monthly Expenses */}
          <div className="bg-linear-to-br from-purple-50 to-purple-100 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="bg-purple-500 rounded-full p-2">
                <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <h3 className="text-gray-700 font-medium text-sm sm:text-base">Avg. Monthly Expenses</h3>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">$3,045</p>
            <p className="text-green-600 font-medium text-sm sm:text-base">-5.2%</p>
          </div>

          {/* Savings Rate */}
          <div className="bg-linear-to-br from-green-50 to-green-100 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="bg-green-500 rounded-full p-2">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <h3 className="text-gray-700 font-medium text-sm sm:text-base">Savings Rate</h3>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">34.5%</p>
            <p className="text-green-600 font-medium text-sm sm:text-base">+8.3%</p>
          </div>

          {/* Days to Next Goal */}
          <div className="bg-linear-to-br from-orange-50 to-orange-100 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="bg-orange-500 rounded-full p-2">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <h3 className="text-gray-700 font-medium text-sm sm:text-base">Days to Next Goal</h3>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">42 days</p>
            <p className="text-blue-600 font-medium text-sm sm:text-base">Emergency Fund</p>
          </div>
        </div>

        {/* Income vs Expenses Chart */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm mb-6 sm:mb-8 relative">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Income vs Expenses</h2>
          <div className="sm:hidden">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={incomeExpensesData}>
                <defs>
                  <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={{ fill: '#10B981', r: 4 }}
                  fill="url(#incomeGradient)"
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="#EF4444"
                  strokeWidth={2}
                  dot={{ fill: '#EF4444', r: 4 }}
                  fill="url(#expenseGradient)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="hidden sm:block">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={incomeExpensesData}>
                <defs>
                  <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#10B981"
                  strokeWidth={3}
                  dot={{ fill: '#10B981', r: 6 }}
                  fill="url(#incomeGradient)"
                />
                <Line
                  type="monotone"
                  dataKey="expenses"
                  stroke="#EF4444"
                  strokeWidth={3}
                  dot={{ fill: '#EF4444', r: 6 }}
                  fill="url(#expenseGradient)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <button className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-gray-900 text-white rounded-full p-2 sm:p-3 hover:bg-gray-800 transition-colors">
            <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Spending by Category and Weekly Pattern */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Spending by Category */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Spending by Category</h2>
            <div className="sm:hidden">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={0}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="hidden sm:block">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={0}
                    outerRadius={120}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-6">
              {categoryData.map((category, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 sm:w-4 sm:h-4 rounded-full shrink-0"
                    style={{ backgroundColor: category.color }}
                  ></div>
                  <span className="text-gray-700 text-xs sm:text-sm">{category.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Spending Pattern */}
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Weekly Spending Pattern</h2>
            <div className="sm:hidden">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={weeklySpendingData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="week" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                  <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                  <Tooltip
                    cursor={{ fill: 'rgba(79, 124, 255, 0.1)' }}
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: 'none',
                      borderRadius: '8px',
                      color: 'white',
                    }}
                  />
                  <Bar dataKey="amount" fill="#6366F1" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="hidden sm:block">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklySpendingData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="week" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    cursor={{ fill: 'rgba(79, 124, 255, 0.1)' }}
                    contentStyle={{
                      backgroundColor: '#1F2937',
                      border: 'none',
                      borderRadius: '8px',
                      color: 'white',
                    }}
                  />
                  <Bar dataKey="amount" fill="#6366F1" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Savings Trend */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Savings Trend</h2>
          <div className="sm:hidden">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={savingsTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                <YAxis stroke="#9CA3AF" tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: 'white',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="savings"
                  stroke="#6366F1"
                  strokeWidth={2}
                  dot={{ fill: '#6366F1', r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="hidden sm:block">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={savingsTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: 'white',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="savings"
                  stroke="#6366F1"
                  strokeWidth={3}
                  dot={{ fill: '#6366F1', r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Financial Health Score */}
        <div className="bg-linear-to-br from-blue-50 to-purple-50 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm relative">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="text-2xl sm:text-3xl">📊</div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Financial Health Score</h2>
          </div>
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <p className="text-3xl sm:text-4xl font-bold text-gray-900">85/100</p>
            <p className="text-xl sm:text-2xl font-bold text-green-600">Excellent</p>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4 mb-3 sm:mb-4 overflow-hidden">
            <div
              className="h-full rounded-full bg-linear-to-r from-blue-500 via-purple-500 to-pink-500"
              style={{ width: '85%' }}
            ></div>
          </div>
          <p className="text-gray-700 text-base sm:text-lg">
            Your financial health is excellent! You're maintaining a good savings rate and keeping expenses under control.
          </p>
          <button className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-gray-900 text-white rounded-full p-2 sm:p-3 hover:bg-gray-800 transition-colors">
            <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Analytics;