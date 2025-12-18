'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Users, FileCheck, ShieldCheck, BookCheck } from 'lucide-react';
import { mockSahitya } from '@/lib/mock-data';

export default function AdminDashboardPage() {
  const sahityaItems = mockSahitya;
  const totalCreators = new Set(sahityaItems.map(item => item.author.id)).size;
  const adsEnabledCount = sahityaItems.filter(item => item.enableAds).length;

  const stats = {
    totalPublished: sahityaItems.filter(item => item.status === 'Published').length,
    totalCreators: totalCreators,
    adsEnabled: adsEnabledCount,
    pendingApprovals: sahityaItems.filter(item => item.status === 'Draft' || item.status === 'Under Review').length,
  };

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Published</CardTitle>
            <FileCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPublished}</div>
            <p className="text-xs text-muted-foreground">Live on the platform</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Creators</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCreators}</div>
            <p className="text-xs text-muted-foreground">Contributing to the platform</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ads Enabled</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.adsEnabled}</div>
            <p className="text-xs text-muted-foreground">Pieces of content with monetization</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
            <BookCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingApprovals}</div>
            <p className="text-xs text-muted-foreground">New content waiting for review</p>
          </CardContent>
        </Card>
      </div>
      <div>
        <Card>
            <CardHeader>
                <CardTitle>Admin Overview</CardTitle>
                <CardDescription>A summary of platform activity.</CardDescription>
            </CardHeader>
            <CardContent>
                <p>Welcome to the admin dashboard. Here you can manage content, users, and platform settings.</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
