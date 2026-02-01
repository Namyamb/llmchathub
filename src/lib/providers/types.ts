import { Provider, Model } from '@/types';

export interface ProviderClient {
  getModels(apiKey: string): Promise<Model[]>;
  validateApiKey(apiKey: string): Promise<boolean>;
}

export interface OpenAICompatibleResponse {
  data: Array<{
    id: string;
    object: string;
    created: number;
    owned_by: string;
    context_window?: number;
  }>;
}

export interface AnthropicResponse {
  models: Array<{
    id: string;
    display_name: string;
    type: string;
    max_tokens: number;
  }>;
}

export interface GoogleGeminiResponse {
  models: Array<{
    name: string;
    displayName: string;
    description: string;
    inputTokenLimit: number;
    outputTokenLimit: number;
  }>;
}

export interface ChatCompletionRequest {
  model: string;
  messages: Array<{
    role: 'user' | 'assistant' | 'system';
    content: string;
  }>;
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
  top_p?: number;
}

export interface ChatCompletionResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message?: {
      role: string;
      content: string;
    };
    delta?: {
      content?: string;
    };
    finish_reason?: string;
  }>;
}
