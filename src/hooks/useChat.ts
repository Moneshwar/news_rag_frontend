import { useState, useCallback, useEffect } from "react";
import {
  ChatMessage,
  ChatState,
  StreamChunk,
  ConversationResponse,
} from "../types/chat";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const STORAGE_KEY = "news-chat-session";

export const useChat = () => {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    sessionId: null,
    currentResponse: "",
  });

  const addMessage = useCallback((content: string, isUser: boolean) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      isUser,
      timestamp: new Date(),
    };

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, newMessage],
    }));

    return newMessage.id;
  }, []);

  const updateCurrentResponse = useCallback((content: string) => {
    setState((prev) => ({
      ...prev,
      currentResponse: content,
    }));
  }, []);

  // Save session to localStorage
  const saveSessionToStorage = useCallback(
    (sessionId: string, messages: ChatMessage[]) => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            sessionId,
            messages,
            timestamp: Date.now(),
          })
        );
      } catch (error) {
        console.error("Failed to save session to localStorage:", error);
      }
    },
    []
  );

  // Load session from localStorage
  const loadSessionFromStorage = useCallback(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const { sessionId, messages, timestamp } = JSON.parse(stored);
        // Check if session is not older than 24 hours
        const isValid = Date.now() - timestamp < 24 * 60 * 60 * 1000;
        if (isValid && sessionId) {
          return { sessionId, messages };
        }
      }
    } catch (error) {
      console.error("Failed to load session from localStorage:", error);
    }
    return null;
  }, []);

  // Load conversation from backend
  const loadConversationFromBackend = useCallback(async (sessionId: string) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/chat/conversation/${sessionId}`
      );
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ConversationResponse = await response.json();
      if (data.success && data.conversation) {
        const messages: ChatMessage[] = [];
        let messageId = 1;

        data.conversation.forEach((item) => {
          if (item.role === "user" || item.role === "assistant") {
            const content = item.parts[0]?.text || "";
            if (content.trim()) {
              messages.push({
                id: messageId.toString(),
                content,
                isUser: item.role === "user",
                timestamp: new Date(),
              });
              messageId++;
            }
          }
        });

        return messages;
      }
    } catch (error) {
      console.error("Failed to load conversation from backend:", error);
    }
    return [];
  }, []);

  // Initialize session on component mount
  useEffect(() => {
    const initializeSession = async () => {
      const storedSession = loadSessionFromStorage();
      if (storedSession) {
        // Load conversation from backend to get latest data
        const backendMessages = await loadConversationFromBackend(
          storedSession.sessionId
        );
        if (backendMessages.length > 0) {
          setState((prev) => ({
            ...prev,
            sessionId: storedSession.sessionId,
            messages: backendMessages,
          }));
        } else {
          // Fallback to localStorage messages if backend fails
          setState((prev) => ({
            ...prev,
            sessionId: storedSession.sessionId,
            messages: storedSession.messages || [],
          }));
        }
      }
    };

    initializeSession();
  }, [loadSessionFromStorage, loadConversationFromBackend]);

  const processStream = async (query: string, isNewChat: boolean = false) => {
    // Add user message
    addMessage(query, true);

    // Set loading state immediately after adding user message
    setState((prev) => ({ ...prev, isLoading: true, currentResponse: "" }));

    try {
      const endpoint = isNewChat
        ? "/chat/start-stream"
        : "/chat/continue-stream";
      const body = isNewChat
        ? { query }
        : { query, sessionId: state.sessionId };

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error("No reader available");
      }

      const decoder = new TextDecoder();
      let accumulatedResponse = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data: StreamChunk = JSON.parse(line.slice(6));

              if (data.type === "chunk" && data.content) {
                accumulatedResponse += data.content;
                updateCurrentResponse(accumulatedResponse);
              } else if (data.type === "complete") {
                // Set completion flag and update session immediately
                setState((prev) => ({
                  ...prev,
                  sessionId: data.sessionId || prev.sessionId,
                  isLoading: false,
                }));

                // Wait a bit longer to let any remaining typewriter effect finish
                setTimeout(() => {
                  // Add the final message and clear the current response
                  addMessage(data.fullResponse || accumulatedResponse, false);
                  updateCurrentResponse("");

                  // Save to localStorage
                  setTimeout(() => {
                    setState((prev) => {
                      const sessionId = data.sessionId || prev.sessionId;
                      if (sessionId) {
                        saveSessionToStorage(sessionId, [...prev.messages]);
                      }
                      return {
                        ...prev,
                        currentResponse: "",
                      };
                    });
                  }, 100);
                }, 1000); // Fixed 1 second delay

                return;
              }
            } catch (e) {
              console.error("Error parsing stream data:", e);
            }
          }
        }
      }
    } catch (error) {
      console.error("Error in stream processing:", error);
      addMessage(
        "Sorry, there was an error processing your message. Please try again.",
        false
      );
      setState((prev) => ({
        ...prev,
        isLoading: false,
        currentResponse: "",
      }));
    }
  };

  const sendMessage = useCallback(
    (query: string) => {
      const isNewChat = !state.sessionId;
      processStream(query, isNewChat);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state.sessionId]
  );

  const clearChat = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error("Failed to clear localStorage:", error);
    }

    setState({
      messages: [],
      isLoading: false,
      sessionId: null,
      currentResponse: "",
    });
  }, []);

  return {
    messages: state.messages,
    isLoading: state.isLoading,
    sessionId: state.sessionId,
    currentResponse: state.currentResponse,
    sendMessage,
    clearChat,
  };
};
