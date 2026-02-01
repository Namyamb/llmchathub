import { ChatMessage, ChatSettings, Model } from './provider.types';

export interface ChatState {
  selectedProvider: string | null;
  apiKey: string;
  availableModels: string[];
  selectedModel: string | null;
  messages: ChatMessage[];
  isStreaming: boolean;
  isLoadingModels: boolean;
  error: string | null;
  settings: ChatSettings;
}

export interface ChatRequest {
  providerId: string;
  apiKey: string;
  model: string;
  messages: ChatMessage[];
  settings?: ChatSettings;
}

export interface ChatResponse {
  text: string;
  done?: boolean;
  error?: string;
}

export interface ModelRequest {
  providerId: string;
  apiKey: string;
}

export interface ModelResponse {
  models: Model[];
}
