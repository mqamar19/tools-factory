'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Percent } from 'lucide-react';

export default function PercentageCalculator() {
  const [mode, setMode] = useState<'percent-of' | 'percent-change' | 'percent-increase'>('percent-of');
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const calculate = useCallback(() => {
    const a = parseFloat(value1);
    const b = parseFloat(value2);

    if (isNaN(a) || isNaN(b)) {
      setResult('Please enter valid numbers');
      return;
    }

    let res: number;

    switch (mode) {
      case 'percent-of':
        // What is X% of Y?
        res = (a / 100) * b;
        setResult(`${a}% of ${b} = ${res.toFixed(2)}`);
        break;
      case 'percent-change':
        // X is what % of Y?
        res = (a / b) * 100;
        setResult(`${a} is ${res.toFixed(2)}% of ${b}`);
        break;
      case 'percent-increase':
        // Percentage increase/decrease from X to Y
        res = ((b - a) / a) * 100;
        const direction = b > a ? 'increase' : 'decrease';
        setResult(`${Math.abs(res).toFixed(2)}% ${direction} from ${a} to ${b}`);
        break;
    }
  }, [mode, value1, value2]);

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={mode === 'percent-of' ? 'default' : 'outline'}
          onClick={() => setMode('percent-of')}
        >
          What is X% of Y?
        </Button>
        <Button
          variant={mode === 'percent-change' ? 'default' : 'outline'}
          onClick={() => setMode('percent-change')}
        >
          X is what % of Y?
        </Button>
        <Button
          variant={mode === 'percent-increase' ? 'default' : 'outline'}
          onClick={() => setMode('percent-increase')}
        >
          % Change X→Y
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>
            {mode === 'percent-of' ? 'Percentage (%)' :
             mode === 'percent-change' ? 'Value X' : 'Original Value'}
          </Label>
          <Input
            type="number"
            value={value1}
            onChange={(e) => setValue1(e.target.value)}
            placeholder={mode === 'percent-of' ? 'e.g., 25' : 'e.g., 50'}
          />
        </div>

        <div className="space-y-2">
          <Label>
            {mode === 'percent-of' ? 'Of Value' :
             mode === 'percent-change' ? 'Value Y' : 'New Value'}
          </Label>
          <Input
            type="number"
            value={value2}
            onChange={(e) => setValue2(e.target.value)}
            placeholder={mode === 'percent-of' ? 'e.g., 200' : 'e.g., 75'}
          />
        </div>
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <Percent className="h-4 w-4" />
        Calculate
      </Button>

      {result && (
        <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30">
          <CardContent className="pt-6 text-center">
            <p className="text-2xl font-bold">{result}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
