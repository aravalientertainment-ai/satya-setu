'use client';
import Link from 'next/link';
import { Button } from '../ui/button';
import { Megaphone, ArrowRight } from 'lucide-react';

const ActiveEventBanner = () => {
    // In a real app, this data would be fetched from your backend/CMS
    const activeEvent = {
        title: 'Monsoon Poetry Contest',
        description: 'The rains have arrived! Share your best poems about the monsoon season and win exciting awards.',
        link: '/create'
    };

    if (!activeEvent) {
        return null;
    }

    return (
        <section className="py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground p-8 overflow-hidden">
                    <div className="absolute -top-4 -right-4 w-32 h-32 text-white/20">
                         <Megaphone className="w-full h-full" />
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-3xl font-headline font-bold">
                            {activeEvent.title}
                        </h2>
                        <p className="mt-2 max-w-2xl text-lg text-primary-foreground/90">
                            {activeEvent.description}
                        </p>
                        <Button asChild variant="secondary" className="mt-6">
                            <Link href={activeEvent.link}>
                                Participate Now <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ActiveEventBanner;
