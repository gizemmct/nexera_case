export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
  locale: "tr" | "en";
}

export interface ChatResponse {
  reply: string;
}