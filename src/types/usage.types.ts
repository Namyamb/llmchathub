export interface APIUsage {
  providerId: string;
  modelId: string;
  totalTokens: number;
  inputTokens: number;
  outputTokens: number;
  requestsCount: number;
  cost?: number;
  lastUsed: Date;
}

export interface UsageStats {
  totalTokens: number;
  totalCost: number;
  totalRequests: number;
  providerUsage: Record<string, APIUsage>;
  modelUsage: Record<string, APIUsage>;
  dailyUsage: Record<string, number>; // date -> tokens
}

export interface ProviderPricing {
  inputTokenPrice: number; // per 1M tokens
  outputTokenPrice: number; // per 1M tokens
  currency: string;
}

export interface UsageLimit {
  current: number;
  limit: number;
  resetDate?: Date;
  type: 'tokens' | 'requests' | 'cost';
}
