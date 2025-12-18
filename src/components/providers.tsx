'use client';

import { LanguageProvider } from '@/contexts/language-context';
import { AudioPlayerProvider } from '@/contexts/audio-player-context';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <AudioPlayerProvider>{children}</AudioPlayerProvider>
    </LanguageProvider>
  );
}
