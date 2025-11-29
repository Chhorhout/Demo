import { Calendar, DollarSign, TrendingDown, TrendingUp } from 'lucide-react';

const StateCard = ({ avgIncome, avgExpenses, savingsRate, baseIncome }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
      
      {/* Avg Monthly Income */}
      <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3 sm:mb-4">
          <div className="bg-blue-500 rounded-full p-2">
            <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <h3 className="text-gray-700 font-medium text-sm sm:text-base">Avg. Monthly Income</h3>
        </div>
        <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          ${avgIncome.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
        </p>
        <p className="text-green-600 font-medium text-sm sm:text-base">
          {avgIncome > baseIncome ? '+' : ''}{((avgIncome - baseIncome) / baseIncome * 100).toFixed(1)}%
        </p>
      </div>

      {/* Avg Monthly Expenses */}
      <div className="bg-linear-to-br from-purple-50 to-purple-100 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3 sm:mb-4">
          <div className="bg-purple-500 rounded-full p-2">
            <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <h3 className="text-gray-700 font-medium text-sm sm:text-base">Avg. Monthly Expenses</h3>
        </div>
        <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          ${avgExpenses.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
        </p>
        <p className="text-gray-600 font-medium text-sm sm:text-base">
          {((avgExpenses / avgIncome) * 100).toFixed(1)}% of income
        </p>
      </div>

      {/* Savings Rate */}
      <div className="bg-linear-to-br from-green-50 to-green-100 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3 sm:mb-4">
          <div className="bg-green-500 rounded-full p-2">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <h3 className="text-gray-700 font-medium text-sm sm:text-base">Savings Rate</h3>
        </div>
        <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{savingsRate}%</p>
        <p className="text-green-600 font-medium text-sm sm:text-base">
          ${(avgIncome - avgExpenses).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}/mo saved
        </p>
      </div>

      {/* Total Saved */}
      <div className="bg-linear-to-br from-orange-50 to-orange-100 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-3 sm:mb-4">
          <div className="bg-orange-500 rounded-full p-2">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <h3 className="text-gray-700 font-medium text-sm sm:text-base">Total Saved</h3>
        </div>
        <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          ${(avgIncome - avgExpenses).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
        </p>
        <p className="text-blue-600 font-medium text-sm sm:text-base">Monthly Average</p>
      </div>
    </div>
  );
};

export default StateCard;
