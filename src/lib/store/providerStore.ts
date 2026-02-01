import { create } from 'zustand';
import { Provider } from '@/types';
import { PROVIDERS } from '@/lib/providers';

interface ProviderStore {
  providers: Provider[];
  selectedProvider: Provider | null;
  isLoading: boolean;
  error: string | null;
  
  setSelectedProvider: (provider: Provider | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  getProviderById: (id: string) => Provider | undefined;
  getOpenAICompatibleProviders: () => Provider[];
  getCustomProviders: () => Provider[];
}

export const useProviderStore = create<ProviderStore>((set, get) => ({
  providers: PROVIDERS,
  selectedProvider: null,
  isLoading: false,
  error: null,

  setSelectedProvider: (provider) => 
    set({ 
      selectedProvider: provider,
      error: null 
    }),

  setLoading: (loading) => 
    set({ isLoading: loading }),

  setError: (error) => 
    set({ error }),

  getProviderById: (id) => 
    get().providers.find(p => p.id === id),

  getOpenAICompatibleProviders: () => 
    get().providers.filter(p => p.isOpenAICompatible),

  getCustomProviders: () => 
    get().providers.filter(p => !p.isOpenAICompatible),
}));
