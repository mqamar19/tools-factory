'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Percent } from 'lucide-react';

export default function BodyFat() {
  const [gender, setGender] = useState('male');
  const [waist, setWaist] = useState('');
  const [neck, setNeck] = useState('');
  const [height, setHeight] = useState('');
  const [hip, setHip] = useState('');
  const [result, setResult] = useState<{ bf: number; category: string } | null>(null);

  const calculate = () => {
    const w = parseFloat(waist);
    const n = parseFloat(neck);
    const h = parseFloat(height);
    const hp = parseFloat(hip) || 0;

    if (isNaN(w) || isNaN(n) || isNaN(h)) return;

    let bf: number;
    if (gender === 'male') {
      bf = 495 / (1.0324 - 0.19077 * Math.log10(w - n) + 0.15456 * Math.log10(h)) - 450;
    } else {
      bf = 495 / (1.29579 - 0.35004 * Math.log10(w + hp - n) + 0.22100 * Math.log10(h)) - 450;
    }

    const category = bf < 15 ? 'Lean' :
                     bf < 25 ? 'Average' :
                     bf < 32 ? 'Above average' : 'Obese';

    setResult({ bf: Math.round(bf * 10) / 10, category });
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="flex gap-2">
        <Button variant={gender === 'male' ? 'default' : 'outline'} onClick={() => setGender('male')}>Male</Button>
        <Button variant={gender === 'female' ? 'default' : 'outline'} onClick={() => setGender('female')}>Female</Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Waist (cm)</Label>
          <Input value={waist} onChange={(e) => setWaist(e.target.value)} type="number" />
        </div>
        <div className="space-y-2">
          <Label>Neck (cm)</Label>
          <Input value={neck} onChange={(e) => setNeck(e.target.value)} type="number" />
        </div>
        <div className="space-y-2">
          <Label>Height (cm)</Label>
          <Input value={height} onChange={(e) => setHeight(e.target.value)} type="number" />
        </div>
        {gender === 'female' && (
          <div className="space-y-2">
            <Label>Hip (cm)</Label>
            <Input value={hip} onChange={(e) => setHip(e.target.value)} type="number" />
          </div>
        )}
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <Percent className="h-4 w-4" />
        Calculate Body Fat
      </Button>

      {result && (
        <Card className="text-center">
          <CardContent className="pt-6">
            <p className="text-5xl font-bold">{result.bf}%</p>
            <p className="text-xl text-muted-foreground">{result.category}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
