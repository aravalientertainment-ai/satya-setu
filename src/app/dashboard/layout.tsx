'use client';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import Logo from '@/components/icons/logo';
import { Button } from '@/components/ui/button';
import { Home, LineChart, BookCopy, User, Settings, PlusCircle, Shield, DollarSign, MessageSquare } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import SmartSearchBar from '@/components/shared/smart-search-bar';
import { useState, useEffect } from 'react';
import ThemeSelector from '@/components/dashboard/theme-selector';
import { dashboardThemes, type DashboardTheme } from '@/lib/themes';
import { cn } from '@/lib/utils';

// Let's assume a mock user for now
const mockUserId = "1";

export default function CreatorDashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [currentTheme, setCurrentTheme] = useState<DashboardTheme>(dashboardThemes[0]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const savedThemeName = localStorage.getItem('dashboard-theme');
    const savedTheme = dashboardThemes.find(t => t.name === savedThemeName) || dashboardThemes[0];
    setCurrentTheme(savedTheme);
  }, []);

  const handleThemeChange = (theme: DashboardTheme) => {
    setCurrentTheme(theme);
    localStorage.setItem('dashboard-theme', theme.name);
  };
  
  const backgroundStyle = isMounted && currentTheme.imageUrl ? { backgroundImage: `url(${currentTheme.imageUrl})` } : {};

  const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/dashboard/content', label: 'Content', icon: BookCopy },
    { href: '/dashboard/analytics', label: 'Analytics', icon: LineChart },
    { href: '/dashboard/comments', label: 'Comments', icon: MessageSquare },
    { href: '/dashboard/monetization', label: 'Monetization', icon: DollarSign },
    { href: '/profile/edit', label: 'Settings', icon: Settings },
  ];

  return (
    <div className={cn("flex min-h-screen w-full flex-col bg-muted/40 dashboard-background")} style={backgroundStyle}>
        <SidebarProvider>
            <Sidebar className="border-r border-border/20 bg-background/80 backdrop-blur-sm">
                <SidebarHeader className="border-b border-border/20">
                    <Logo />
                </SidebarHeader>
                <SidebarContent>
                    <SidebarMenu>
                         <SidebarMenuItem>
                            <Link href="/create">
                                <SidebarMenuButton variant="primary" className="w-full justify-center">
                                    <PlusCircle/>
                                    <span>Create</span>
                                </SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                        {menuItems.map((item) => (
                            <SidebarMenuItem key={item.href}>
                                <Link href={item.href}>
                                    <SidebarMenuButton
                                        isActive={pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))}
                                        tooltip={item.label}
                                        className="bg-transparent hover:bg-white/10 data-[active=true]:bg-primary/80 data-[active=true]:text-primary-foreground"
                                    >
                                        <item.icon />
                                        <span>{item.label}</span>
                                    </SidebarMenuButton>
                                </Link>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarContent>
                <SidebarFooter>
                    <Link href="/">
                         <SidebarMenuButton tooltip="Back to site" className="bg-transparent hover:bg-white/10">
                            <Home />
                            <span>Back to site</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarFooter>
            </Sidebar>
            <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
                 <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border/20 bg-background/50 backdrop-blur-sm px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
                    <SidebarTrigger className="sm:hidden" />
                    <div className="relative flex-1 md:grow-0">
                        <SmartSearchBar />
                    </div>
                    <div className="flex items-center gap-2 ml-auto">
                        <ThemeSelector currentTheme={currentTheme} onThemeChange={handleThemeChange} />
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                variant="outline"
                                size="icon"
                                className="overflow-hidden rounded-full bg-card/80 backdrop-blur-sm"
                                >
                                <Avatar>
                                    <AvatarImage src="https://picsum.photos/seed/creator-avatar/100/100" alt="Creator Avatar" data-ai-hint="creator avatar" />
                                    <AvatarFallback>C</AvatarFallback>
                                </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem asChild>
                                    <Link href={`/authors/${mockUserId}`}>
                                        <User className="mr-2 h-4 w-4"/>
                                        <span>Public Profile</span>
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link href="/profile/edit">
                                        <Settings className="mr-2 h-4 w-4"/>
                                        <span>Settings</span>
                                    </Link>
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
                </header>
                <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
                    {children}
                </main>
            </div>
        </SidebarProvider>
    </div>
  );
}
