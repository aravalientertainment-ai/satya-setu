'use client';

import { useLanguage } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Globe } from 'lucide-react';
import type { Language } from '@/types/sahitya';

const languageNames: Record<string, string> = {
    en: 'English',
    hi: 'हिन्दी',
    fr: 'Français',
    es: 'Español',
    de: 'Deutsch',
};

const LanguageToggle = () => {
  const { language, setLanguage, supportedLanguages } = useLanguage();

  return (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
                <Globe className="h-5 w-5" />
                <span className="sr-only">Change language</span>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
            {supportedLanguages.map(lang => (
                 <DropdownMenuItem 
                    key={lang} 
                    onSelect={() => setLanguage(lang)}
                    className={language === lang ? 'bg-accent' : ''}
                >
                    {languageNames[lang] || lang}
                </DropdownMenuItem>
            ))}
        </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageToggle;
