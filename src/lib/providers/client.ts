import { Provider, Model } from '@/types';
import { getProviderById } from './config';
import { OpenAICompatibleResponse, AnthropicResponse, GoogleGeminiResponse } from './types';

export class UniversalLLMClient {
  private provider: Provider;

  constructor(providerId: string) {
    const provider = getProviderById(providerId);
    if (!provider) {
      throw new Error(`Provider ${providerId} not found`);
    }
    this.provider = provider;
  }

  async getModels(apiKey: string): Promise<Model[]> {
    const headers = this.buildHeaders(apiKey);
    const url = this.buildModelsUrl(apiKey);

    try {
      const response = await fetch(url, { headers });
      
      if (!response.ok) {
        let errorMessage = `Failed to fetch models: ${response.statusText}`;
        
        // Provide more specific error messages based on status code
        if (response.status === 401) {
          errorMessage = 'Invalid API key. Please check your API key and try again.';
        } else if (response.status === 403) {
          errorMessage = 'Access forbidden. Your API key may not have access to this endpoint.';
        } else if (response.status === 429) {
          errorMessage = 'Rate limit exceeded. Please try again later.';
        } else if (response.status >= 500) {
          errorMessage = 'Provider server error. Please try again later.';
        }
        
        throw new Error(errorMessage);
      }

      const data = await response.json();
      return this.normalizeModels(data);
    } catch (error) {
      console.error(`Error fetching models for ${this.provider.name}:`, error);
      
      // Re-throw with more context
      if (error instanceof Error) {
        throw new Error(`${this.provider.name}: ${error.message}`);
      }
      throw error;
    }
  }

  async validateApiKey(apiKey: string): Promise<boolean> {
    try {
      await this.getModels(apiKey);
      return true;
    } catch (error) {
      // Don't log validation errors to console to reduce noise
      return false;
    }
  }

  private buildHeaders(apiKey: string): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    switch (this.provider.authType) {
      case 'bearer':
        headers['Authorization'] = `Bearer ${apiKey}`;
        break;
      case 'custom':
        if (this.provider.authHeader) {
          headers[this.provider.authHeader] = apiKey;
        }
        break;
      case 'query':
        // Query params handled in URL
        break;
    }

    // Add API version for Anthropic
    if (this.provider.id === 'anthropic' && this.provider.apiVersion) {
      headers['anthropic-version'] = this.provider.apiVersion;
    }

    return headers;
  }

  private buildModelsUrl(apiKey: string): string {
    const baseUrl = this.provider.baseURL;
    const endpoint = this.provider.modelsEndpoint;

    if (this.provider.authType === 'query' && this.provider.authParam) {
      return `${baseUrl}${endpoint}?${this.provider.authParam}=${apiKey}`;
    }

    return `${baseUrl}${endpoint}`;
  }

  private normalizeModels(data: any): Model[] {
    if (this.provider.isOpenAICompatible) {
      return this.normalizeOpenAIModels(data);
    }

    switch (this.provider.id) {
      case 'anthropic':
        return this.normalizeAnthropicModels(data);
      case 'google':
        return this.normalizeGoogleModels(data);
      case 'huggingface':
        return this.normalizeHuggingFaceModels(data);
      case 'cloudflare':
        return this.normalizeCloudflareModels(data);
      default:
        return this.normalizeOpenAIModels(data);
    }
  }

  private normalizeOpenAIModels(data: OpenAICompatibleResponse): Model[] {
    return (data.data || []).map((model) => ({
      id: model.id,
      name: model.id,
      providerId: this.provider.id,
      contextWindow: model.context_window,
      capabilities: ['chat'],
    }));
  }

  private normalizeAnthropicModels(data: AnthropicResponse): Model[] {
    return (data.models || []).map((model) => ({
      id: model.id,
      name: model.display_name,
      providerId: this.provider.id,
      contextWindow: model.max_tokens,
      capabilities: ['chat'],
    }));
  }

  private normalizeGoogleModels(data: GoogleGeminiResponse): Model[] {
    return (data.models || []).map((model) => ({
      id: model.name.split('/').pop() || model.name,
      name: model.displayName,
      providerId: this.provider.id,
      contextWindow: model.inputTokenLimit,
      capabilities: ['chat'],
    }));
  }

  private normalizeHuggingFaceModels(data: any): Model[] {
    // HuggingFace has different response format
    return (data || []).map((model: any) => ({
      id: model.id || model.modelId,
      name: model.id || model.modelId,
      providerId: this.provider.id,
      capabilities: ['chat', 'text-generation'],
    }));
  }

  private normalizeCloudflareModels(data: any): Model[] {
    // Cloudflare Workers AI response format
    return (data.result || []).map((model: any) => ({
      id: model.name,
      name: model.name,
      providerId: this.provider.id,
      capabilities: model.capabilities || ['chat'],
    }));
  }
}
