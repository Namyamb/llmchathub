export interface Provider {
  id: string;
  name: string;
  displayName: string;
  baseURL: string;
  modelsEndpoint: string;
  authType: 'bearer' | 'custom' | 'query';
  authHeader?: string;
  authParam?: string;
  freeTier: string;
  logo: string;
  website: string;
  isOpenAICompatible: boolean;
  apiVersion?: string;
}

export interface Model {
  id: string;
  name: string;
  providerId: string;
  contextWindow?: number;
  capabilities?: string[];
  pricing?: {
    input: number;
    output: number;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  modelUsed?: string;
}

export interface ChatSettings {
  temperature: number;
  maxTokens: number;
  systemPrompt?: string;
  topP?: number;
}
