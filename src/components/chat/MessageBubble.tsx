'use client';

import { Card } from '@/components/ui/card';
import { ChatMessage } from '@/types';
import { User, Bot, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}>
      <div className={`flex max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start space-x-2`}>
        <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${
          isUser ? 'bg-blue-600 ml-2' : isSystem ? 'bg-gray-600' : 'bg-green-600'
        }`}>
          {isUser ? (
            <User className="w-3.5 h-3.5 text-white" />
          ) : isSystem ? (
            <Bot className="w-3.5 h-3.5 text-white" />
          ) : (
            <Bot className="w-3.5 h-3.5 text-white" />
          )}
        </div>

        <Card className={`flex-1 ${
          isUser ? 'bg-blue-50 border-blue-200' : isSystem ? 'bg-gray-50 border-gray-200' : 'bg-white'
        }`}>
          <div className="p-3">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-medium">
                  {isUser ? 'You' : isSystem ? 'System' : 'Assistant'}
                </span>
                {message.modelUsed && !isUser && !isSystem && (
                  <span className="text-xs bg-gray-100 px-1.5 py-0.5 rounded text-gray-600">
                    {message.modelUsed}
                  </span>
                )}
              </div>
              
              <div className="flex items-center space-x-1">
                <span className="text-xs text-gray-400">
                  {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <button
                  onClick={copyToClipboard}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-0.5"
                  title="Copy message"
                >
                  {copied ? (
                    <Check className="w-3 h-3 text-green-600" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                </button>
              </div>
            </div>

            <div className="prose prose-sm max-w-none">
              {isUser || isSystem ? (
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
              ) : (
                <ReactMarkdown
                  components={{
                    code: ({ node, className, children, ...props }: any) => {
                      const match = /language-(\w+)/.exec(className || '');
                      const isInline = !className;
                      return !isInline && match ? (
                        <pre className="bg-gray-100 p-2 rounded-md overflow-x-auto text-xs my-2">
                          <code className={className} {...props}>
                            {children}
                          </code>
                        </pre>
                      ) : (
                        <code className="bg-gray-100 px-1 py-0.5 rounded text-xs" {...props}>
                          {children}
                        </code>
                      );
                    },
                    a: ({ href, children }: any) => (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-xs"
                      >
                        {children}
                      </a>
                    ),
                    p: ({ children }: any) => (
                      <p className="text-sm leading-relaxed my-1">{children}</p>
                    ),
                    ul: ({ children }: any) => (
                      <ul className="text-sm space-y-0.5 my-1">{children}</ul>
                    ),
                    ol: ({ children }: any) => (
                      <ol className="text-sm space-y-0.5 my-1">{children}</ol>
                    ),
                    h1: ({ children }: any) => (
                      <h1 className="text-base font-semibold my-2">{children}</h1>
                    ),
                    h2: ({ children }: any) => (
                      <h2 className="text-sm font-semibold my-1.5">{children}</h2>
                    ),
                    h3: ({ children }: any) => (
                      <h3 className="text-sm font-medium my-1">{children}</h3>
                    ),
                  }}
                >
                  {message.content}
                </ReactMarkdown>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
