'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useSettingsStore } from '@/lib/store/settingsStore';
import { useChatStore } from '@/lib/store/chatStore';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useState } from 'react';
import { Moon, Sun, RotateCcw } from 'lucide-react';

export function SettingsPanel() {
  const { settings, updateSettings, resetSettings } = useSettingsStore();
  const { clearChat } = useChatStore();
  const { theme, setTheme } = useTheme();
  const [localSystemPrompt, setLocalSystemPrompt] = useState(settings.systemPrompt || '');

  const handleTemperatureChange = (value: number[]) => {
    updateSettings({ temperature: value[0] });
  };

  const handleMaxTokensChange = (value: number[]) => {
    updateSettings({ maxTokens: value[0] });
  };

  const handleTopPChange = (value: number[]) => {
    updateSettings({ topP: value[0] });
  };

  const handleSystemPromptChange = (value: string) => {
    setLocalSystemPrompt(value);
  };

  const saveSystemPrompt = () => {
    updateSettings({ systemPrompt: localSystemPrompt });
  };

  const handleReset = () => {
    resetSettings();
    setLocalSystemPrompt('');
  };

  const handleClearChat = () => {
    clearChat();
  };

  const toggleDarkMode = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Chat Settings</span>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="flex items-center space-x-2"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span className="text-sm">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              className="flex items-center space-x-1"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="text-sm">Reset</span>
            </Button>
          </div>
        </CardTitle>
        <CardDescription>
          Configure your chat experience and preferences
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Temperature */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="temperature" className="text-sm font-medium">
              Temperature
            </Label>
            <span className="text-sm text-gray-500">{settings.temperature}</span>
          </div>
          <Slider
            id="temperature"
            min={0}
            max={2}
            step={0.1}
            value={[settings.temperature]}
            onValueChange={handleTemperatureChange}
            className="w-full"
          />
          <p className="text-xs text-gray-500">
            Controls randomness: 0 = focused, 2 = creative
          </p>
        </div>

        {/* Max Tokens */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="maxTokens" className="text-sm font-medium">
              Max Tokens
            </Label>
            <span className="text-sm text-gray-500">{settings.maxTokens}</span>
          </div>
          <Slider
            id="maxTokens"
            min={128}
            max={4096}
            step={128}
            value={[settings.maxTokens]}
            onValueChange={handleMaxTokensChange}
            className="w-full"
          />
          <p className="text-xs text-gray-500">
            Maximum response length
          </p>
        </div>

        {/* Top P */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="topP" className="text-sm font-medium">
              Top P
            </Label>
            <span className="text-sm text-gray-500">{settings.topP}</span>
          </div>
          <Slider
            id="topP"
            min={0}
            max={1}
            step={0.05}
            value={[settings.topP || 1]}
            onValueChange={handleTopPChange}
            className="w-full"
          />
          <p className="text-xs text-gray-500">
            Controls diversity via nucleus sampling
          </p>
        </div>

        {/* System Prompt */}
        <div className="space-y-2">
          <Label htmlFor="systemPrompt" className="text-sm font-medium">
            System Prompt
          </Label>
          <Textarea
            id="systemPrompt"
            placeholder="Enter a system prompt to guide the AI's behavior..."
            value={localSystemPrompt}
            onChange={(e) => handleSystemPromptChange(e.target.value)}
            className="min-h-[80px] resize-none"
          />
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500">
              Instructions that guide the AI's responses
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={saveSystemPrompt}
              disabled={localSystemPrompt === settings.systemPrompt}
            >
              Save
            </Button>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-2 pt-4 border-t">
          <Button
            variant="outline"
            onClick={handleClearChat}
            className="w-full"
          >
            Clear Chat History
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
