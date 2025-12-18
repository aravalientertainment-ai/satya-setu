'use client';

import { LanguageProvider } from '@/contexts/language-context';
import { AudioPlayerProvider } from '@/contexts/audio-player-context';
import { ThemeProvider } from '@/contexts/theme-context';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AudioPlayerProvider>{children}</AudioPlayerProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
