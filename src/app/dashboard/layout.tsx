'use client';
import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlusCircle, Settings, Palette } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';
import ThemeSelector from '@/components/dashboard/theme-selector';
import { dashboardThemes } from '@/lib/themes';

export default function CreatorDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { t } = useTranslation();
  const [activeTheme, setActiveTheme] = useState(dashboardThemes[0]);

  return (
    <div
      className="min-h-screen dashboard-background theme-creator"
      style={{ backgroundImage: `url(${activeTheme.imageUrl})` }}
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h1 className="text-4xl font-headline font-bold text-primary">
            {t('creator_dashboard')}
          </h1>
          <div className="flex items-center gap-2">
            <ThemeSelector currentTheme={activeTheme} onThemeChange={setActiveTheme} />
            <Button asChild variant="outline" className="bg-card/80 backdrop-blur-sm">
              <Link href="/profile/edit">
                <Settings className="mr-2" />
                Edit Profile
              </Link>
            </Button>
            <Button asChild className="bg-card/80 backdrop-blur-sm hover:bg-primary/80">
              <Link href="/create">
                <PlusCircle className="mr-2" />
                {t('create_new_sahitya')}
              </Link>
            </Button>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
