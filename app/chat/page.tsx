'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Paperclip,
  Mic,
  Settings,
  Send,
  Search,
  Bot,
  MoreVertical,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

// Mock data needs to be updated for the new design
const conversations = [
  { id: 1, title: '自定义助手', lastMessage: 'gpt-5-mini', avatar: '/gpt-avatar.png' },
];

const messages = [
  { id: 1, role: 'user', content: 'Hello, how can I help you today?' },
  { id: 2, role: 'assistant', content: 'I\'m here to assist you with any questions or tasks you have.' },
  { id: 3, role: 'user', content: 'Can you help me with the project architecture?' },
  { id: 4, role: 'assistant', content: 'Of course! I\'d be happy to help with the project architecture. What specific aspects would you like to discuss?' },
];

const MIN_PANEL_WIDTH = 200; // Minimum width for the conversation list
const DEFAULT_PANEL_WIDTH = 320; // Default width for the conversation list

export default function ChatPage() {
  const [conversationListOpen, setConversationListOpen] = useState(true);
  const [conversationListWidth, setConversationListWidth] = useState(DEFAULT_PANEL_WIDTH);
  const [isResizing, setIsResizing] = useState(false);
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const startX = useRef(0);
  const startWidth = useRef(0);

  const handleSend = () => {
    if (!message.trim()) return;
    // TODO: Implement message sending logic
    console.log(message);
    setMessage('');
  };

  const startResize = useCallback((e: React.MouseEvent) => {
    setIsResizing(true);
    startX.current = e.clientX;
    startWidth.current = conversationListWidth;
    document.body.style.cursor = 'ew-resize';
  }, [conversationListWidth]);

  const stopResize = useCallback(() => {
    setIsResizing(false);
    document.body.style.cursor = 'default';
  }, []);

  const resizePanel = useCallback((e: MouseEvent) => {
    if (!isResizing) return;
    const newWidth = startWidth.current + (e.clientX - startX.current);
    setConversationListWidth(Math.max(MIN_PANEL_WIDTH, newWidth));
  }, [isResizing]);

  useEffect(() => {
    if (isResizing) {
      window.addEventListener('mousemove', resizePanel);
      window.addEventListener('mouseup', stopResize);
    } else {
      window.removeEventListener('mousemove', resizePanel);
      window.removeEventListener('mouseup', stopResize);
    }
    return () => {
      window.removeEventListener('mousemove', resizePanel);
      window.removeEventListener('mouseup', stopResize);
    };
  }, [isResizing, resizePanel, stopResize]);

  useEffect(() => {
    if (textareaRef.current) {
      const el = textareaRef.current;
      el.style.height = 'auto';
      const scrollHeight = el.scrollHeight;
      const maxHeight = parseInt(el.style.maxHeight || '0', 10) || Infinity;
      el.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    }
  }, [message]);

  return (
    <div className="flex h-screen bg-background w-full overflow-hidden">
      {/* Conversation List Panel */}
      <div
        className={cn(
          'flex flex-col border-r border-border/40 bg-card transition-all duration-300 ease-in-out overflow-y-auto',
          conversationListOpen ? '' : 'w-0'
        )}
        style={{ width: conversationListOpen ? conversationListWidth : 0 }}
      >
        {conversationListOpen && (
          <div className="flex flex-col p-3 gap-3 flex-1">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-lg">Lanus</h2>
              </div>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8"
                onClick={() => setConversationListOpen(false)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Search and New Chat */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="搜索助手..." className="pl-9" />
            </div>

            {/* Casual Chat */}
            <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary cursor-pointer">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="text-lg">随</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-sm">随心聊聊</p>
                <p className="text-xs text-muted-foreground">doubao-seed-code-preview</p>
              </div>
            </div>
            
            <Button variant="outline" className="w-full mt-2">
              <Plus className="h-4 w-4 mr-2" />
              新建助手
            </Button>

            {/* Assistants List */}
            <div className="flex-1 space-y-1 mt-2 overflow-y-auto">
              <p className="text-sm font-medium text-muted-foreground px-2 py-1">默认助手</p>
              {conversations.map((conv) => (
                <div key={conv.id} className="group flex items-center justify-between p-3 rounded-lg hover:bg-secondary cursor-pointer">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback><Bot className="h-5 w-5" /></AvatarFallback>
                    </Avatar>
                    <div className="overflow-hidden">
                      <p className="font-medium text-sm truncate">{conv.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{conv.lastMessage}</p>
                    </div>
                  </div>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 opacity-0 group-hover:opacity-100">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent align="end" className="w-48 p-1">
                      <Button variant="ghost" size="sm" className="w-full justify-start">Pin</Button>
                      <Button variant="ghost" size="sm" className="w-full justify-start">Create Duplicate</Button>
                      <Button variant="ghost" size="sm" className="w-full justify-start">Move to Group</Button>
                      <Button variant="ghost" size="sm" className="w-full justify-start text-destructive hover:text-destructive">Delete</Button>
                    </PopoverContent>
                  </Popover>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Draggable Divider */}
      {conversationListOpen && (
        <div
          className="w-1 bg-border/40 cursor-ew-resize hover:bg-primary-foreground transition-colors duration-200"
          onMouseDown={startResize}
        />
      )}

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="h-16 border-b border-border/40 flex items-center px-6 gap-2">
          {!conversationListOpen && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setConversationListOpen(true);
                setConversationListWidth(DEFAULT_PANEL_WIDTH);
              }}
              title="Expand conversations"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          )}
          <h1 className="text-lg font-semibold">随心聊聊</h1>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                'flex',
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              <div
                className={cn(
                  'max-w-md px-4 py-2 rounded-lg',
                  msg.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground'
                )}
              >
                <p className="text-sm">{msg.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="border-t border-border/40 p-4 shrink-0 bg-background">
          <div className="relative rounded-xl border border-input bg-card p-2 shadow-sm">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.ctrlKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="输入聊天内容，按 Ctrl+Enter 换行..."
              className="w-full bg-transparent resize-none outline-none text-sm placeholder:text-muted-foreground p-2"
              rows={1}
              style={{ minHeight: '2.5rem', maxHeight: '15rem' }}
            />
            <div className="flex items-center justify-between mt-2 pl-2 pr-1">
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" title="Add file">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" title="Use microphone">
                  <Mic className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" title="Settings">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-xs text-muted-foreground">0/2000</p>
                <Button size="sm" onClick={handleSend} disabled={!message.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
