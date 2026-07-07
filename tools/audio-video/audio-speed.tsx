'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Gauge } from 'lucide-react';

export default function AudioSpeed() {
  const [speed, setSpeed] = useState(1.0);

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30">
        <CardContent className="pt-6 text-center">
          <Gauge className="h-16 w-16 mx-auto mb-4 text-emerald-500" />
          <h2 className="text-xl font-large font-bold mb-2">Audio Speed Changer</h2>
          <p className="text-muted-foreground">
            Change audio playback speed without altering pitch.
          </p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Playback Speed: {speed.toFixed(1)}x</Label>
          <Input
            type="range"
            min="0.5"
            max="2.0"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>

        <div className="flex gap-2">
          {[0.5, 0.75, 1.0, 1.25, 1.5, 2.0].map((s) => (
            <Button
              key={s}
              variant={speed === s ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSpeed(s)}
            >
              {s}x
            </Button>
          ))}
        </div>

        <div className="h-16 bg-muted rounded-lg flex items-center justify-center">
          <span className="text-muted-foreground">Audio waveform preview</span>
        </div>
      </div>
    </div>
  );
}
