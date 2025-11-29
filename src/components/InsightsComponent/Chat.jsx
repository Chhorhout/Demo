import { Send, Loader2 } from "lucide-react";

const Chat = ({ chatHistory, message, setMessage, handleSendMessage, isLoading }) => {
  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-sm">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Chat with AI Assistant</h2>

      <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
        {chatHistory.map((msg, i) => (
          <div key={i} className={`${msg.role === "user" ? "bg-indigo-50" : "bg-gray-50"} rounded-2xl p-4 sm:p-6`}>
            <p className="text-gray-800 text-sm sm:text-base leading-relaxed mb-3">{msg.content}</p>
            <p className="text-gray-500 text-xs sm:text-sm">{msg.timestamp}</p>
          </div>
        ))}

        {isLoading && (
          <div className="bg-gray-50 rounded-2xl p-4 sm:p-6 flex items-center gap-3">
            <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
            <p className="text-gray-600">Thinking...</p>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-4 sm:mb-6">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="Ask me anything about your finances..."
          disabled={isLoading}
          className="flex-1 px-4 sm:px-6 py-3 sm:py-4 bg-gray-50 border-none rounded-2xl text-sm sm:text-base text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
        />

        <button
          onClick={handleSendMessage}
          disabled={isLoading || !message.trim()}
          className="bg-linear-to-r from-indigo-600 to-purple-600 text-white p-3 sm:p-4 rounded-2xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      <div className="flex flex-wrap gap-2 sm:gap-3">
        {["How can I save more?", "Spending trends", "Goal timeline"].map((action, i) => (
          <button
            key={i}
            onClick={() => setMessage(action)}
            disabled={isLoading}
            className="px-4 sm:px-6 py-2 sm:py-3 bg-gray-100 hover:bg-gray-200 rounded-full text-xs sm:text-sm text-gray-700 font-medium transition-colors disabled:opacity-50"
          >
            {action}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Chat;
