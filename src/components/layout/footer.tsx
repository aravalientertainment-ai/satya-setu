'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n';
import Logo from '@/components/icons/logo';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-border/40">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <Logo />
        <p className="text-center text-sm text-muted-foreground sm:text-left">
          {t('copyright_free_notice')}
        </p>
        <div className="flex items-center gap-4">
          <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">
            {t('about')}
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
