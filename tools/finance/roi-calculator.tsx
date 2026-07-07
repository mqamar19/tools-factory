'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, Calculator } from 'lucide-react';

export default function RoiCalculator() {
  const [initialInvestment, setInitialInvestment] = useState(10000);
  const [finalValue, setFinalValue] = useState(15000);
  const [years, setYears] = useState(1);
  const [result, setResult] = useState<{
    totalROI: number;
    annualizedROI: number;
    profit: number;
  } | null>(null);

  const calculate = () => {
    const profit = finalValue - initialInvestment;
    const totalROI = ((finalValue - initialInvestment) / initialInvestment) * 100;
    const annualizedROI = (Math.pow(finalValue / initialInvestment, 1 / years) - 1) * 100;

    setResult({
      totalROI: Math.round(totalROI * 100) / 100,
      annualizedROI: Math.round(annualizedROI * 100) / 100,
      profit: Math.round(profit * 100) / 100,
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
          <Label>Initial Investment ($)</Label>
          <Input
            type="number"
            value={initialInvestment}
            onChange={(e) => setInitialInvestment(Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label>Final Value ($)</Label>
          <Input
            type="number"
            value={finalValue}
            onChange={(e) => setFinalValue(Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label>Investment Duration (years)</Label>
          <Input
            type="number"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            min={0.1}
            step={0.1}
          />
        </div>

        <Button onClick={calculate} className="gap-2">
          <TrendingUp className="h-4 w-4" />
          Calculate ROI
        </Button>
      </div>

      {result && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30">
            <CardContent className="pt-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Total ROI</p>
              <p className={`text-2xl font-bold ${result.totalROI >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {result.totalROI}%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Annualized ROI</p>
              <p className={`text-2xl font-bold ${result.annualizedROI >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {result.annualizedROI}%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Profit/Loss</p>
              <p className={`text-2xl font-bold ${result.profit >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {formatCurrency(result.profit)}
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
