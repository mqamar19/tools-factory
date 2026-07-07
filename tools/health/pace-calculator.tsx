'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Timer } from 'lucide-react';

export default function PaceCalculator() {
  const [distance, setDistance] = useState('');
  const [time, setTime] = useState({ hours: '', minutes: '', seconds: '' });
  const [pace, setPace] = useState({ pace: '' as string });
  const [speed, setSpeed] = useState<string | null>(null);

  const calculate = () => {
    const d = parseFloat(distance);
    const h = parseFloat(time.hours) || 0;
    const m = parseFloat(time.minutes) || 0;
    const s = parseFloat(time.seconds) || 0;

    if (isNaN(d) || d <= 0) return;

    const totalSeconds = h * 3600 + m * 60 + s;
    if (totalSeconds <= 0) return;

    const paceSeconds = totalSeconds / d;
    const paceMin = Math.floor(paceSeconds / 60);
    const paceSec = Math.round(paceSeconds % 60);

    setPace({ pace: `${paceMin}:${paceSec.toString().padStart(2, '0')}` });

    const totalHours = totalSeconds / 3600;
    const speedKmh = d / totalHours;
    setSpeed(speedKmh.toFixed(2));
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="space-y-2">
        <Label>Distance (km)</Label>
        <Input value={distance} onChange={(e) => setDistance(e.target.value)} type="number" />
      </div>

      <div className="space-y-2">
        <Label>Time</Label>
        <div className="grid grid-cols-3 gap-2">
          <Input value={time.hours} onChange={(e) => setTime({ ...time, hours: e.target.value })} placeholder="HH" type="number" />
          <Input value={time.minutes} onChange={(e) => setTime({ ...time, minutes: e.target.value })} placeholder="MM" type="number" />
          <Input value={time.seconds} onChange={(e) => setTime({ ...time, seconds: e.target.value })} placeholder="SS" type="number" />
        </div>
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <Timer className="h-4 w-4" />
        Calculate Pace
      </Button>

      {speed && (
        <div className="grid grid-cols-2 gap-4">
          <Card className="text-center">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Pace</p>
              <p className="text-2xl font-bold">{pace.pace}</p>
              <p className="text-xs text-muted-foreground">min/km</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Speed</p>
              <p className="text-2xl font-bold">{speed}</p>
              <p className="text-xs text-muted-foreground">km/h</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
