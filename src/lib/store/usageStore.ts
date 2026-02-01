import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { APIUsage, UsageStats, ProviderPricing } from '@/types';

interface UsageStore {
  usage: UsageStats;
  pricing: Record<string, ProviderPricing>;
  
  // Actions
  recordUsage: (providerId: string, modelId: string, inputTokens: number, outputTokens: number) => void;
  setPricing: (providerId: string, pricing: ProviderPricing) => void;
  getUsageForProvider: (providerId: string) => APIUsage | null;
  getUsageForModel: (modelId: string) => APIUsage | null;
  getTotalUsage: () => UsageStats;
  clearUsage: () => void;
}

const defaultPricing: Record<string, ProviderPricing> = {
  openai: {
    inputTokenPrice: 0.50, // $0.50 per 1M input tokens
    outputTokenPrice: 1.50, // $1.50 per 1M output tokens
    currency: 'USD',
  },
  anthropic: {
    inputTokenPrice: 0.25,
    outputTokenPrice: 1.25,
    currency: 'USD',
  },
  google: {
    inputTokenPrice: 0.125,
    outputTokenPrice: 0.375,
    currency: 'USD',
  },
  groq: {
    inputTokenPrice: 0.05,
    outputTokenPrice: 0.08,
    currency: 'USD',
  },
  anannas: {
    inputTokenPrice: 0.10,
    outputTokenPrice: 0.20,
    currency: 'USD',
  },
  // Add more providers as needed
};

const calculateCost = (inputTokens: number, outputTokens: number, pricing: ProviderPricing): number => {
  const inputCost = (inputTokens / 1000000) * pricing.inputTokenPrice;
  const outputCost = (outputTokens / 1000000) * pricing.outputTokenPrice;
  return inputCost + outputCost;
};

export const useUsageStore = create<UsageStore>()(
  persist(
    (set, get) => ({
      usage: {
        totalTokens: 0,
        totalCost: 0,
        totalRequests: 0,
        providerUsage: {},
        modelUsage: {},
        dailyUsage: {},
      },
      pricing: defaultPricing,

      recordUsage: (providerId: string, modelId: string, inputTokens: number, outputTokens: number) => {
        const state = get();
        const pricing = state.pricing[providerId] || defaultPricing.openai;
        const totalTokens = inputTokens + outputTokens;
        const cost = calculateCost(inputTokens, outputTokens, pricing);
        const now = new Date();
        const today = now.toISOString().split('T')[0];

        set((prevState) => {
          const newState = { ...prevState };
          
          // Update overall stats
          newState.usage.totalTokens += totalTokens;
          newState.usage.totalCost += cost;
          newState.usage.totalRequests += 1;

          // Update daily usage
          newState.usage.dailyUsage[today] = (newState.usage.dailyUsage[today] || 0) + totalTokens;

          // Update provider usage
          const providerKey = `${providerId}`;
          if (!newState.usage.providerUsage[providerKey]) {
            newState.usage.providerUsage[providerKey] = {
              providerId,
              modelId,
              totalTokens: 0,
              inputTokens: 0,
              outputTokens: 0,
              requestsCount: 0,
              cost: 0,
              lastUsed: now,
            };
          }
          const providerUsage = newState.usage.providerUsage[providerKey];
          providerUsage.totalTokens += totalTokens;
          providerUsage.inputTokens += inputTokens;
          providerUsage.outputTokens += outputTokens;
          providerUsage.requestsCount += 1;
          providerUsage.cost = (providerUsage.cost || 0) + cost;
          providerUsage.lastUsed = now;

          // Update model usage
          const modelKey = `${providerId}:${modelId}`;
          if (!newState.usage.modelUsage[modelKey]) {
            newState.usage.modelUsage[modelKey] = {
              providerId,
              modelId,
              totalTokens: 0,
              inputTokens: 0,
              outputTokens: 0,
              requestsCount: 0,
              cost: 0,
              lastUsed: now,
            };
          }
          const modelUsage = newState.usage.modelUsage[modelKey];
          modelUsage.totalTokens += totalTokens;
          modelUsage.inputTokens += inputTokens;
          modelUsage.outputTokens += outputTokens;
          modelUsage.requestsCount += 1;
          modelUsage.cost = (modelUsage.cost || 0) + cost;
          modelUsage.lastUsed = now;

          return newState;
        });
      },

      setPricing: (providerId: string, pricing: ProviderPricing) => {
        set((state) => ({
          pricing: {
            ...state.pricing,
            [providerId]: pricing,
          },
        }));
      },

      getUsageForProvider: (providerId: string) => {
        const state = get();
        return state.usage.providerUsage[providerId] || null;
      },

      getUsageForModel: (modelId: string) => {
        const state = get();
        return Object.values(state.usage.modelUsage).find(usage => usage.modelId === modelId) || null;
      },

      getTotalUsage: () => {
        return get().usage;
      },

      clearUsage: () => {
        set({
          usage: {
            totalTokens: 0,
            totalCost: 0,
            totalRequests: 0,
            providerUsage: {},
            modelUsage: {},
            dailyUsage: {},
          },
        });
      },
    }),
    {
      name: 'usage-store',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
