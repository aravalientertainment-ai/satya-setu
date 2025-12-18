import { mockSahitya } from '@/lib/mock-data';
import SahityaDetailClient from '@/components/sahitya/sahitya-detail-client';

type Props = {
  params: { id: string };
};

// This can be a server component
export default async function SahityaDetailPage({ params }: Props) {
  // In a real app, you would fetch this data from a database
  const sahitya = mockSahitya.find(item => item.id === params.id);

  if (!sahitya) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold">Sahitya not found.</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <SahityaDetailClient sahitya={sahitya} />
    </div>
  );
}

// Generate static pages for each piece of sahitya
export async function generateStaticParams() {
  return mockSahitya.map(item => ({
    id: item.id,
  }));
}
