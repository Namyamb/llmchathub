'use client';

import { SettingsPanel } from '@/components/settings/SettingsPanel';
import { Header } from '@/components/layout/Header';

export default function SettingsPage() {
  return (
    <div className="h-screen flex flex-col">
      <Header />
      
      <div className="flex-1 flex items-center justify-center bg-background p-8">
        <div className="w-full max-w-2xl">
          <SettingsPanel />
        </div>
      </div>
    </div>
  );
}
