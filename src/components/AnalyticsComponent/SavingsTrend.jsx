import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SavingsTrend = ({ transactions = [] }) => {
  const savingsTrendData = useMemo(() => {
    const monthlyData = {};

    transactions.forEach(transaction => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthName = date.toLocaleDateString('en-US', { month: 'short' });

      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { month: monthName, income: 0, expenses: 0 };
      }

      if (transaction.amount > 0) monthlyData[monthKey].income += transaction.amount;
      else monthlyData[monthKey].expenses += Math.abs(transaction.amount);
    });

    return Object.values(monthlyData)
      .sort((a, b) => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return months.indexOf(a.month) - months.indexOf(b.month);
      })
      .slice(-6) // last 6 months
      .map(month => ({
        month: month.month,
        savings: Math.round(month.income - month.expenses)
      }));
  }, [transactions]);

  if (savingsTrendData.length === 0) {
    return <div className="h-64 flex items-center justify-center text-gray-500">No savings data available</div>;
  }

  return (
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
                color: 'white'
              }}
            />
            <Line type="monotone" dataKey="savings" stroke="#6366F1" strokeWidth={2} dot={{ fill: '#6366F1', r: 6 }} />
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
                color: 'white'
              }}
            />
            <Line type="monotone" dataKey="savings" stroke="#6366F1" strokeWidth={3} dot={{ fill: '#6366F1', r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SavingsTrend;
