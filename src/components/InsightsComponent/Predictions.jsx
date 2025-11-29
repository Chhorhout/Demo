const Predictions = ({ predictions, insightsLoading }) => {
  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 mb-6 sm:mb-8 shadow-sm">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
        AI Predictions
      </h2>

      {insightsLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-linear-to-br from-blue-50 to-purple-50 rounded-2xl p-4 sm:p-6 animate-pulse">
              <div className="h-6 bg-gray-200 rounded mb-3 w-32"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {predictions.map((p, i) => (
            <div key={i} className="bg-linear-to-br from-blue-50 to-purple-50 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex-1">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">{p.month}</h3>
                <p className="text-gray-700 text-sm sm:text-base">{p.description}</p>
              </div>
              <span className={`${p.confidenceColor} font-bold text-sm sm:text-base self-start sm:self-center`}>
                {p.confidence}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Predictions;
