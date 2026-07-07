'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Volume2 } from 'lucide-react';

export default function VolumeBooster() {
  const [volume, setVolume] = useState(150);

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <Card className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30">
        <CardContent className="pt-6 text-center">
          <Volume2 className="h-16 w-16 mx-auto mb-4 text-amber-500" />
          <h2 className="text-xl font-large font-bold mb-2">Volume Booster</h2>
          <p className="text-muted-foreground">
            Increase audio volume up to 400%.
          </p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Volume: {volume}%</Label>
          <Input
            type="range"
            min="50"
            max="400"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {[100, 150, 200, 300, 400].map((v) => (
            <Button
              key={v}
              variant={volume === v ? 'default' : 'outline'}
              size="sm"
              onClick={() => setVolume(v)}
            >
              {v}%
            </Button>
          ))}
        </div>

        <Card className={`bg-${volume > 200 ? 'red' : 'amber'}-50 dark:bg-${volume > 200 ? 'red' : 'amber'}-950/20`}>
          <CardContent className="pt-4 text-center text-sm">
            {volume > 200 ? (
              <p className="text-red-600">
                Warning: High volume levels may cause audio distortion.
              </p>
            ) : (
              <p className="text-amber-600">
                Current boost: +{volume - 100}%
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
