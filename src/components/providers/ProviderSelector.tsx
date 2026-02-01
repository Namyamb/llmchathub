'use client';

import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useProviders } from '@/lib/hooks/useProviders';
import { Provider } from '@/types';

export function ProviderSelector() {
  const { providers, selectedProvider, selectProvider } = useProviders();
  const [isOpen, setIsOpen] = useState(false);

  const handleProviderSelect = (providerId: string) => {
    const provider = providers.find(p => p.id === providerId);
    selectProvider(provider || null);
    setIsOpen(false);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg">Select LLM Provider</CardTitle>
        <CardDescription>
          Choose from 15+ different LLM providers with free tiers available
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Select
          value={selectedProvider?.id || ''}
          onValueChange={handleProviderSelect}
          open={isOpen}
          onOpenChange={setIsOpen}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a provider...">
              {selectedProvider ? (
                <div className="flex items-center space-x-2">
                  <span>{selectedProvider.displayName}</span>
                  <span className="text-xs text-gray-500">({selectedProvider.freeTier})</span>
                </div>
              ) : (
                'Select a provider...'
              )}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {providers.map((provider: Provider) => (
              <SelectItem key={provider.id} value={provider.id}>
                <div className="flex flex-col items-start">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{provider.displayName}</span>
                    {provider.isOpenAICompatible && (
                      <span className="text-xs bg-green-100 text-green-800 px-1 py-0.5 rounded">
                        Compatible
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-gray-500">{provider.freeTier}</span>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {selectedProvider && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-sm">{selectedProvider.displayName}</h4>
              <a
                href={selectedProvider.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-600 hover:underline"
              >
                Get API Key →
              </a>
            </div>
            <p className="text-xs text-gray-600 mb-2">
              {selectedProvider.freeTier} available
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                {selectedProvider.authType === 'bearer' ? 'Bearer Token' : 
                 selectedProvider.authType === 'custom' ? 'Custom Header' : 'Query Param'}
              </span>
              {selectedProvider.isOpenAICompatible && (
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                  OpenAI Compatible
                </span>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
