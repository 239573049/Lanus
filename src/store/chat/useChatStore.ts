import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { chatService } from '@/services/api/chat';
import type { Message } from '@/types';

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;

  // Actions
  addMessage: (message: Message) => void;
  sendMessage: (content: string) => Promise<void>;
  clearMessages: () => void;
  setError: (error: string | null) => void;
}

/**
 * Chat Store
 *
 * Manages chat state globally
 * Persists messages to localStorage
 */
export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      messages: [],
      isLoading: false,
      error: null,

      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),

      sendMessage: async (content) => {
        set({ isLoading: true, error: null });
        try {
          const response = await chatService.sendMessage({ content });
          get().addMessage(response);
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to send message';
          set({ error: errorMessage });
        } finally {
          set({ isLoading: false });
        }
      },

      clearMessages: () => set({ messages: [] }),
      setError: (error) => set({ error }),
    }),
    {
      name: 'chat-store',
    }
  )
);
