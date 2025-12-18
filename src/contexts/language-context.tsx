'use client';

import type { ReactNode } from 'react';
import { createContext, useState } from 'react';
import type { Language } from '@/types/sahitya';

// TYPES
export type LanguageContextType = {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
};

// CONTEXT
export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// PROVIDER
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('hi');

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'hi' ? 'en' : 'hi'));
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
