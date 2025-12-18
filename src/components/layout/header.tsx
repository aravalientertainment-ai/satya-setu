'use client';

import Link from 'next/link';
import { Menu, User, Shield, ChevronDown } from 'lucide-react';
import Logo from '@/components/icons/logo';
import LanguageToggle from '@/components/shared/language-toggle';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
} from '@/components/ui/dropdown-menu';
import { moods } from '@/lib/moods';
import type { SahityaType } from '@/types/sahitya';

const sahityaTypes: SahityaType[] = ['Poem', 'Story', 'Article', 'Essay', 'Novel', 'Devotional', 'Regional'];


const NavLinks = ({ className }: { className?: string }) => {
  const { t, language } = useTranslation();
  
  const mainLinks = [
    { href: '/', label: t('home') },
    { href: '/sahitya', label: t('sahitya') },
  ];

  return (
    <nav className={cn('flex items-center gap-4 lg:gap-6', className)}>
      {mainLinks.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground font-headline"
        >
          {label}
        </Link>
      ))}
       <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center text-sm font-medium text-foreground/70 transition-colors hover:text-foreground font-headline">
          {t('mood')} <ChevronDown className="ml-1 h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {moods.map((mood) => (
            <DropdownMenuItem key={mood.name} asChild>
                {/* Update this link later */}
                <Link href={`/sahitya?mood=${mood.name.toLowerCase()}`}>{mood.translation[language]}</Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center text-sm font-medium text-foreground/70 transition-colors hover:text-foreground font-headline">
           {t('categories')} <ChevronDown className="ml-1 h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            {sahityaTypes.map(type => (
                <DropdownMenuItem key={type} asChild>
                    {/* Update this link later */}
                    <Link href={`/sahitya?type=${type.toLowerCase()}`}>{type}</Link>
                </DropdownMenuItem>
            ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <Link
        href="/create"
        className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground font-headline"
      >
        {t('write')}
      </Link>
    </nav>
  );
};

const Header = () => {
  const isMobile = useIsMobile();
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
            {isMobile ? (
            <Sheet>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col p-6">
                    <Logo />
                    <NavLinks className="mt-8 flex-col items-start gap-6" />
                </div>
                </SheetContent>
            </Sheet>
            ) : (
            <Logo />
            )}
        </div>
        
        {!isMobile && <NavLinks />}

        <div className="flex items-center gap-2">
          <LanguageToggle />
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
                <span className="sr-only">{t('profile')}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard">Creator Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>{t('profile')}</DropdownMenuItem>
              <DropdownMenuItem>Logout</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/admin">
                  <Shield className="mr-2 h-4 w-4" />
                  Admin Panel
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;
