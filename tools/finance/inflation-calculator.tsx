'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingDown, TrendingUp } from 'lucide-react';

export default function InflationCalculator() {
  const [currentAmount, setCurrentAmount] = useState(1000);
  const [inflationRate, setInflationRate] = useState(3);
  const [years, setYears] = useState(10);
  const [result, setResult] = useState<{
    futureValue: number;
    purchasingPower: number;
    loss: number;
  } | null>(null);

  const calculate = () => {
    const futureValue = currentAmount * Math.pow(1 + inflationRate / 100, years);
    const purchasingPower = currentAmount / Math.pow(1 + inflationRate / 100, years);
    const loss = currentAmount - (currentAmount / Math.pow(1 + inflationRate / 100, years));

    setResult({
      futureValue: Math.round(futureValue * 100) / 100,
      purchasingPower: Math.round(purchasingPower * 100) / 100,
      loss: Math.round(loss * 100) / 100,
    });
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(num);
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="grid grid-cols-1 gap-4">
        <div className="space-y-2">
          <Label>Current Amount ($)</Label>
          <Input
            type="number"
            value={currentAmount}
            onChange={(e) => setCurrentAmount(Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label>Average Annual Inflation Rate (%)</Label>
          <Input
            type="number"
            step="0.1"
            value={inflationRate}
            onChange={(e) => setInflationRate(Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label>Number of Years</Label>
          <Input
            type="number"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
          />
        </div>

        <Button onClick={calculate} className="gap-2">
          <TrendingUp className="h-4 w-4" />
          Calculate
        </Button>
      </div>

      {result && (
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30">
            <CardContent className="pt-4">
              <div className="flex items-center gap-4">
                <TrendingDown className="h-10 w-10 text-red-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Purchasing Power in {years} years</p>
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                    {formatCurrency(result.purchasingPower)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Loss of value: {formatCurrency(result.loss)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted/50">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">
                To have the same purchasing power in {years} years, you would need:
              </p>
              <p className="text-2xl font-bold">
                {formatCurrency(result.futureValue)}
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
