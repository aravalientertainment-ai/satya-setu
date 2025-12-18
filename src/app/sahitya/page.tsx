'use client';
import FeaturedSahitya from "@/components/homepage/featured-sahitya";
import SahityaCard from "@/components/sahitya/sahitya-card";
import { useTranslation } from "@/lib/i18n";
import { mockSahitya } from "@/lib/mock-data";
import type { Mood } from "@/types/sahitya";
import { useSearchParams } from "next/navigation";

export default function SahityaPage() {
    const { t } = useTranslation();
    const searchParams = useSearchParams();
    const moodQuery = searchParams.get('mood');

    const filteredSahitya = moodQuery 
        ? mockSahitya.filter(s => s.moods.some(m => m.toLowerCase() === moodQuery.toLowerCase()))
        : mockSahitya;

    const pageTitle = moodQuery 
        ? `${moodQuery.charAt(0).toUpperCase() + moodQuery.slice(1)} ${t('sahitya')}` 
        : t('sahitya');


    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-4xl font-headline font-bold text-primary mb-8">
                {pageTitle}
            </h1>
            {filteredSahitya.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                    {filteredSahitya.map(sahitya => (
                        <SahityaCard key={sahitya.id} sahitya={sahitya} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <p className="text-muted-foreground">No literature found for this mood.</p>
                </div>
            )}
        </div>
    );
}
