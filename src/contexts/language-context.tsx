'use client';

import type { ReactNode } from 'react';
import { createContext, useState, useEffect } from 'react';
import type { Language } from '@/types/sahitya';

// TYPES
export type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  supportedLanguages: Language[];
};

// CONTEXT
export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// PROVIDER
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en'); // Default to English
  const supportedLanguages: Language[] = ['en', 'hi', 'fr', 'es', 'de'];

  useEffect(() => {
    // This code runs only on the client
    const browserLang = navigator.language.split('-')[0] as Language;
    if (supportedLanguages.includes(browserLang)) {
      setLanguage(browserLang);
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, supportedLanguages }}>
      {children}
    </LanguageContext.Provider>
  );
}
