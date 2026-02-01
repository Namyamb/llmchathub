import { Provider, Model } from '@/types';
import { UniversalLLMClient } from './client';

export class ProviderRegistry {
  private static clients = new Map<string, UniversalLLMClient>();

  static getClient(providerId: string): UniversalLLMClient {
    if (!this.clients.has(providerId)) {
      this.clients.set(providerId, new UniversalLLMClient(providerId));
    }
    return this.clients.get(providerId)!;
  }

  static async getModels(providerId: string, apiKey: string): Promise<Model[]> {
    const client = this.getClient(providerId);
    return await client.getModels(apiKey);
  }

  static async validateApiKey(providerId: string, apiKey: string): Promise<boolean> {
    const client = this.getClient(providerId);
    return await client.validateApiKey(apiKey);
  }

  static clearCache(): void {
    this.clients.clear();
  }
}
