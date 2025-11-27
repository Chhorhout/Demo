import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const SpendByCategory = ({ transactions = [] }) => {
  // Calculate category spending data
  const categoryData = useMemo(() => {
    const categorySpending = {};

    transactions.forEach(transaction => {
      if (transaction.amount < 0) { // Only expenses
        const category = transaction.category;
        if (!categorySpending[category]) categorySpending[category] = 0;
        categorySpending[category] += Math.abs(transaction.amount);
      }
    });

    const colors = ['#4F7CFF', '#FF9A3C', '#10B981', '#EC4899', '#8B5CF6', '#EF4444', '#6B7280', '#F59E0B', '#06B6D4', '#8B5CF6'];

    return Object.entries(categorySpending).map(([name, value], index) => ({
      name,
      value: Math.round(value),
      color: colors[index % colors.length],
    }));
  }, [transactions]);

  if (!categoryData.length) {
    return <div className="h-64 flex items-center justify-center text-gray-500">No spending data available</div>;
  }

  return (
    <div className="bg-white rounded-2xl mb-8 sm:rounded-3xl p-4 sm:p-8 shadow-sm">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Spending by Category</h2>

      {/* Mobile PieChart */}
      <div className="sm:hidden">
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Tooltip
              formatter={(value, name, props) => [`$${value.toLocaleString()}`, props.payload.name]}
              contentStyle={{ backgroundColor: 'white', border: 'none', borderRadius: '8px', padding: '8px 12px' }}
            />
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

      {/* Desktop PieChart */}
      <div className="hidden sm:block">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Tooltip
              formatter={(value, name, props) => [`$${value.toLocaleString()}`, props.payload.name]}
              contentStyle={{ backgroundColor: 'white', border: 'none', borderRadius: '8px', padding: '8px 12px' }}
            />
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

      {/* Category Legend */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-6">
        {categoryData.map((category, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-3 h-3 sm:w-4 sm:h-4 rounded-full shrink-0"
              style={{ backgroundColor: category.color }}
            />
            <span className="text-gray-700 text-xs sm:text-sm">{category.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpendByCategory;
