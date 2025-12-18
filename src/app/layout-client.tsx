'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { type ReactNode } from 'react';

export default function RootLayoutClient({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const isAdminOrDashboard = pathname.startsWith('/admin') || pathname.startsWith('/dashboard');

    if (isAdminOrDashboard) {
        return <>{children}</>;
    }
    
    return (
        <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}
