'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Droplet } from 'lucide-react';

export default function WaterIntake() {
  const [weight, setWeight] = useState('');
  const [activity, setActivity] = useState('moderate');
  const [climate, setClimate] = useState('moderate');
  const [result, setResult] = useState<{ liters: number; glasses: number; oz: number } | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    if (isNaN(w)) return;

    const multipliers: Record<string, number> = {
      low: 30,
      moderate: 35,
      high: 40,
    };

    const climateAdj: Record<string, number> = {
      cool: 0.9,
      moderate: 1,
      hot: 1.2,
    };

    const ml = w * multipliers[activity] * climateAdj[climate];
    const liters = Math.round(ml / 1000 * 10) / 10;
    const glasses = Math.round(ml / 250);
    const oz = Math.round(ml / 30);

    setResult({ liters, glasses, oz });
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="space-y-2">
        <Label>Body Weight (kg)</Label>
        <Input value={weight} onChange={(e) => setWeight(e.target.value)} type="number" />
      </div>

      <div className="space-y-2">
        <Label>Activity Level</Label>
        <div className="flex gap-2">
          {Object.entries({ low: 'Low', moderate: 'Moderate', high: 'High' }).map(([k, v]) => (
            <Button key={k} variant={activity === k ? 'default' : 'outline'} onClick={() => setActivity(k)}>{v}</Button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Climate</Label>
        <div className="flex gap-2">
          {Object.entries({ cool: 'Cool', moderate: 'Moderate', hot: 'Hot' }).map(([k, v]) => (
            <Button key={k} variant={climate === k ? 'default' : 'outline'} onClick={() => setClimate(k)}>{v}</Button>
          ))}
        </div>
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <Droplet className="h-4 w-4" />
        Calculate
      </Button>

      {result && (
        <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30 text-center">
          <CardContent className="pt-6">
            <Droplet className="h-12 w-12 mx-auto mb-4 text-cyan-500" />
            <p className="text-sm text-muted-foreground">Daily Water Intake</p>
            <p className="text-4xl font-bold">{result.liters} L</p>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <p className="text-sm text-muted-foreground">Glasses (250ml)</p>
                <p className="text-xl font-medium">{result.glasses}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Fluid Ounces</p>
                <p className="text-xl font-medium">{result.oz} oz</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
