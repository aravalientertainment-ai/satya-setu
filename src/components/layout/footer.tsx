'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n';
import Logo from '@/components/icons/logo';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-border/40 bg-background/95">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              A modern, Indian, multilingual Sahitya (Literature) platform.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-4">
            <div>
              <p className="font-medium text-foreground">Categories</p>
              <nav className="mt-4 flex flex-col space-y-2 text-sm text-muted-foreground">
                <Link className="hover:text-foreground" href="/sahitya?type=poem">Poetry</Link>
                <Link className="hover:text-foreground" href="/sahitya?type=story">Stories</Link>
                <Link className="hover:text-foreground" href="/sahitya?type=devotional">Devotional</Link>
                <Link className="hover:text-foreground" href="/sahitya?type=regional">Regional</Link>
              </nav>
            </div>

            <div>
              <p className="font-medium text-foreground">Moods</p>
              <nav className="mt-4 flex flex-col space-y-2 text-sm text-muted-foreground">
                <Link className="hover:text-foreground" href="/sahitya?mood=veer">Veer</Link>
                <Link className="hover:text-foreground" href="/sahitya?mood=prem">Prem</Link>
                <Link className="hover:text-foreground" href="/sahitya?mood=bhakti">Bhakti</Link>
                <Link className="hover:text-foreground" href="/sahitya?mood=darshanik">Philosophical</Link>
              </nav>
            </div>

            <div>
              <p className="font-medium text-foreground">Company</p>
              <nav className="mt-4 flex flex-col space-y-2 text-sm text-muted-foreground">
                <Link className="hover:text-foreground" href="#">About</Link>
                <Link className="hover:text-foreground" href="#">Careers</Link>
                <Link className="hover:text-foreground" href="#">Press</Link>
              </nav>
            </div>
             <div>
              <p className="font-medium text-foreground">Legal</p>
              <nav className="mt-4 flex flex-col space-y-2 text-sm text-muted-foreground">
                <Link className="hover:text-foreground" href="#">Terms of Service</Link>
                <Link className="hover:text-foreground" href="#">Privacy Policy</Link>
                <Link className="hover:text-foreground" href="#">Cookie Policy</Link>
              </nav>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border/40 pt-8">
          <p className="text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} SatyaSetu. {t('copyright_free_notice')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
