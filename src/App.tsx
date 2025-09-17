import { useEffect, useRef } from "react";
import { Newspaper } from "lucide-react";
import { useChat } from "./hooks/useChat";
import { ChatHeader } from "./components/ChatHeader";
import { ChatMessage } from "./components/ChatMessage";
import { ChatInput } from "./components/ChatInput";
import { TypingIndicator } from "./components/TypingIndicator";

function App() {
  const {
    messages,
    isLoading,
    sessionId,
    currentResponse,
    sendMessage,
    clearChat,
  } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentResponse]);

  return (
    <div className="h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <ChatHeader sessionId={sessionId} onClearChat={clearChat} />

      <div className="flex-1 overflow-y-auto p-6 space-y-2">
        <div className="max-w-4xl mx-auto">
          {messages.length === 0 && !isLoading && !currentResponse && (
            <div className="text-center text-gray-500 mt-16 animate-fade-in">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
                <Newspaper className="w-16 h-16 mx-auto mb-6 text-gray-400" />
                <h1 className="text-2xl font-semibold mb-3 text-gray-800">
                  Welcome to News RAG Bot
                </h1>
                <p className="text-gray-600 max-w-md mx-auto">
                  Ask me about the latest news from any city or topic. I'll
                  search through current news articles to provide you with
                  accurate, up-to-date information.
                </p>
                <div className="mt-6 flex flex-wrap gap-2 justify-center">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    Latest News
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    Real-time Updates
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                    AI-Powered
                  </span>
                </div>
              </div>
            </div>
          )}

          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}

          {(isLoading || currentResponse) && (
            <TypingIndicator
              currentResponse={currentResponse}
              isLoading={isLoading}
            />
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <ChatInput onSendMessage={sendMessage} disabled={isLoading} />
    </div>
  );
}

export default App;
