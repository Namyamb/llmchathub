'use client';

import { Header } from '@/components/layout/Header';
import { ProviderSelector } from '@/components/providers/ProviderSelector';
import { ApiKeyInput } from '@/components/providers/ApiKeyInput';
import { ModelSelector } from '@/components/providers/ModelSelector';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { ChatInput } from '@/components/chat/ChatInput';
import { Button } from '@/components/ui/button';
import { MessageSquare } from 'lucide-react';

export default function ChatPage() {
  return (
    <div className="h-screen flex flex-col">
      <Header />
      
      <div className="flex-1 flex">
        {/* Sidebar */}
        <div className="w-80 border-r bg-background overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Tab Navigation */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Configuration</h2>
            </div>
            
            <div className="flex space-x-1 mb-6">
              <Button
                variant="default"
                size="sm"
                className="flex-1 flex items-center space-x-1"
              >
                <MessageSquare className="h-4 w-4" />
                <span className="hidden sm:inline">Setup</span>
              </Button>
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
              <div className="space-y-4">
                <ProviderSelector />
                <ApiKeyInput />
                <ModelSelector />
              </div>
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          <ChatWindow />
          <ChatInput />
        </div>
      </div>
    </div>
  );
}
