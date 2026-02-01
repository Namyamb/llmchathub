'use client';

import { useEffect, useRef } from 'react';
import { useChatStore } from '@/lib/store/chatStore';
import { MessageBubble } from './MessageBubble';
import { Loader2, Bot } from 'lucide-react';

export function ChatWindow() {
  const { messages, isStreaming } = useChatStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex-1 overflow-hidden flex flex-col bg-background">
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto p-3 space-y-3"
      >
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-md">
              <Bot className="h-10 w-10 text-gray-400 mx-auto mb-3" />
              <h3 className="text-base font-medium text-gray-900 mb-2">
                Welcome to LLM Chat Hub
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                Select a provider, enter your API key, choose a model, and start chatting with AI models from 16+ providers.
              </p>
              <div className="text-xs text-gray-500 space-y-1">
                <p>✓ Free tiers available for most providers</p>
                <p>✓ Real-time streaming responses</p>
                <p>✓ Support for code, markdown, and more</p>
              </div>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            
            {isStreaming && (
              <div className="flex justify-start mb-4">
                <div className="flex items-start space-x-2">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-green-600">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-white border rounded-lg p-4 shadow-sm">
                    <div className="flex items-center space-x-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-sm text-gray-600">Assistant is typing...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
