import { useCallback } from 'react';
import { useProviderStore } from '@/lib/store/providerStore';
import { useChatStore } from '@/lib/store/chatStore';
import { Provider } from '@/types';

export function useProviders() {
  const { 
    providers, 
    selectedProvider, 
    isLoading, 
    error,
    setSelectedProvider,
    setLoading,
    setError,
    getProviderById,
    getOpenAICompatibleProviders,
    getCustomProviders
  } = useProviderStore();

  const { setSelectedProvider: setProvider, setApiKey, setSelectedModel } = useChatStore();

  const selectProvider = useCallback((provider: Provider | null) => {
    setSelectedProvider(provider);
    setProvider(provider?.id || null);
    
    // Reset API key and model when changing providers
    if (!provider) {
      setApiKey('');
      setSelectedModel(null);
    }
  }, [setSelectedProvider, setProvider, setApiKey, setSelectedModel]);

  const getProviderByIdSafe = useCallback((id: string): Provider | undefined => {
    return getProviderById(id);
  }, [getProviderById]);

  const getOpenAICompatibleProvidersSafe = useCallback((): Provider[] => {
    return getOpenAICompatibleProviders();
  }, [getOpenAICompatibleProviders]);

  const getCustomProvidersSafe = useCallback((): Provider[] => {
    return getCustomProviders();
  }, [getCustomProviders]);

  return {
    providers,
    selectedProvider,
    isLoading,
    error,
    selectProvider,
    getProviderById: getProviderByIdSafe,
    getOpenAICompatibleProviders: getOpenAICompatibleProvidersSafe,
    getCustomProviders: getCustomProvidersSafe,
  };
}
