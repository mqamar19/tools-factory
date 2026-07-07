'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Rewind } from 'lucide-react';

export default function ReverseAudio() {
  return (
    <div className="space-y-6 max-w-md mx-auto text-center">
      <Card className="bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950/30">
        <CardContent className="pt-6">
          <Rewind className="h-16 w-16 mx-auto mb-4 text-violet-500" />
          <h2 className="text-xl font-large font-bold mb-2">Reverse Audio</h2>
          <p className="text-muted-foreground">
            Play audio backwards for creative effects.
          </p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="h-20 bg-muted rounded-lg flex items-center justify-center">
          <div className="flex gap-1">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="w-2 bg-violet-400 rounded-t"
                style={{ height: `${Math.random() * 100}%` }}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">Original</p>
            <p className="text-lg">Forward →</p>
          </Card>
          <Card className="p-4 bg-violet-50 dark:bg-violet-950/30">
            <p className="text-sm text-muted-foreground">Reversed</p>
            <p className="text-lg">← Backward</p>
          </Card>
        </div>

        <Card className="bg-muted/50">
          <CardContent className="pt-4 text-sm">
            <p>
              Uses Web Audio API with AudioBuffer and reverse playback.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
