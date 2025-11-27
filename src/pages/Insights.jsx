import React, { useState } from 'react';
import { Moon, Sparkles, TrendingDown, Target, AlertCircle, Lightbulb, Calendar, TrendingUp, Send, HelpCircle } from 'lucide-react';

const InsightsPage = () => {
  const [message, setMessage] = useState('');
  const [showChat, setShowChat] = useState(false);

  const smartInsights = [
    {
      icon: <TrendingDown className="w-6 h-6 text-white" />,
      bgColor: 'bg-purple-600',
      title: 'Spending Pattern Detected',
      description: "You spend 35% more on weekends. Consider setting a weekend budget of $200 to stay on track.",
      priority: 'High',
      priorityColor: 'bg-red-100 text-red-700'
    },
    {
      icon: <Target className="w-6 h-6 text-white" />,
      bgColor: 'bg-green-600',
      title: 'Goal Achievement',
      description: "At your current savings rate, you'll reach your vacation goal 2 weeks ahead of schedule!",
      priority: 'Positive',
      priorityColor: 'bg-green-100 text-green-700'
    },
    {
      icon: <AlertCircle className="w-6 h-6 text-white" />,
      bgColor: 'bg-orange-600',
      title: 'Budget Alert',
      description: "Your food expenses are 23% higher than usual this month. You've spent $450 out of $600 budget.",
      priority: 'Medium',
      priorityColor: 'bg-orange-100 text-orange-700'
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-white" />,
      bgColor: 'bg-blue-600',
      title: 'Savings Opportunity',
      description: "By reducing coffee shop visits by 30%, you could save an extra $45/month or $540/year.",
      priority: 'Medium',
      priorityColor: 'bg-orange-100 text-orange-700'
    },
    {
      icon: <Calendar className="w-6 h-6 text-white" />,
      bgColor: 'bg-pink-600',
      title: 'Upcoming Bills',
      description: "You have 3 recurring bills totaling $285 due in the next 5 days. Make sure you have enough balance.",
      priority: 'High',
      priorityColor: 'bg-red-100 text-red-700'
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      bgColor: 'bg-teal-600',
      title: 'Income Growth',
      description: "Your income has increased by 12% over the last 3 months. Great job on growing your earnings!",
      priority: 'Positive',
      priorityColor: 'bg-green-100 text-green-700'
    }
  ];

  const predictions = [
    {
      month: 'Dec 2025',
      description: "Based on trends, you'll save $1,650",
      confidence: 'High',
      confidenceColor: 'text-blue-600'
    },
    {
      month: 'Jan 2026',
      description: 'Expected expenses: $2,900 (Holiday season)',
      confidence: 'Medium',
      confidenceColor: 'text-purple-600'
    },
    {
      month: 'Feb 2026',
      description: 'Projected to reach Emergency Fund goal',
      confidence: 'High',
      confidenceColor: 'text-blue-600'
    }
  ];

  const quickActions = [
    'How can I save more?',
    'Spending trends',
    'Goal timeline'
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle message send
      setMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">FinanceFlow</h1>
            <p className="text-gray-600 text-sm sm:text-base">Insights</p>
          </div>
          <button className="p-2 sm:p-3 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow">
            <Moon className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* AI Financial Insights Banner */}
        <div className="bg-linear-to-br from-blue-50 to-purple-100 rounded-2xl sm:rounded-3xl p-6 sm:p-8 mb-6 sm:mb-8">
          <div className="flex items-center gap-4 mb-3 sm:mb-4">
            <div className="bg-indigo-600 rounded-2xl p-3 sm:p-4">
              <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">AI Financial Insights</h2>
          </div>
          <p className="text-gray-700 text-sm sm:text-base">
            Get personalized insights, predictions, and recommendations powered by AI
          </p>
        </div>

        {/* Smart Insights */}
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Smart Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {smartInsights.map((insight, index) => (
            <div key={index} className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className={`${insight.bgColor} rounded-2xl p-3`}>
                  {insight.icon}
                </div>
                <span className={`${insight.priorityColor} px-3 py-1 rounded-full text-xs sm:text-sm font-medium`}>
                  {insight.priority}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                {insight.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {insight.description}
              </p>
            </div>
          ))}
        </div>

        {/* AI Predictions */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 mb-6 sm:mb-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">AI Predictions</h2>
          <div className="space-y-4">
            {predictions.map((prediction, index) => (
              <div 
                key={index} 
                className="bg-linear-to-br from-blue-50 to-purple-50 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                    {prediction.month}
                  </h3>
                  <p className="text-gray-700 text-sm sm:text-base">
                    {prediction.description}
                  </p>
                </div>
                <span className={`${prediction.confidenceColor} font-bold text-sm sm:text-base self-start sm:self-center`}>
                  {prediction.confidence}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Chat with AI Assistant */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Chat with AI Assistant</h2>
          
          {/* Chat Message */}
          <div className="bg-gray-50 rounded-2xl p-4 sm:p-6 mb-6">
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed mb-3">
              Hello! I'm your AI financial assistant. I can help you understand your spending patterns, achieve your goals, and make smarter financial decisions. How can I help you today?
            </p>
            <p className="text-gray-500 text-xs sm:text-sm">10:00 AM</p>
          </div>

          {/* Input Area */}
          <div className="flex flex-col sm:flex-row gap-3 mb-4 sm:mb-6">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything about your finances..."
              className="flex-1 px-4 sm:px-6 py-3 sm:py-4 bg-gray-50 border-none rounded-2xl text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button 
              onClick={handleSendMessage}
              className="bg-linear-to-r from-indigo-600 to-purple-600 text-white p-3 sm:p-4 rounded-2xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl self-end sm:self-auto"
            >
              <Send className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => setMessage(action)}
                className="px-4 sm:px-6 py-2 sm:py-3 bg-gray-100 hover:bg-gray-200 rounded-full text-xs sm:text-sm text-gray-700 font-medium transition-colors"
              >
                {action}
              </button>
            ))}
          </div>
        </div>

        {/* Help Button */}
        <button className="fixed bottom-6 right-6 bg-gray-900 text-white p-3 sm:p-4 rounded-full shadow-lg hover:bg-gray-800 transition-colors z-50">
          <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>
    </div>
  );
};

export default InsightsPage;