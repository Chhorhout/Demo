import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const WeeklySpendingPattern = ({ transactions = [] }) => {
  const weeklySpendingData = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const weeklyData = [
      { week: 'Week 1', amount: 0 },
      { week: 'Week 2', amount: 0 },
      { week: 'Week 3', amount: 0 },
      { week: 'Week 4', amount: 0 },
    ];

    transactions.forEach(transaction => {
      const date = new Date(transaction.date);
      if (date.getMonth() === currentMonth && date.getFullYear() === currentYear && transaction.amount < 0) {
        const dayOfMonth = date.getDate();
        const weekIndex = Math.min(Math.floor((dayOfMonth - 1) / 7), 3);
        weeklyData[weekIndex].amount += Math.abs(transaction.amount);
      }
    });

    return weeklyData.map(week => ({ ...week, amount: Math.round(week.amount) }));
  }, [transactions]);

  if (!weeklySpendingData.some(week => week.amount > 0)) {
    return <div className="h-64 flex items-center justify-center text-gray-500">No weekly spending data available</div>;
  }

  return (
    <div className="bg-white rounded-2xl mb-8 sm:rounded-3xl p-4 sm:p-8 shadow-sm">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Weekly Spending Pattern</h2>

      {/* Mobile BarChart */}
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

      {/* Desktop BarChart */}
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
  );
};

export default WeeklySpendingPattern;
