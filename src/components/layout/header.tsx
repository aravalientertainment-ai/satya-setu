'use client';

import Link from 'next/link';
import { Menu, User, Shield, ChevronDown, BookHeart, Drama, ScrollText, Smile, Search, Sun, Moon } from 'lucide-react';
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
import SmartSearchBar from '../shared/smart-search-bar';
import { useTheme } from '@/contexts/theme-context';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';


const sahityaTypes: SahityaType[] = ['Poem', 'Story', 'Article', 'Essay', 'Novel', 'Devotional', 'Regional', 'Lyrics'];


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

      {/* Moods Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center text-sm font-medium text-foreground/70 transition-colors hover:text-foreground font-headline">
           <Smile className="mr-2 h-4 w-4" /> {t('mood')} <ChevronDown className="ml-1 h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {moods.map((mood) => {
            const Icon = mood.icon;
            return (
              <DropdownMenuItem key={mood.name} asChild>
                <Link href={`/sahitya?mood=${mood.name.toLowerCase()}`}>
                  <Icon className="mr-2 h-4 w-4" />
                  {mood.translation[language] || mood.translation.en}
                </Link>
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Sanatan Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center text-sm font-medium text-foreground/70 transition-colors hover:text-foreground font-headline">
           <BookHeart className="mr-2 h-4 w-4" /> Sanatan <ChevronDown className="ml-1 h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem asChild>
            <Link href={`/sahitya?type=devotional`}>Devotional</Link>
          </DropdownMenuItem>
           <DropdownMenuItem asChild>
            <Link href={`/sahitya?mood=darshanik`}>Philosophical</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Stories Dropdown */}
       <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center text-sm font-medium text-foreground/70 transition-colors hover:text-foreground fontheadline">
           <Drama className="mr-2 h-4 w-4" /> Stories <ChevronDown className="ml-1 h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem asChild>
            <Link href={`/sahitya?type=story`}>Story</Link>
          </DropdownMenuItem>
           <DropdownMenuItem asChild>
            <Link href={`/sahitya?type=novel`}>Novel</Link>
          </DropdownMenuItem>
           <DropdownMenuItem asChild>
            <Link href={`/sahitya?type=essay`}>Essay</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

       {/* Poetry Dropdown */}
       <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center text-sm font-medium text-foreground/70 transition-colors hover:text-foreground font-headline">
           <ScrollText className="mr-2 h-4 w-4" /> Poetry <ChevronDown className="ml-1 h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem asChild>
            <Link href={`/sahitya?type=poem`}>Poem</Link>
          </DropdownMenuItem>
           <DropdownMenuItem asChild>
            <Link href={`/sahitya?type=regional`}>Regional</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      
      {/* Lyrics Dropdown */}
       <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center text-sm font-medium text-foreground/70 transition-colors hover:text-foreground font-headline">
           <ScrollText className="mr-2 h-4 w-4" /> Lyrics <ChevronDown className="ml-1 h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem asChild>
            <Link href={`/sahitya?type=lyrics`}>Lyrics</Link>
          </DropdownMenuItem>
           <DropdownMenuItem asChild>
            <Link href={`/sahitya?type=regional`}>Regional</Link>
          </DropdownMenuItem>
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
  const { theme, setTheme } = useTheme();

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
                    <div className="mt-6">
                        <SmartSearchBar />
                    </div>
                    <NavLinks className="mt-8 flex-col items-start gap-6" />
                </div>
                </SheetContent>
            </Sheet>
            ) : (
            <Logo />
            )}
            <div className="hidden lg:flex">
              <NavLinks />
            </div>
        </div>
        
        <div className="hidden lg:flex flex-1 justify-center px-8">
          <div className="w-full max-w-md">
            <SmartSearchBar />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="lg:hidden">
              <SmartSearchBar />
          </div>
          <LanguageToggle />
          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                    <AvatarImage src="https://picsum.photos/seed/user-avatar/100/100" alt="User avatar" data-ai-hint="user avatar" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard">Creator Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/profile/edit">Profile</Link>
              </DropdownMenuItem>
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
