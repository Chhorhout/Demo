import { Loader2 } from "lucide-react";

const SmartInsights = ({ smartInsights, insightsLoading }) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
          Smart Insights
        </h2>
        {insightsLoading && <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />}
      </div>

      {insightsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm animate-pulse">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gray-200 rounded-2xl"></div>
                <div className="w-16 h-6 bg-gray-200 rounded-full"></div>
              </div>
              <div className="h-6 bg-gray-200 rounded mb-3"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {smartInsights.map((ins, i) => (
            <div key={i} className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className={`${ins.bgColor} rounded-2xl p-3`}>{ins.icon}</div>
                <span className={`${ins.priorityColor} px-3 py-1 rounded-full text-xs sm:text-sm font-medium`}>
                  {ins.priority}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">{ins.title}</h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{ins.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SmartInsights;
