'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Calculator, Calendar } from 'lucide-react';

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(8);
  const [tenure, setTenure] = useState(20);
  const [result, setResult] = useState<{
    emi: number;
    totalInterest: number;
    totalPayment: number;
  } | null>(null);

  const calculate = () => {
    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;
    const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setResult({
      emi: Math.round(emi * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      totalPayment: Math.round(totalPayment * 100) / 100,
    });
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="grid grid-cols-1 gap-4">
        <div className="space-y-2">
          <Label>Loan Amount ($)</Label>
          <Input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label>Interest Rate (% per annum)</Label>
          <Input
            type="number"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label>Loan Tenure (years)</Label>
          <Input
            type="number"
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
          />
        </div>

        <Button onClick={calculate} className="gap-2">
          <Calculator className="h-4 w-4" />
          Calculate EMI
        </Button>
      </div>

      {result && (
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white">
            <CardContent className="pt-6 text-center">
              <p className="text-sm opacity-90 mb-2">Monthly EMI</p>
              <p className="text-4xl font-bold">{formatCurrency(result.emi)}</p>
              <p className="text-sm opacity-90 mt-2">for {tenure * 12} months</p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-2">Principal Amount</p>
                <p className="text-xl font-bold">{formatCurrency(principal)}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-2">Total Interest</p>
                <p className="text-xl font-bold text-amber-600">{formatCurrency(result.totalInterest)}</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-muted/50">
            <CardContent className="pt-4 text-center">
              <p className="text-sm text-muted-foreground mb-2">Total Payment</p>
              <p className="text-2xl font-bold">{formatCurrency(result.totalPayment)}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
