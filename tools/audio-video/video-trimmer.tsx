'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Scissors } from 'lucide-react';

export default function VideoTrimmer() {
  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <Card className="bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/30">
        <CardContent className="pt-6 text-center">
          <Scissors className="h-16 w-16 mx-auto mb-4 text-rose-500" />
          <h2 className="text-xl font-large font-bold mb-2">Video Trimmer</h2>
          <p className="text-muted-foreground">
            Trim video clips without re-encoding (requires MediaSource API).
          </p>
        </CardContent>
      </Card>

      <div className="aspect-video bg-slate-900 rounded-lg flex items-center justify-center">
        <span className="text-slate-500">Video preview area</span>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 p-2 bg-muted rounded text-sm">Set Start (00:10)</button>
        <button className="flex-1 p-2 bg-muted rounded text-sm">Set End (02:30)</button>
      </div>
    </div>
  );
}
