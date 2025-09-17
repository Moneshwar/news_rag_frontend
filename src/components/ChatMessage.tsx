import React from "react";
import { ChatMessage as ChatMessageType } from "../types/chat";
import { User, Bot } from "lucide-react";
import { renderTextWithLinks } from "../utils/linkParser";

interface ChatMessageProps {
  message: ChatMessageType;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const { content, isUser, timestamp } = message;

  return (
    <div
      className={`flex gap-3 ${
        isUser ? "justify-end" : "justify-start"
      } mb-6 animate-fade-in`}
    >
      {!isUser && (
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 flex items-center justify-center flex-shrink-0 mt-1 shadow-lg ring-2 ring-blue-100">
          <Bot className="w-5 h-5 text-blue-700" />
        </div>
      )}

      <div className={`max-w-[75%] ${isUser ? "order-first" : ""}`}>
        <div
          className={`px-5 py-4 rounded-3xl shadow-lg ${
            isUser
              ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white ml-auto"
              : "bg-gradient-to-br from-white via-gray-50 to-gray-100 text-gray-900 border border-gray-200"
          }`}
        >
          <div className="text-sm leading-relaxed whitespace-pre-wrap">
            {renderTextWithLinks(content, isUser)}
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-1 px-2 flex items-center gap-1">
          {isUser ? (
            <>
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              You •{" "}
              {timestamp.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </>
          ) : (
            <>
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              AI •{" "}
              {timestamp.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </>
          )}
        </p>
      </div>

      {isUser && (
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 flex items-center justify-center flex-shrink-0 mt-1 shadow-lg ring-2 ring-blue-100">
          <User className="w-5 h-5 text-blue-700" />
        </div>
      )}
    </div>
  );
};
