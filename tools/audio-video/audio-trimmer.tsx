'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Scissors } from 'lucide-react';

export default function AudioTrimmer() {
  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30">
        <CardContent className="pt-6 text-center">
          <Scissors className="h-16 w-16 mx-auto mb-4 text-cyan-500" />
          <h2 className="text-xl font-large font-bold mb-2">Audio Trimmer</h2>
          <p className="text-muted-foreground">
            Trim audio files without re-encoding using Web Audio API.
          </p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="h-16 bg-gradient-to-r from-cyan-200 to-blue-300 dark:from-cyan-800 dark:to-blue-800 rounded-lg relative">
          <div className="absolute left-[10%] top-1/2 -translate-y-1/2 w-1 h-12 bg-cyan-600 rounded" />
          <div className="absolute right-[20%] top-1/2 -translate-y-1/2 w-1 h-12 bg-cyan-600 rounded" />
          <div className="absolute top-1/2 left-[10%] right-[20%] h-8 -translate-y-1/2 bg-cyan-400/30 rounded border-2 border-cyan-500" />
        </div>

        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="p-3 bg-muted rounded">
            <p className="text-sm text-muted-foreground">Start</p>
            <p className="font-mono">0:10</p>
          </div>
          <div className="p-3 bg-muted rounded">
            <p className="text-sm text-muted-foreground">End</p>
            <p className="font-mono">2:30</p>
          </div>
        </div>
      </div>

      <Card className="bg-muted/50">
        <CardContent className="pt-4 text-sm">
          <p>Drag handles to select the portion you want to keep.</p>
        </CardContent>
      </Card>
    </div>
  );
}
