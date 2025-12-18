import Image from 'next/image';
import { mockSahitya } from '@/lib/mock-data';
import SahityaCard from '@/components/sahitya/sahitya-card';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, ThumbsUp, UserPlus } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { notFound } from 'next/navigation';
import type { Author } from '@/types/sahitya';

type Props = {
  params: { id: string };
};

export default async function AuthorProfilePage({ params }: Props) {
  const authorId = params.id;
  // In a real app, you might fetch author details separately
  const author = Array.from(new Map(mockSahitya.map(s => [s.author.id, s.author])).values()).find(a => a.id === authorId);
  
  if (!author) {
    notFound();
  }

  const authorWorks = mockSahitya.filter(s => s.author.id === authorId);
  
  return <AuthorProfile author={author} authorWorks={authorWorks} />;
}


function AuthorProfile({ author, authorWorks }: { author: Author, authorWorks: any[] }) {
  const totalViews = authorWorks.reduce((sum, work) => sum + work.views, 0);
  const totalLikes = authorWorks.reduce((sum, work) => sum + work.likes, 0);
  // Mock followers for now
  const followers = Math.floor(totalLikes / 5);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Card className="overflow-hidden mb-12">
        <div className="h-48 bg-primary/20 relative">
             <Image src="https://picsum.photos/seed/author-bg/1200/400" alt="Author background" layout="fill" objectFit="cover" data-ai-hint="abstract background" />
             <div className="absolute inset-0 bg-black/30" />
        </div>
        <CardContent className="p-6 relative">
            <div className="-mt-24 flex flex-col md:flex-row items-center md:items-end md:gap-6">
                <Avatar className="h-36 w-36 border-4 border-background bg-background">
                    <AvatarImage src={author.avatarUrl} alt={author.name} />
                    <AvatarFallback className="text-5xl">{author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="text-center md:text-left mt-4 md:mt-0">
                    <h1 className="text-4xl font-headline font-bold text-primary">{author.name}</h1>
                    <p className="text-muted-foreground mt-1 font-semibold">{author.role}</p>
                </div>
                 <Button className="mt-4 md:ml-auto">
                    <UserPlus className="mr-2" /> Follow
                </Button>
            </div>
            
             <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-primary" />
                    <span className="font-bold text-foreground">{totalViews.toLocaleString()}</span> Total Views
                </div>
                <div className="flex items-center gap-2">
                    <ThumbsUp className="h-4 w-4 text-primary" />
                    <span className="font-bold text-foreground">{totalLikes.toLocaleString()}</span> Total Likes
                </div>
                 <div className="flex items-center gap-2">
                    <UserPlus className="h-4 w-4 text-primary" />
                    <span className="font-bold text-foreground">{followers.toLocaleString()}</span> Followers
                </div>
            </div>
        </CardContent>
      </Card>
      
      <div>
        <h2 className="text-3xl font-headline font-bold mb-6 text-primary">Works by {author.name}</h2>
        {authorWorks.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {authorWorks.map(sahitya => (
                    <SahityaCard key={sahitya.id} sahitya={sahitya} />
                ))}
            </div>
        ) : (
            <Card className="flex items-center justify-center h-48">
                <p className="text-muted-foreground">No works found for this author yet.</p>
            </Card>
        )}
      </div>
    </div>
  );
}


export async function generateStaticParams() {
    const authorIds = Array.from(new Set(mockSahitya.map(s => s.author.id)));
    return authorIds.map(id => ({
      id: id,
    }));
  }
