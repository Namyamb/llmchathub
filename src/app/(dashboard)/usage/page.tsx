'use client';

import { UsageTracker } from '@/components/usage/UsageTracker';
import { Header } from '@/components/layout/Header';

export default function UsagePage() {
  return (
    <div className="h-screen flex flex-col">
      <Header />
      
      <div className="flex-1 flex items-center justify-center bg-background p-8">
        <div className="w-full max-w-2xl">
          <UsageTracker />
        </div>
      </div>
    </div>
  );
}
