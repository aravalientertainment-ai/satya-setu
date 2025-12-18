'use client';

import Link from 'next/link';
import { useTranslation } from '@/lib/i18n';
import Logo from '@/components/icons/logo';

const AppStoreButton = () => (
    <a href="#" className="inline-block">
        <svg viewBox="0 0 120 40" width="120" height="40" className="rounded-lg">
            <rect width="120" height="40" rx="5" fill="black" />
            <g fill="white">
                <path d="M12.9,20.9c0-2.4,1.8-4.3,4.4-4.3c2.6,0,4.4,1.8,4.4,4.3c0,2.4-1.8,4.3-4.4,4.3C14.7,25.2,12.9,23.3,12.9,20.9z M20.5,20.9c0-1.7-1.2-2.9-3.2-2.9c-2,0-3.2,1.3-3.2,2.9c0,1.7,1.2,2.9,3.2,2.9C19.3,23.8,20.5,22.6,20.5,20.9z M24.3,16.8h1.2l2.6,4.6l2.6-4.6h1.2v8.2h-1.2v-5.2l-2.1,3.8h-0.9l-2.1-3.8v5.2h-1.2V16.8z M35,16.8h4.5v1.1H36.2v2.4h3.1v1.1h-3.1v2.5h3.4v1.1H35V16.8z M44.6,22.5c0-1.4,0.9-2.2,2.3-2.2c1.4,0,2.3,0.8,2.3,2.2v2.5h-1.2v-2.5c0-0.8-0.5-1.2-1.1-1.2c-0.6,0-1.1,0.4-1.1,1.2v2.5h-1.2V22.5z M40.1,20.9c0-2.4,1.8-4.3,4.4-4.3c1.5,0,2.7,0.6,3.5,1.5l-0.8,0.7c-0.7-0.7-1.6-1.1-2.7-1.1c-2,0-3.2,1.3-3.2,2.9c0,1.7,1.2,2.9,3.2,2.9c1.1,0,2-0.4,2.7-1.1l0.8,0.7c-0.8,0.9-2,1.5-3.5,1.5C41.9,25.2,40.1,23.3,40.1,20.9z" />
                <text x="50" y="24" fontSize="6" fontWeight="bold">Download on the</text>
                <text x="50" y="32" fontSize="9" fontWeight="bold">App Store</text>
            </g>
        </svg>
    </a>
);

const PlayStoreButton = () => (
     <a href="#" className="inline-block">
        <svg viewBox="0 0 120 40" width="120" height="40" className="rounded-lg">
            <rect width="120" height="40" rx="5" fill="black" />
            <g fill="white">
                 <path d="M14.5 16.5 L22.5 20.5 L14.5 24.5 Z" />
                <path d="M23 20.7 L26.9 18.6 L25 16.5 L23 20.7 Z" />
                <path d="M23 20.7 L25 24.5 L26.9 22.4 L23 20.7 Z" />
                <path d="M13.5 15.5 L24.8 20.8 L13.5 25.5 L13.5 15.5 Z" fillOpacity="0.5"/>
            </g>
             <g fill="white">
                <text x="40" y="18" fontSize="6" fontWeight="bold">GET IT ON</text>
                <text x="40" y="30" fontSize="12" fontWeight="bold">Google Play</text>
            </g>
        </svg>
    </a>
);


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
             <div className="mt-6 space-y-2">
                <p className="font-medium text-foreground">Get the App</p>
                <div className="flex flex-col sm:flex-row gap-2">
                    <AppStoreButton />
                    <PlayStoreButton />
                </div>
            </div>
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

        <div className="mt-8 border-t border-border/40 pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} SatyaSetu. {t('copyright_free_notice')}
          </p>
           <p className="mt-2 text-xs text-muted-foreground">
            Managed by HS Meena, Deeg (Rajasthan)
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
