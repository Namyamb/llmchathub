import { useState, useEffect, useCallback } from 'react';

export function useStreaming() {
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createEventSource = useCallback((url: string, options: RequestInit = {}) => {
    const eventSource = new EventSource(url);

    eventSource.onopen = () => {
      setIsConnected(true);
      setError(null);
    };

    eventSource.onerror = (event) => {
      setIsConnected(false);
      setError('Connection error');
      console.error('EventSource error:', event);
    };

    eventSource.addEventListener('close', () => {
      setIsConnected(false);
    });

    return eventSource;
  }, []);

  const closeEventSource = useCallback((eventSource: EventSource | null) => {
    if (eventSource) {
      eventSource.close();
      setIsConnected(false);
    }
  }, []);

  const parseSSEChunk = useCallback((chunk: string) => {
    const lines = chunk.split('\n');
    const events: any[] = [];

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const data = line.slice(6);
        if (data === '[DONE]') {
          events.push({ done: true });
        } else {
          try {
            const parsed = JSON.parse(data);
            events.push(parsed);
          } catch (error) {
            console.error('Error parsing SSE data:', error);
          }
        }
      }
    }

    return events;
  }, []);

  return {
    isConnected,
    error,
    createEventSource,
    closeEventSource,
    parseSSEChunk,
  };
}
