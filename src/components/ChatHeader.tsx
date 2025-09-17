import React, { useState } from "react";
import { Newspaper, RotateCcw, AlertTriangle, X } from "lucide-react";

interface ChatHeaderProps {
  sessionId: string | null;
  onClearChat: () => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  sessionId,
  onClearChat,
}) => {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handleClearClick = () => {
    if (sessionId) {
      setShowConfirmDialog(true);
    } else {
      onClearChat();
    }
  };

  const handleConfirmClear = () => {
    onClearChat();
    setShowConfirmDialog(false);
  };

  const handleCancelClear = () => {
    setShowConfirmDialog(false);
  };
  return (
    <div className="bg-white border-b shadow-sm px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-sm">
          <Newspaper className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">News RAG Bot</h1>
          <p className="text-xs text-gray-500">AI-powered news assistant</p>
        </div>
        {sessionId && (
          <span className="text-xs text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Session: {sessionId.slice(-8)}
          </span>
        )}
      </div>

      <button
        onClick={handleClearClick}
        className="text-gray-500 hover:text-gray-700 p-3 rounded-xl hover:bg-gray-100 transition-all duration-200 flex items-center gap-2 group"
        title="Clear chat"
      >
        <RotateCcw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
        <span className="text-sm font-medium hidden sm:block">Clear</span>
      </button>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md mx-4 shadow-2xl animate-fade-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Clear Chat Session
              </h3>
            </div>

            <p className="text-gray-600 mb-6">
              Are you sure you want to clear this chat session? This will
              permanently delete all messages and cannot be undone.
            </p>

            <div className="flex gap-3 justify-end">
              <button
                onClick={handleCancelClear}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200 flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
              <button
                onClick={handleConfirmClear}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Clear Session
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
