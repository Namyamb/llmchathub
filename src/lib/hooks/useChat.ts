import { useState, useCallback } from 'react';
import { useChatStore } from '@/lib/store/chatStore';
import { useUsageStore } from '@/lib/store/usageStore';
import { ChatMessage } from '@/types';

export function useChat() {
  const { 
    selectedProvider, 
    apiKey, 
    selectedModel, 
    messages, 
    settings, 
    addMessage, 
    updateLastMessage, 
    setStreaming, 
    setError 
  } = useChatStore();
  
  const { recordUsage } = useUsageStore();

  const sendMessage = useCallback(async (content: string) => {
    console.log('sendMessage called with:', { 
      hasProvider: !!selectedProvider, 
      hasModel: !!selectedModel, 
      hasApiKey: !!apiKey,
      contentLength: content.length 
    });

    if (!selectedProvider || !selectedModel || !apiKey) {
      const errorMsg = 'Please select a provider, model, and enter your API key';
      console.error('Validation failed:', { selectedProvider, selectedModel, hasApiKey: !!apiKey });
      setError(errorMsg);
      return;
    }

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    addMessage(userMessage);

    // Add empty assistant message
    const assistantMessageId = (Date.now() + 1).toString();
    const assistantMessage: ChatMessage = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      modelUsed: selectedModel,
    };
    addMessage(assistantMessage);

    setStreaming(true);
    setError(null);

    let totalInputTokens = 0;
    let totalOutputTokens = 0;

    try {
      const requestBody = {
        providerId: selectedProvider,
        apiKey,
        model: selectedModel,
        messages: [...messages, userMessage],
        settings,
      };

      console.log('Sending request to /api/chat:', { 
        ...requestBody, 
        apiKey: '[REDACTED]',
        messageCount: requestBody.messages.length 
      });

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Response error:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, body: ${errorText}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = '';

      if (!reader) {
        throw new Error('No response body');
      }

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') break;
            
            try {
              const parsed = JSON.parse(data);
              if (parsed.error) {
                throw new Error(parsed.error);
              }
              if (parsed.text) {
                fullContent += parsed.text;
                updateLastMessage(fullContent);
              }
              if (parsed.usage) {
                totalInputTokens += parsed.usage.prompt_tokens || 0;
                totalOutputTokens += parsed.usage.completion_tokens || 0;
              }
              if (parsed.done) {
                totalInputTokens = parsed.totalInputTokens || totalInputTokens;
                totalOutputTokens = parsed.totalOutputTokens || totalOutputTokens;
              }
            } catch (parseError) {
              console.error('Error parsing SSE data:', parseError);
            }
          }
        }
      }

      // Record usage after successful completion
      if (totalInputTokens > 0 || totalOutputTokens > 0) {
        recordUsage(selectedProvider, selectedModel, totalInputTokens, totalOutputTokens);
      }

    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      setError(errorMessage);
      
      // Update the last assistant message with the error
      updateLastMessage(`Error: ${errorMessage}`);
    } finally {
      setStreaming(false);
    }
  }, [selectedProvider, apiKey, selectedModel, messages, settings, addMessage, updateLastMessage, setStreaming, setError, recordUsage]);

  const clearChat = useCallback(() => {
    useChatStore.getState().clearChat();
    setError(null);
  }, [setError]);

  return {
    sendMessage,
    clearChat,
    canSend: !!(selectedProvider && selectedModel && apiKey),
  };
}
