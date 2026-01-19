'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui';
import { useChatStore } from '@/store/chat';
import { Send } from 'lucide-react';

/**
 * ChatInput Component
 *
 * Handles user message input and submission
 */
export const ChatInput: React.FC = () => {
  const [input, setInput] = useState('');
  const { sendMessage, isLoading } = useChatStore();

  const handleSubmit = useCallback(async () => {
    if (!input.trim()) return;

    await sendMessage(input);
    setInput('');
  }, [input, sendMessage]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex gap-2 p-4 border-t border-border">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="输入消息..."
        disabled={isLoading}
        className="flex-1 px-3 py-2 border border-input rounded-md"
      />
      <Button
        onClick={handleSubmit}
        disabled={isLoading || !input.trim()}
        size="icon"
      >
        <Send className="h-4 w-4" />
      </Button>
    </div>
  );
};
