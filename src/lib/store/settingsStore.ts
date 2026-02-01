import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ChatSettings } from '@/types';

interface SettingsStore {
  settings: ChatSettings;
  autoSave: boolean;
  
  updateSettings: (settings: Partial<ChatSettings>) => void;
  resetSettings: () => void;
  toggleAutoSave: () => void;
}

const defaultSettings: ChatSettings = {
  temperature: 0.7,
  maxTokens: 1024,
  systemPrompt: '',
  topP: 1,
};

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      autoSave: true,

      updateSettings: (newSettings) => 
        set((state) => ({ 
          settings: { ...state.settings, ...newSettings } 
        })),

      resetSettings: () => 
        set({ settings: defaultSettings }),

      toggleAutoSave: () => 
        set((state) => ({ autoSave: !state.autoSave })),
    }),
    {
      name: 'settings-store',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
