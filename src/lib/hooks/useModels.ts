import { useState, useCallback, useEffect } from 'react';
import { useChatStore } from '@/lib/store/chatStore';
import { Model } from '@/types';

export function useModels() {
  const { 
    selectedProvider, 
    apiKey, 
    availableModels, 
    setModels, 
    setLoadingModels, 
    setError 
  } = useChatStore();

  const [models, setModelsList] = useState<Model[]>([]);

  const fetchModels = useCallback(async () => {
    if (!selectedProvider || !apiKey) {
      setModels([]);
      setModelsList([]);
      return;
    }

    setLoadingModels(true);
    setError(null);

    try {
      const response = await fetch('/api/models', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerId: selectedProvider,
          apiKey,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const fetchedModels: Model[] = data.models || [];
      
      setModelsList(fetchedModels);
      setModels(fetchedModels);
    } catch (error) {
      console.error('Error fetching models:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch models';
      setError(errorMessage);
      setModels([]);
      setModelsList([]);
    } finally {
      setLoadingModels(false);
    }
  }, [selectedProvider, apiKey, setModels, setLoadingModels, setError]);

  const validateApiKey = useCallback(async () => {
    if (!selectedProvider || !apiKey) {
      return false;
    }

    try {
      const response = await fetch('/api/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerId: selectedProvider,
          apiKey,
        }),
      });

      if (!response.ok) {
        return false;
      }

      const data = await response.json();
      return data.valid || false;
    } catch (error) {
      console.error('Error validating API key:', error);
      return false;
    }
  }, [selectedProvider, apiKey]);

  // Auto-fetch models when provider or API key changes
  useEffect(() => {
    if (selectedProvider && apiKey) {
      const timer = setTimeout(() => {
        fetchModels();
      }, 500); // Debounce to avoid too many requests

      return () => clearTimeout(timer);
    } else {
      setModels([]);
      setModelsList([]);
    }
  }, [selectedProvider, apiKey, fetchModels, setModels]);

  return {
    models,
    availableModels,
    fetchModels,
    validateApiKey,
    isLoading: useChatStore.getState().isLoadingModels,
  };
}
