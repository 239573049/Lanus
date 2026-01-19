import { apiClient } from '@/libs/api';
import { API_ENDPOINTS } from '@/const';
import type { ChatRequest, ChatResponse } from '@/types';

/**
 * Chat Service
 *
 * Handles all chat-related API calls
 */
export const chatService = {
  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    return apiClient.post(API_ENDPOINTS.CHAT.SEND, request);
  },

  async getMessages(chatId: string): Promise<ChatResponse[]> {
    return apiClient.get(`${API_ENDPOINTS.CHAT.GET_MESSAGES}?chatId=${chatId}`);
  },

  async deleteMessage(messageId: string): Promise<void> {
    return apiClient.delete(API_ENDPOINTS.CHAT.DELETE_MESSAGE.replace(':id', messageId));
  },
};
