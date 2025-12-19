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
  SidebarInset,
} from '@/components/ui/sidebar';
import Logo from '@/components/icons/logo';
import { Button } from '@/components/ui/button';
import { Home, Shield, BookCopy, Users, LayoutDashboard, Megaphone, Settings, BarChart, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import Header from '@/components/layout/header';


export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/content', label: 'Content', icon: BookCopy },
    { href: '/admin/users', label: 'Users', icon: Users },
    { href: '/admin/ads', label: 'Ads', icon: Megaphone },
    { href: '/admin/surveys', label: 'Surveys', icon: BarChart },
    { href: '/admin/events', label: 'Events', icon: Calendar },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
      <div className="flex min-h-screen w-full flex-col bg-muted/40">
        <SidebarProvider>
            <Sidebar>
                <SidebarHeader>
                    <Logo />
                </SidebarHeader>
                <SidebarContent>
                    <SidebarMenu>
                        {menuItems.map((item) => (
                            <SidebarMenuItem key={item.href}>
                                <Link href={item.href}>
                                    <SidebarMenuButton
                                        isActive={pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href))}
                                        tooltip={item.label}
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
                        <Button variant="link" className="w-full justify-start">
                            <Home className="mr-2" />
                            Back to Site
                        </Button>
                    </Link>
                </SidebarFooter>
            </Sidebar>
            <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
                 <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
                    <SidebarTrigger className="sm:hidden" />
                    <h1 className="font-headline text-2xl font-bold text-primary">Admin Panel</h1>
                </header>
                <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
                    {children}
                </main>
            </div>
        </SidebarProvider>
    </div>
  );
}
