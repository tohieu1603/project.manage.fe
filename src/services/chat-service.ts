import apiClient from "./api-client";

export interface ChatMessage {
  id: number;
  senderType: "user" | "ai" | "system";
  content: string;
  conversationId: number;
  createdAt: string;
}

export interface Conversation {
  id: number;
  title: string | null;
  type: string;
  status: string;
  collectedData: Record<string, unknown>;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

const chatService = {
  async createConversation(): Promise<Conversation> {
    const res = await apiClient.post<ApiResponse<Conversation>>("/chat", {}, { timeout: 60000 });
    return res.data.data;
  },

  async listConversations(): Promise<Conversation[]> {
    const res = await apiClient.get<ApiResponse<Conversation[]>>("/chat");
    return res.data.data;
  },

  async getConversation(id: number): Promise<Conversation> {
    const res = await apiClient.get<ApiResponse<Conversation>>(`/chat/${id}`);
    return res.data.data;
  },

  async sendMessage(conversationId: number, content: string): Promise<ChatMessage> {
    const res = await apiClient.post<ApiResponse<ChatMessage>>(
      `/chat/${conversationId}/messages`,
      { content },
      { timeout: 60000 },
    );
    return res.data.data;
  },

  async deleteConversation(id: number): Promise<void> {
    await apiClient.delete(`/chat/${id}`);
  },
};

export default chatService;
