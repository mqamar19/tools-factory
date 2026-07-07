'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Scale } from 'lucide-react';

export default function BmiCalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [result, setResult] = useState<{
    bmi: number;
    category: string;
    color: string;
  } | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      return;
    }

    let bmi: number;
    if (unit === 'metric') {
      bmi = w / ((h / 100) ** 2);
    } else {
      bmi = (w / (h ** 2)) * 703;
    }

    const category = bmi < 18.5 ? 'Underweight' :
                     bmi < 25 ? 'Normal weight' :
                     bmi < 30 ? 'Overweight' : 'Obese';

    const color = bmi < 18.5 ? 'text-blue-500' :
                  bmi < 25 ? 'text-green-500' :
                  bmi < 30 ? 'text-amber-500' : 'text-red-500';

    setResult({ bmi: Math.round(bmi * 10) / 10, category, color });
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="flex gap-2">
        <Button
          variant={unit === 'metric' ? 'default' : 'outline'}
          onClick={() => setUnit('metric')}
        >
          Metric (kg/cm)
        </Button>
        <Button
          variant={unit === 'imperial' ? 'default' : 'outline'}
          onClick={() => setUnit('imperial')}
        >
          Imperial (lb/in)
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Weight ({unit === 'metric' ? 'kg' : 'lbs'})</Label>
          <Input
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            type="number"
          />
        </div>
        <div className="space-y-2">
          <Label>Height ({unit === 'metric' ? 'cm' : 'inches'})</Label>
          <Input
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            type="number"
          />
        </div>
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <Scale className="h-4 w-4" />
        Calculate BMI
      </Button>

      {result && (
        <Card className="text-center">
          <CardContent className="pt-6">
            <p className="text-5xl font-bold mb-2">{result.bmi}</p>
            <p className={`text-xl font-medium ${result.color}`}>{result.category}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
