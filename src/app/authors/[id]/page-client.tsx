'use client';

import { useState } from 'react';
import Image from 'next/image';
import SahityaCard from '@/components/sahitya/sahitya-card';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, ThumbsUp, UserPlus, Check, MessageSquare, CheckBadge } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Author, Sahitya } from '@/types/sahitya';

export default function AuthorProfileClient({ author, authorWorks }: { author: Author, authorWorks: Sahitya[] }) {
  const [isFollowing, setIsFollowing] = useState(false);

  const totalViews = authorWorks.reduce((sum, work) => sum + work.views, 0);
  const totalLikes = authorWorks.reduce((sum, work) => sum + work.likes, 0);
  
  // Mock followers, but make it reactive to the follow button
  const baseFollowers = Math.floor(totalLikes / 5);
  const followers = isFollowing ? baseFollowers + 1 : baseFollowers;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {/* Left Column - Avatar */}
        <div className="md:col-span-1">
          <div className="sticky top-24">
            <Card>
              <CardContent className="p-6">
                <Avatar className="h-full w-full aspect-square border-4 border-background bg-background rounded-lg">
                    <AvatarImage src={author.avatarUrl} alt={author.name} className="rounded-md" />
                    <AvatarFallback className="text-5xl rounded-md">{author.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Column - Details & Works */}
        <div className="md:col-span-2">
          {/* Author Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-4xl font-headline font-bold text-primary">{author.name}</h1>
                {author.isVerified && <CheckBadge className="h-8 w-8 text-blue-500" />}
              </div>
              <p className="text-muted-foreground mt-1 font-semibold text-lg">{author.role}</p>
            </div>
            <div className="flex gap-2">
                <Button size="lg" variant={isFollowing ? 'outline' : 'default'} onClick={() => setIsFollowing(!isFollowing)}>
                    {isFollowing ? <Check className="mr-2" /> : <UserPlus className="mr-2" />}
                    {isFollowing ? 'Following' : 'Follow'}
                </Button>
                <Button size="lg" variant="secondary">
                    <MessageSquare className="mr-2" />
                    Message
                </Button>
            </div>
          </div>

          {/* Stats */}
          <Card className="mb-8">
            <CardContent className="p-4 flex flex-wrap justify-around gap-4 text-sm text-muted-foreground">
                <div className="flex flex-col items-center gap-1">
                    <span className="font-bold text-lg text-foreground">{totalViews.toLocaleString()}</span>
                    <span className="flex items-center gap-1 text-xs"><Eye className="h-4 w-4 text-primary" /> Total Views</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                    <span className="font-bold text-lg text-foreground">{totalLikes.toLocaleString()}</span>
                    <span className="flex items-center gap-1 text-xs"><ThumbsUp className="h-4 w-4 text-primary" /> Total Likes</span>
                </div>
                 <div className="flex flex-col items-center gap-1">
                    <span className="font-bold text-lg text-foreground">{followers.toLocaleString()}</span>
                    <span className="flex items-center gap-1 text-xs"><UserPlus className="h-4 w-4 text-primary" /> Followers</span>
                </div>
            </CardContent>
          </Card>
      
          {/* Works Section */}
          <div>
            <h2 className="text-3xl font-headline font-bold mb-6 text-primary">Works by {author.name}</h2>
            {authorWorks.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
      </div>
    </div>
  );
}
