'use client';
import Link from 'next/link';
import { Button } from '../ui/button';
import { useTranslation } from '@/lib/i18n';

const CtaSection = () => {
    const { t } = useTranslation();
    return (
        <section className="py-12 md:py-20 my-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center bg-primary/10 rounded-lg p-10">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">
                    Join Our Community of Writers
                </h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
                    Share your stories, poems, and thoughts with a vibrant community of literature lovers. 
                    Start writing today and let your voice be heard.
                </p>
                <Button asChild size="lg" className="mt-8">
                    <Link href="/create">
                        {t('write')}
                    </Link>
                </Button>
            </div>
        </section>
    );
}

export default CtaSection;
