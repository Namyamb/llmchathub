'use client';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useModels } from '@/lib/hooks/useModels';
import { useChatStore } from '@/lib/store/chatStore';
import { Loader2, Brain } from 'lucide-react';

export function ModelSelector() {
  const { models, isLoading, fetchModels } = useModels();
  const { selectedModel, setSelectedModel, selectedProvider, apiKey } = useChatStore();

  const handleModelSelect = (modelId: string) => {
    setSelectedModel(modelId);
  };

  const handleRefreshModels = () => {
    if (selectedProvider && apiKey) {
      fetchModels();
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg flex items-center space-x-2">
          <Brain className="h-5 w-5" />
          <span>Model Selection</span>
        </CardTitle>
        <CardDescription>
          {selectedProvider && apiKey 
            ? 'Available models for your API key'
            : 'Select a provider and enter API key to see available models'
          }
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin mr-2" />
            <span>Loading models...</span>
          </div>
        ) : models.length > 0 ? (
          <div className="space-y-4">
            <Select
              value={selectedModel || ''}
              onValueChange={handleModelSelect}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a model...">
                  {selectedModel ? (
                    <div className="flex flex-col items-start">
                      <span>{models.find(m => m.id === selectedModel)?.name || selectedModel}</span>
                      {models.find(m => m.id === selectedModel)?.contextWindow && (
                        <span className="text-xs text-gray-500">
                          Context: {models.find(m => m.id === selectedModel)?.contextWindow?.toLocaleString()} tokens
                        </span>
                      )}
                    </div>
                  ) : (
                    'Select a model...'
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {models.map((model) => (
                  <SelectItem key={model.id} value={model.id}>
                    <div className="flex flex-col items-start">
                      <span className="font-medium">{model.name}</span>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        {model.contextWindow && (
                          <span>Context: {model.contextWindow.toLocaleString()} tokens</span>
                        )}
                        {model.capabilities && (
                          <span>• {model.capabilities.join(', ')}</span>
                        )}
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {selectedModel && models.find(m => m.id === selectedModel) && (
              <div className="p-3 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-sm mb-2">Model Details</h4>
                <div className="space-y-1 text-xs text-gray-600">
                  <div><strong>Name:</strong> {models.find(m => m.id === selectedModel)?.name}</div>
                  {models.find(m => m.id === selectedModel)?.contextWindow && (
                    <div><strong>Context Window:</strong> {models.find(m => m.id === selectedModel)?.contextWindow?.toLocaleString()} tokens</div>
                  )}
                  {models.find(m => m.id === selectedModel)?.capabilities && (
                    <div><strong>Capabilities:</strong> {models.find(m => m.id === selectedModel)?.capabilities?.join(', ')}</div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : selectedProvider && apiKey ? (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">No models found</p>
            <button
              onClick={handleRefreshModels}
              className="text-blue-600 hover:underline text-sm"
            >
              Refresh models
            </button>
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p>Select a provider and enter your API key to see available models</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
