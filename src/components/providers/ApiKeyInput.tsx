'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, EyeOff, Key, Check, X } from 'lucide-react';
import { useChatStore } from '@/lib/store/chatStore';
import { useProviders } from '@/lib/hooks/useProviders';

export function ApiKeyInput() {
  const { selectedProvider } = useProviders();
  const { apiKey, setApiKey, error } = useChatStore();
  const [showKey, setShowKey] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [isValid, setIsValid] = useState<boolean | null>(null);

  const handleApiKeyChange = (value: string) => {
    setApiKey(value);
    setIsValid(null);
  };

  const validateApiKey = async () => {
    if (!selectedProvider || !apiKey) return;

    setIsValidating(true);
    try {
      const response = await fetch('/api/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          providerId: selectedProvider.id,
          apiKey,
        }),
      });

      const data = await response.json();
      setIsValid(data.valid);
    } catch (error) {
      setIsValid(false);
    } finally {
      setIsValidating(false);
    }
  };

  const getAuthTypeDescription = () => {
    if (!selectedProvider) return '';
    
    switch (selectedProvider.authType) {
      case 'bearer':
        return 'Enter your Bearer token (starts with sk-...)';
      case 'custom':
        return `Enter your API key for ${selectedProvider.authHeader}`;
      case 'query':
        return 'Enter your API key';
      default:
        return 'Enter your API key';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg flex items-center space-x-2">
          <Key className="h-5 w-5" />
          <span>API Key</span>
        </CardTitle>
        <CardDescription>
          {selectedProvider 
            ? getAuthTypeDescription()
            : 'Select a provider first to see API key requirements'
          }
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="relative">
            <Input
              type={showKey ? 'text' : 'password'}
              placeholder={selectedProvider ? 'Enter your API key...' : 'Select a provider first...'}
              value={apiKey}
              onChange={(e) => handleApiKeyChange(e.target.value)}
              disabled={!selectedProvider}
              className={`pr-20 ${error ? 'border-red-500' : isValid ? 'border-green-500' : ''}`}
            />
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
              {isValid !== null && (
                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${isValid ? 'bg-green-100' : 'bg-red-100'}`}>
                  {isValid ? (
                    <Check className="h-3 w-3 text-green-600" />
                  ) : (
                    <X className="h-3 w-3 text-red-600" />
                  )}
                </div>
              )}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setShowKey(!showKey)}
                className="h-8 w-8 p-0"
              >
                {showKey ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {selectedProvider && apiKey && (
            <div className="flex items-center space-x-2">
              <Button
                onClick={validateApiKey}
                disabled={isValidating || !apiKey}
                variant="outline"
                size="sm"
              >
                {isValidating ? 'Validating...' : 'Validate Key'}
              </Button>
              
              {isValid === true && (
                <span className="text-sm text-green-600">✓ Valid API key</span>
              )}
              {isValid === false && (
                <span className="text-sm text-red-600">✗ Invalid API key</span>
              )}
            </div>
          )}

          {error && (
            <div className="text-sm text-red-600 bg-red-50 p-2 rounded">
              {error}
            </div>
          )}

          {selectedProvider && (
            <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
              <strong>Security Note:</strong> Your API key is stored only in your browser's session storage 
              and is never sent to our servers except for API requests to the selected provider.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
