'use client';

import { useLanguage, useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';

const LanguageToggle = () => {
  const { toggleLanguage } = useLanguage();
  const { t } = useTranslation();

  return (
    <Button variant="ghost" onClick={toggleLanguage} className="font-headline">
      {t('language_toggle')}
    </Button>
  );
};

export default LanguageToggle;
