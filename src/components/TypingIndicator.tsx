import React, { useState, useEffect } from "react";
import { Bot, Sparkles, Zap } from "lucide-react";
import { renderTextWithLinks } from "../utils/linkParser";

interface TypingIndicatorProps {
  currentResponse: string;
  isLoading: boolean;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({
  currentResponse,
  isLoading,
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [isTypingAnimation, setIsTypingAnimation] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);

  // Typewriter effect for streaming text
  useEffect(() => {
    if (currentResponse) {
      setIsTypingAnimation(true);
      setIsCompleting(false);

      // Simple typewriter: if we need to show more text, add one character
      if (currentResponse.length > displayedText.length) {
        const timer = setTimeout(() => {
          setDisplayedText((prev) => currentResponse.slice(0, prev.length + 1));
        }, 2); // Fast typing animation

        return () => clearTimeout(timer);
      }
      // If we've caught up to the current response and loading is done
      else if (currentResponse.length === displayedText.length && !isLoading) {
        // Start completion process after a short delay
        const completionTimer = setTimeout(() => {
          setIsCompleting(true);
          // Hide after fade out animation
          const hideTimer = setTimeout(() => {
            setDisplayedText("");
            setIsTypingAnimation(false);
            setIsCompleting(false);
          }, 600); // Match fade-out animation duration
          return () => clearTimeout(hideTimer);
        }, 300);
        return () => clearTimeout(completionTimer);
      }
    } else if (!currentResponse && displayedText) {
      // CurrentResponse was cleared - start completion immediately
      setIsCompleting(true);
      const timer = setTimeout(() => {
        setDisplayedText("");
        setIsTypingAnimation(false);
        setIsCompleting(false);
      }, 600);
      return () => clearTimeout(timer);
    } else {
      // Reset everything
      setDisplayedText("");
      setIsTypingAnimation(false);
      setIsCompleting(false);
    }
  }, [currentResponse, displayedText.length, isLoading]);

  // Cursor blinking effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530); // Slightly irregular blinking for more realism

    return () => clearInterval(cursorInterval);
  }, []);

  // Reset displayed text when response changes significantly
  useEffect(() => {
    if (currentResponse && currentResponse.length < displayedText.length) {
      setDisplayedText(currentResponse);
    }
  }, [currentResponse]);

  if (!currentResponse && !isLoading && !isCompleting && !displayedText) {
    return null;
  }

  return (
    <div
      className={`flex gap-3 justify-start mb-6 animate-fade-in ${
        isCompleting ? "animate-fade-out" : ""
      }`}
    >
      {/* Avatar with enhanced animations */}
      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 flex items-center justify-center flex-shrink-0 mt-1 shadow-lg ring-2 ring-blue-100 relative overflow-hidden">
        {/* Animated background pulse */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-blue-300 animate-pulse opacity-50"></div>

        {isLoading && !currentResponse ? (
          <Sparkles
            className="w-5 h-5 text-blue-700 animate-spin relative z-10"
            style={{ animationDuration: "2s" }}
          />
        ) : currentResponse ? (
          <div className="relative z-10">
            <Zap className="w-5 h-5 text-blue-700 animate-pulse" />
            {/* Typing indicator dots */}
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
          </div>
        ) : (
          <Bot className="w-5 h-5 text-blue-700 relative z-10" />
        )}
      </div>

      <div className="max-w-[78%] min-w-[200px]">
        <div className="px-5 py-4 rounded-3xl bg-gradient-to-br from-white via-gray-50 to-gray-100 text-gray-900 shadow-lg border border-gray-200 relative overflow-hidden">
          {/* Animated background shimmer */}
          {currentResponse && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50 to-transparent opacity-30 animate-shimmer"></div>
          )}

          {currentResponse ? (
            <div className="text-sm leading-relaxed whitespace-pre-wrap relative z-10">
              <span className="animate-text-reveal">
                {renderTextWithLinks(displayedText)}
              </span>
              {/* Enhanced cursor */}
              <span
                className={`inline-block w-0.5 h-5 bg-gradient-to-b from-blue-600 to-blue-800 ml-0.5 transition-opacity duration-100 ${
                  showCursor && isTypingAnimation && !isCompleting
                    ? "opacity-100"
                    : "opacity-0"
                }`}
                style={{
                  boxShadow: "0 0 8px rgba(59, 130, 246, 0.6)",
                  animation: showCursor
                    ? "cursor-glow 1.5s ease-in-out infinite alternate"
                    : "none",
                }}
              ></span>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="relative">
                <p className="text-sm font-medium text-gray-700 animate-pulse">
                  Processing your request
                </p>
                {/* Enhanced loading dots */}
                <div className="flex items-center gap-1 mt-2">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full animate-bounce shadow-sm"></div>
                  <div
                    className="w-2 h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full animate-bounce shadow-sm"
                    style={{ animationDelay: "0.15s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full animate-bounce shadow-sm"
                    style={{ animationDelay: "0.3s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Enhanced status indicator */}
        <div className="mt-2 px-3 flex items-center gap-2">
          {currentResponse ? (
            <>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-gradient-to-r from-green-400 to-green-600 rounded-full animate-pulse shadow-sm"></span>
                <span className="w-1 h-1 bg-green-400 rounded-full animate-ping"></span>
              </div>
              <span className="text-xs font-medium text-green-700 animate-pulse">
                AI is streaming response...
              </span>
              <div className="flex-1 h-px bg-gradient-to-r from-green-200 via-green-300 to-transparent animate-pulse"></div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></span>
                <span className="w-1 h-1 bg-yellow-400 rounded-full animate-ping"></span>
              </div>
              <span className="text-xs font-medium text-yellow-700 animate-pulse">
                Analyzing and preparing response...
              </span>
              <div className="flex-1 h-px bg-gradient-to-r from-yellow-200 via-yellow-300 to-transparent animate-pulse"></div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
