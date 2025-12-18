'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Users, FileCheck, ThumbsUp, Eye } from 'lucide-react';
import { CreatorChart } from '@/components/dashboard/creator-chart';
import { mockSahitya } from '@/lib/mock-data';

export default function AnalyticsPage() {

    const sahityaItems = mockSahitya;
    const totalCreators = new Set(sahityaItems.map(item => item.author.id)).size;
    const adsEnabledCount = sahityaItems.filter(item => item.enableAds).length;

    const stats = {
        totalPublished: sahityaItems.filter(item => item.status === 'Published').length,
        totalCreators: totalCreators,
        totalViews: 45890,
        totalLikes: 12340,
        followers: 2350,
        adsEnabled: adsEnabledCount,
        pendingApprovals: sahityaItems.filter(item => item.status === 'Draft' || item.status === 'Under Review').length,
    };

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Analytics</CardTitle>
                <CardDescription>
                    A detailed look at your content performance.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                    <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">+15.2% from last month</p>
                </CardContent>
                </Card>
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total Likes</CardTitle>
                    <ThumbsUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.totalLikes.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">+180 from last month</p>
                </CardContent>
                </Card>
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Followers</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+{stats.followers.toLocaleString()}</div>
                    <p className="text-xs text-muted-foreground">+50 this month</p>
                </CardContent>
                </Card>
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Published Content</CardTitle>
                    <FileCheck className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stats.totalPublished}</div>
                    <p className="text-xs text-muted-foreground">Total pieces of literature</p>
                </CardContent>
                </Card>
            </CardContent>
      </Card>
      <div>
        <Card>
            <CardHeader>
                <CardTitle>Views Over Time</CardTitle>
                <CardDescription>A chart showing your content views over the last 6 months.</CardDescription>
            </CardHeader>
            <CardContent>
                <CreatorChart />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
