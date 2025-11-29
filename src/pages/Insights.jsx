import { useState, useEffect, useCallback } from "react";
import {
  Moon,
  Sparkles,
  TrendingDown,
  Target,
  AlertCircle,
  Lightbulb,
  Calendar,
  TrendingUp,
  HelpCircle
} from "lucide-react";

import {
  loadTransactions,
  loadBaseIncome,
  loadBudgetCategories,
} from "../utils/storage";
import { callGemini } from "../utils/gemini"; 
import SmartInsights from "../components/InsightsComponent/SmartInsights";
import Predictions from "../components/InsightsComponent/Predictions";
import Chat from "../components/InsightsComponent/Chat";

const CHAT_HISTORY_KEY = "financeFlowChatHistory";

const Insights = () => {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm your AI financial assistant. I can help you understand your spending patterns, achieve your goals, and make smarter financial decisions. How can I help you today?",
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);

  const [isLoading, setIsLoading] = useState(false);
  const [smartInsights, setSmartInsights] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [insightsLoading, setInsightsLoading] = useState(true);

  // Load data from local storage
  const getFinancialData = () => {
    const transactions = loadTransactions();
    const baseIncome = loadBaseIncome();
    const budgetCategories = loadBudgetCategories() || [];

    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();

    const monthTx = transactions.filter((t) => {
      const d = new Date(t.date);
      return d.getMonth() === month && d.getFullYear() === year;
    });

    const income = monthTx
      .filter((t) => t.amount > 0)
      .reduce((s, t) => s + t.amount, 0);

    const expenses = monthTx
      .filter((t) => t.amount < 0)
      .reduce((s, t) => s + Math.abs(t.amount), 0);

    const categorySpending = {};
    monthTx.forEach((t) => {
      if (t.amount < 0) {
        categorySpending[t.category] =
          (categorySpending[t.category] || 0) + Math.abs(t.amount);
      }
    });

    return {
      transactions,
      baseIncome,
      budgetCategories,
      currentMonthIncome: income,
      currentMonthExpenses: expenses,
      categorySpending,
      savingsRate:
        income > 0 ? (((income - expenses) / income) * 100).toFixed(1) : 0,
    };
  };

  // generate insights
  const generateInsightsAndPredictions = useCallback(async () => {
    try {
      setInsightsLoading(true);
      const financialData = getFinancialData();

      const prompt = `
You are a financial advisor AI. Analyze this financial data and provide insights and predictions.

Financial Data:
- Base Income: $${financialData.baseIncome}
- Current Month Income: $${financialData.currentMonthIncome}
- Current Month Expenses: $${financialData.currentMonthExpenses}
- Savings Rate: ${financialData.savingsRate}%
- Category Spending: ${JSON.stringify(financialData.categorySpending)}
- Budget Categories: ${JSON.stringify(
        financialData.budgetCategories.map((c) => ({
          name: c.name,
          budget: c.budget,
          spent: c.spent,
        }))
      )}
- Recent Transactions: ${JSON.stringify(
        financialData.transactions
          .slice(-10)
          .map((t) => ({
            date: t.date,
            amount: t.amount,
            category: t.category,
            description: t.description,
          }))
      )}

Return ONLY valid JSON:
{
  "insights": [
    {
      "title": "string",
      "description": "string",
      "priority": "High" | "Medium" | "Positive",
      "iconType": "spending" | "goal" | "alert" | "savings" | "bills" | "growth"
    }
  ],
  "predictions": [
    {
      "month": "string",
      "description": "string",
      "confidence": "High" | "Medium"
    }
  ]
}
`;

      let text = await callGemini(prompt);
      text = text.replace(/```json|```/g, "").trim();

      const parsed = JSON.parse(text);

      const mappedInsights = parsed.insights.map((ins) => {
        const config = getIconConfig(ins.iconType);
        return {
          ...ins,
          icon: config.icon,
          bgColor: config.bgColor,
          priorityColor: getPriorityColor(ins.priority),
        };
      });

      const mappedPredictions = parsed.predictions.map((p) => ({
        ...p,
        confidenceColor:
          p.confidence === "High" ? "text-blue-600" : "text-purple-600",
      }));

      setSmartInsights(mappedInsights);
      setPredictions(mappedPredictions);
    } catch (err) {
      console.error("Insight Error:", err);
      setSmartInsights([
        {
          title: "Data Analysis",
          description:
            "Add more transactions to get personalized insights about your spending patterns.",
          priority: "Medium",
          icon: <Sparkles className="w-6 h-6 text-white" />,
          bgColor: "bg-indigo-600",
          priorityColor: "bg-blue-100 text-blue-700",
        },
      ]);
      setPredictions([
        {
          month: "Next Month",
          description: "More data needed for accurate forecasting.",
          confidence: "Medium",
          confidenceColor: "text-purple-600",
        },
      ]);
    } finally {
      setInsightsLoading(false);
    }
  }, []);

  const getIconConfig = (type) => {
    const icons = {
      spending: {
        icon: <TrendingDown className="w-6 h-6 text-white" />,
        bgColor: "bg-purple-600",
      },
      goal: {
        icon: <Target className="w-6 h-6 text-white" />,
        bgColor: "bg-green-600",
      },
      alert: {
        icon: <AlertCircle className="w-6 h-6 text-white" />,
        bgColor: "bg-orange-600",
      },
      savings: {
        icon: <Lightbulb className="w-6 h-6 text-white" />,
        bgColor: "bg-blue-600",
      },
      bills: {
        icon: <Calendar className="w-6 h-6 text-white" />,
        bgColor: "bg-pink-600",
      },
      growth: {
        icon: <TrendingUp className="w-6 h-6 text-white" />,
        bgColor: "bg-teal-600",
      },
    };
    return icons[type] || icons.savings;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      High: "bg-red-100 text-red-700",
      Medium: "bg-orange-100 text-orange-700",
      Positive: "bg-green-100 text-green-700",
    };
    return colors[priority] || colors.Medium;
  };

  useEffect(() => {
    // Load chat history from localStorage
    const savedHistory = localStorage.getItem(CHAT_HISTORY_KEY);
    if (savedHistory) {
      setChatHistory(JSON.parse(savedHistory));
    }

    generateInsightsAndPredictions();
  }, []);

  const handleSendMessage = async () => {
    if (!message.trim() || isLoading) return;

    const input = message.trim();
    setMessage("");
    setIsLoading(true);

    const newMessage = {
      role: "user",
      content: input,
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChatHistory((prev) => {
      const updated = [...prev, newMessage];
      localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(updated)); 
      return updated;
    });

    const financialData = getFinancialData();

    const prompt = `
You are a financial advisor. User question: ${input}

Financial Data:
Income: $${financialData.currentMonthIncome}
Expenses: $${financialData.currentMonthExpenses}
Savings Rate: ${financialData.savingsRate}%
Give a clear, helpful answer in 2–3 sentences.
`;

    const reply = await callGemini(prompt);

    const assistantMessage = {
      role: "assistant",
      content: reply,
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setChatHistory((prev) => {
      const updated = [...prev, assistantMessage];
      localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(updated)); 
      return updated;
    });

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-start mb-6 sm:mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
              FinanceFlow
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">Insights</p>
          </div>
          <button className="p-2 sm:p-3 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow">
            <Moon className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* Components */}
        <SmartInsights smartInsights={smartInsights} insightsLoading={insightsLoading} />
        <Predictions predictions={predictions} insightsLoading={insightsLoading} />
        <Chat
          chatHistory={chatHistory}
          message={message}
          setMessage={setMessage}
          handleSendMessage={handleSendMessage}
          isLoading={isLoading}
        />

        <button className="fixed bottom-6 right-6 bg-gray-900 text-white p-3 sm:p-4 rounded-full shadow-lg hover:bg-gray-800 transition-colors z-50">
          <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>
    </div>
  );
};

export default Insights;
