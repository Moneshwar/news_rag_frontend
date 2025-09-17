export interface ChatMessage {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

export interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  sessionId: string | null;
  currentResponse: string;
}

export interface StreamChunk {
  type: "chunk" | "complete";
  content?: string;
  sessionId?: string;
  fullResponse?: string;
}

export interface ConversationResponse {
  success: boolean;
  sessionId: string;
  conversation: Array<{
    role: "user" | "assistant";
    parts: Array<{ text: string }>;
  }>;
}
