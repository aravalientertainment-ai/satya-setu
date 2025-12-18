'use client';
import Link from 'next/link';
import Image from 'next/image';
import { mockAds } from '@/lib/mock-ads';
import { Card } from '../ui/card';

const BannerAd = () => {
    // In a real app, you might fetch this from an API
    // and might have logic to rotate ads.
    const activeAd = mockAds.find(ad => ad.isActive);

    if (!activeAd) {
        return null;
    }

    return (
        <section className="py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <Card className="overflow-hidden">
                    <Link href={activeAd.linkUrl} target="_blank" rel="noopener noreferrer sponsored">
                        <div className="relative aspect-[8/1] w-full">
                            <Image
                                src={activeAd.imageUrl}
                                alt="Sponsored Banner"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </Link>
                </Card>
            </div>
        </section>
    );
};

export default BannerAd;
