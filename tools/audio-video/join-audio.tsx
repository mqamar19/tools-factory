'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Combine } from 'lucide-react';

export default function JoinAudio() {
  return (
    <div className="space-y-6 max-w-md mx-auto text-center">
      <Card className="bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/30">
        <CardContent className="pt-6">
          <Combine className="h-16 w-16 mx-auto mb-4 text-teal-500" />
          <h2 className="text-xl font-large font-bold mb-2">Join Audio Files</h2>
          <p className="text-muted-foreground">
            Merge multiple audio files into one.
          </p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/30 rounded flex items-center justify-center">
              <span className="text-teal-600 font-bold">{i}</span>
            </div>
            <div className="flex-1 h-8 bg-muted rounded overflow-hidden">
              <div className="h-full w-2/3 bg-teal-400 rounded" />
            </div>
            <span className="text-sm text-muted-foreground">0:30</span>
          </Card>
        ))}

        <p className="text-muted-foreground">Drag to reorder files</p>

        <Card className="bg-gradient-to-r from-teal-100 to-cyan-100 dark:from-teal-900/30 dark:to-cyan-900/30 p-4">
          <p className="font-medium">Combined Length: ~1:30</p>
        </Card>
      </div>
    </div>
  );
}
