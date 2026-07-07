'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Receipt, Calculator } from 'lucide-react';

export default function GstCalculator() {
  const [amount, setAmount] = useState(1000);
  const [taxRate, setTaxRate] = useState(18);
  const [mode, setMode] = useState<'add' | 'remove'>('add');
  const [result, setResult] = useState<{
    originalAmount: number;
    tax: number;
    total: number;
  } | null>(null);

  const calculate = () => {
    if (mode === 'add') {
      const tax = amount * (taxRate / 100);
      const total = amount + tax;
      setResult({
        originalAmount: amount,
        tax: Math.round(tax * 100) / 100,
        total: Math.round(total * 100) / 100,
      });
    } else {
      const originalAmount = amount / (1 + taxRate / 100);
      const tax = amount - originalAmount;
      setResult({
        originalAmount: Math.round(originalAmount * 100) / 100,
        tax: Math.round(tax * 100) / 100,
        total: amount,
      });
    }
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(num);
  };

  return (
    <div className="space-y-6 max-w-lg mx-auto">
      <div className="flex gap-4">
        <Button
          variant={mode === 'add' ? 'default' : 'outline'}
          onClick={() => setMode('add')}
          className="flex-1"
        >
          Add Tax
        </Button>
        <Button
          variant={mode === 'remove' ? 'default' : 'outline'}
          onClick={() => setMode('remove')}
          className="flex-1"
        >
          Remove Tax
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Amount ($)</Label>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label>Tax Rate (%)</Label>
          <Input
            type="number"
            step="0.1"
            value={taxRate}
            onChange={(e) => setTaxRate(Number(e.target.value))}
          />
        </div>
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <Calculator className="h-4 w-4" />
        Calculate
      </Button>

      {result && (
        <div className="space-y-4">
          <Card>
            <CardContent className="pt-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Base Amount</span>
                <span className="font-medium">{formatCurrency(result.originalAmount)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax ({taxRate}%)</span>
                <span className="font-medium text-amber-600">+{formatCurrency(result.tax)}</span>
              </div>

              <div className="h-px bg-border" />

              <div className="flex justify-between">
                <span className="font-bold">Total</span>
                <span className="font-bold text-cyan-600 dark:text-cyan-400">
                  {formatCurrency(result.total)}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
