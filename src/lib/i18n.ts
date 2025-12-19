'use client';

import { useContext } from 'react';
import type { Language } from '@/types/sahitya';
import en from '@/locales/en.json';
import hi from '@/locales/hi.json';
import fr from '@/locales/fr.json';
import es from '@/locales/es.json';
import de from '@/locales/de.json';
import { LanguageContext } from '@/contexts/language-context';

type Translations = typeof en;

// HOOKS
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

const translations: Record<string, Translations> = { en, hi, fr, es, de };

export function useTranslation() {
  const { language } = useLanguage();

  const t = (key: keyof Translations): string => {
    return (translations[language] && translations[language][key]) || translations['en'][key] || key;
  };

  return { t, language };
}
