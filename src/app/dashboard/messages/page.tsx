'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MessageSquare, AlertTriangle } from 'lucide-react';

export default function MessagesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <MessageSquare />
            Messages
        </CardTitle>
        <CardDescription>
          Private messages from readers and other users.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex h-64 items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 text-muted-foreground">
            <div className="flex flex-col items-center gap-2 text-center">
                <AlertTriangle className="h-10 w-10 text-yellow-500" />
                <h3 className="font-bold text-lg">Coming Soon</h3>
                <p className="text-sm">The private messaging feature is under construction.</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
