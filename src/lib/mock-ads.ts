import type { BannerAd } from '@/types/ads';

export const mockAds: BannerAd[] = [
  {
    id: 'ad-1',
    imageUrl: 'https://placehold.co/728x90/0000ff/FFFFFF/png?text=Awesome+Product',
    linkUrl: 'https://example.com/product-1',
    isActive: true,
  },
  {
    id: 'ad-2',
    imageUrl: 'https://placehold.co/728x90/ff0000/FFFFFF/png?text=Limited+Time+Offer',
    linkUrl: 'https://example.com/offer-1',
    isActive: false,
  },
];
