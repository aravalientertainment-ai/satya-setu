'use client';

import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useLanguage, useTranslation } from '@/lib/i18n';
import { mockSahitya } from '@/lib/mock-data';
import { Edit, Trash2, ArrowUpRight, Eye, ThumbsUp, Users, PlusCircle } from 'lucide-react';
import { CreatorChart } from '@/components/dashboard/creator-chart';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Sahitya } from '@/types/sahitya';


// For now, we'll assume all mock data belongs to the current "creator"
const creatorSahitya = mockSahitya;

const stats = {
  totalViews: 45890,
  totalLikes: 12340,
  followers: 2350,
}

export default function CreatorDashboardPage() {
  const { language } = useLanguage();
  const { t } = useTranslation();
  
  const getTitle = (item: Sahitya) => item.title[language] || item.title.en;

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
       <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Followers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{stats.followers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +50 this month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Views
            </CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +15.2% from last month
            </p>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
            <ThumbsUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalLikes.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +180 from last month
            </p>
          </CardContent>
        </Card>
        <Card>
            <CardHeader className="pb-2">
                <CardDescription>Total Content</CardDescription>
                <CardTitle className="text-4xl">{creatorSahitya.length}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-xs text-muted-foreground">
                +2 since last month
                </div>
            </CardContent>
        </Card>
      </div>

       <div className="grid gap-4 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Performance Overview</CardTitle>
                    <CardDescription>Your content views over the last 30 days.</CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                    <CreatorChart />
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="px-7">
                    <CardTitle>Recent Content</CardTitle>
                    <CardDescription>Your most recently published works.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead className="hidden sm:table-cell">Type</TableHead>
                                <TableHead className="hidden sm:table-cell">Status</TableHead>
                                <TableHead className="text-right">Views</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {creatorSahitya.slice(0, 5).map(item => (
                                <TableRow key={item.id}>
                                    <TableCell>
                                        <div className="font-medium">{getTitle(item)}</div>
                                    </TableCell>
                                    <TableCell className="hidden sm:table-cell">{item.type}</TableCell>
                                    <TableCell className="hidden sm:table-cell">
                                        <Badge className="text-xs" variant={item.status === 'Published' ? 'default' : 'secondary'}>{item.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">{item.views.toLocaleString()}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
       </div>
    </div>
  );
}
