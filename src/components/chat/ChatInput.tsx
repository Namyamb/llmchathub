'use client';

import { useState, useRef, useEffect } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, Square } from 'lucide-react';
import { useChat } from '@/lib/hooks/useChat';
import { useChatStore } from '@/lib/store/chatStore';

export function ChatInput() {
  const [message, setMessage] = useState('');
  const { sendMessage, canSend } = useChat();
  const { isStreaming } = useChatStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (message.trim() && canSend && !isStreaming) {
      sendMessage(message.trim());
      setMessage('');
    }
  };

  const handleStop = () => {
    // This would need to be implemented in the chat hook
    // For now, we'll just set streaming to false
    useChatStore.getState().setStreaming(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, [message]);

  const disabled = !canSend || isStreaming;

  return (
    <div className="border-t bg-background p-3">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end space-x-2">
          <div className="flex-1">
            <Textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={canSend ? "Type your message..." : "Select a provider, model, and enter API key..."}
              disabled={disabled}
              className="min-h-[36px] max-h-[120px] resize-none"
              rows={1}
            />
          </div>
          
          <div className="flex space-x-2">
            {isStreaming ? (
              <Button
                onClick={handleStop}
                variant="outline"
                size="icon"
                className="h-[36px] w-[36px]"
              >
                <Square className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSend}
                disabled={disabled || !message.trim()}
                size="icon"
                className="h-[36px] w-[36px]"
              >
                <Send className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="mt-1.5 text-xs text-gray-500 flex items-center justify-between">
          <span>
            {canSend 
              ? 'Press Enter to send, Shift+Enter for new line'
              : 'Configure provider settings to enable chat'
            }
          </span>
          {message.length > 0 && (
            <span>{message.length} characters</span>
          )}
        </div>
      </div>
    </div>
  );
}
