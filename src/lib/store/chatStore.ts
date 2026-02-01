import { create } from 'zustand';
import { ChatState } from '@/types/chat.types';
import { ChatMessage, ChatSettings, Model } from '@/types/provider.types';

interface ChatStore extends ChatState {
  // Actions
  setSelectedProvider: (provider: string | null) => void;
  setApiKey: (apiKey: string) => void;
  setSelectedModel: (model: string | null) => void;
  setAvailableModels: (models: string[]) => void;
  setModels: (models: Model[]) => void;
  addMessage: (message: ChatMessage) => void;
  updateLastMessage: (content: string) => void;
  setStreaming: (streaming: boolean) => void;
  setIsLoadingModels: (loading: boolean) => void;
  setLoadingModels: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSettings: (settings: ChatSettings) => void;
  clearChat: () => void;
}

const defaultSettings: ChatSettings = {
  temperature: 0.7,
  maxTokens: 2048,
  systemPrompt: '',
  topP: 1,
};

export const useChatStore = create<ChatStore>((set, get) => ({
  // Initial state
  selectedProvider: null,
  apiKey: '',
  availableModels: [],
  selectedModel: null,
  messages: [],
  isStreaming: false,
  isLoadingModels: false,
  error: null,
  settings: defaultSettings,

  // Actions
  setSelectedProvider: (provider) => set({ selectedProvider: provider }),
  
  setApiKey: (apiKey) => set({ apiKey }),
  
  setSelectedModel: (model) => set({ selectedModel: model }),
  
  setAvailableModels: (models) => set({ availableModels: models }),
  
  setModels: (models) => set((state) => ({
    availableModels: models.map(m => m.id)
  })),
  
  addMessage: (message) => set((state) => ({
    messages: [...state.messages, message]
  })),
  
  updateLastMessage: (content) => set((state) => {
    const messages = [...state.messages];
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && lastMessage.role === 'assistant') {
      lastMessage.content = content;
    }
    return { messages };
  }),
  
  setStreaming: (isStreaming) => set({ isStreaming }),
  
  setIsLoadingModels: (isLoadingModels) => set({ isLoadingModels }),
  
  setLoadingModels: (isLoadingModels) => set({ isLoadingModels }),
  
  setError: (error) => set({ error }),
  
  setSettings: (settings) => set({ settings }),
  
  clearChat: () => set({ messages: [] }),
}));