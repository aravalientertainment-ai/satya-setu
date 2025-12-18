'use client';

import { Megaphone } from 'lucide-react';

export default function AdPlaceholder() {
  return (
    <div className="flex aspect-[8/1] w-full items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 text-muted-foreground">
      <div className="flex flex-col items-center gap-2 text-center">
        <Megaphone className="h-8 w-8" />
        <p className="text-sm font-semibold">Ad Placement Area</p>
      </div>
    </div>
  );
}
