'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { PiggyBank, Calculator } from 'lucide-react';

export default function InterestCalculator() {
  const [principal, setPrincipal] = useState('10000');
  const [rate, setRate] = useState('5');
  const [time, setTime] = useState('5');
  const [type, setType] = useState<'simple' | 'compound'>('compound');
  const [result, setResult] = useState<{
    interest: number;
    total: number;
    breakdown: { year: number; interest: number; balance: number }[];
  } | null>(null);

  const calculate = useCallback(() => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(time);

    if (isNaN(p) || isNaN(r) || isNaN(t)) {
      return;
    }

    let totalInterest: number;
    let total: number;
    const breakdown: { year: number; interest: number; balance: number }[] = [];

    if (type === 'simple') {
      totalInterest = p * r * t;
      total = p + totalInterest;

      for (let year = 1; year <= Math.min(t, 10); year++) {
        breakdown.push({
          year,
          interest: p * r,
          balance: p + p * r * year,
        });
      }
    } else {
      total = p * Math.pow(1 + r, t);
      totalInterest = total - p;

      let balance = p;
      for (let year = 1; year <= Math.min(t, 10); year++) {
        const yearInterest = balance * r;
        balance += yearInterest;
        breakdown.push({
          year,
          interest: yearInterest,
          balance,
        });
      }
    }

    setResult({
      interest: Math.round(totalInterest * 100) / 100,
      total: Math.round(total * 100) / 100,
      breakdown,
    });
  }, [principal, rate, time, type]);

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="flex gap-2">
        <Button
          variant={type === 'simple' ? 'default' : 'outline'}
          onClick={() => setType('simple')}
        >
          Simple Interest
        </Button>
        <Button
          variant={type === 'compound' ? 'default' : 'outline'}
          onClick={() => setType('compound')}
        >
          Compound Interest
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label>Principal ($)</Label>
          <Input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Rate (%)</Label>
          <Input
            type="number"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Time (years)</Label>
          <Input
            type="number"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <PiggyBank className="h-4 w-4" />
        Calculate Interest
      </Button>

      {result && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-950/30">
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">Total Interest</p>
                <p className="text-2xl font-bold text-emerald-600">
                  {formatCurrency(result.interest)}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30">
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">Final Amount</p>
                <p className="text-2xl font-bold text-cyan-600">
                  {formatCurrency(result.total)}
                </p>
              </CardContent>
            </Card>
          </div>

          {result.breakdown.length > 0 && (
            <Card>
              <CardContent className="pt-4">
                <p className="font-medium mb-3">Year-by-Year Breakdown</p>
                <div className="space-y-2">
                  {result.breakdown.map((row) => (
                    <div key={row.year} className="flex justify-between items-center border-b pb-2">
                      <span className="text-muted-foreground">Year {row.year}</span>
                      <span className="text-sm">+{formatCurrency(row.interest)}</span>
                      <span className="font-medium">{formatCurrency(row.balance)}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
