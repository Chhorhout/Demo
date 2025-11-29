import { HelpCircle } from 'lucide-react';
import { useMemo } from 'react';

const FinancialHealth = ({ transactions = [] }) => {
  // Calculate average monthly income and expenses
  const { avgIncome, avgExpenses, savingsRate } = useMemo(() => {
    const monthlyData = {};
    transactions.forEach(transaction => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

      if (!monthlyData[monthKey]) monthlyData[monthKey] = { income: 0, expenses: 0 };

      if (transaction.amount > 0) monthlyData[monthKey].income += transaction.amount;
      else monthlyData[monthKey].expenses += Math.abs(transaction.amount);
    });

    const months = Object.values(monthlyData).slice(-6); // last 6 months
    const totalIncome = months.reduce((sum, m) => sum + m.income, 0);
    const totalExpenses = months.reduce((sum, m) => sum + m.expenses, 0);
    const avgIncome = months.length ? totalIncome / months.length : 0;
    const avgExpenses = months.length ? totalExpenses / months.length : 0;
    const savingsRate = avgIncome ? ((avgIncome - avgExpenses) / avgIncome * 100).toFixed(1) : 0;

    return { avgIncome, avgExpenses, savingsRate };
  }, [transactions]);

  const healthScore = Math.min(100, Math.round(parseFloat(savingsRate) + 15));
  const healthLabel =
    savingsRate > 30 ? 'Excellent' : savingsRate > 20 ? 'Good' : savingsRate > 10 ? 'Fair' : 'Needs Work';

  const healthDescription =
    savingsRate > 30
      ? "Your financial health is excellent! You're maintaining a good savings rate and keeping expenses under control."
      : savingsRate > 20
      ? "You're doing well! Keep up the good work on managing your finances."
      : savingsRate > 10
      ? "Your finances are on track. Consider ways to increase your savings rate."
      : "There's room for improvement. Focus on reducing expenses and increasing income.";

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm relative">
      <div className="flex items-center gap-3 mb-4 sm:mb-6">
        <div className="text-2xl sm:text-3xl">📊</div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Financial Health Score</h2>
      </div>

      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <p className="text-3xl sm:text-4xl font-bold text-gray-900">{healthScore}/100</p>
        <p className="text-xl sm:text-2xl font-bold text-green-600">{healthLabel}</p>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4 mb-3 sm:mb-4 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
          style={{ width: `${healthScore}%` }}
        ></div>
      </div>

      <p className="text-gray-700 text-base sm:text-lg">{healthDescription}</p>

      <button className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-gray-900 text-white rounded-full p-2 sm:p-3 hover:bg-gray-800 transition-colors">
        <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </div>
  );
};

export default FinancialHealth;
