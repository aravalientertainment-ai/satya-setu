'use client';
import Link from 'next/link';
import { mockSahitya } from '@/lib/mock-data';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import type { Author } from '@/types/sahitya';

export default function AllAuthorsPage() {
  const authors: Author[] = Array.from(new Map(mockSahitya.map(s => [s.author.id, s.author])).values());

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-headline font-bold text-primary mb-8">
        All Authors
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {authors.map(author => (
          <Link key={author.id} href={`/authors/${author.id}`} className="group">
            <Card className="p-6 text-center hover:bg-primary/5 transition-all duration-300">
                <Avatar className="h-32 w-32 mx-auto border-4 border-transparent group-hover:border-primary transition-all duration-300">
                    <AvatarImage src={author.avatarUrl} alt={author.name} />
                    <AvatarFallback className="text-5xl">{author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h3 className="mt-4 font-headline text-xl font-bold">{author.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{author.role}</p>
                 <p className="mt-2 text-xs text-primary/80 group-hover:underline">View Profile</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
