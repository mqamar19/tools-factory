'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DollarSign, Calculator } from 'lucide-react';

export default function SalaryCalculator() {
  const [amount, setAmount] = useState(25);
  const [period, setPeriod] = useState<'hour' | 'day' | 'week' | 'month' | 'year'>('hour');
  const [hoursPerWeek, setHoursPerWeek] = useState(40);
  const [weeksPerYear, setWeeksPerYear] = useState(52);
  const [result, setResult] = useState<{
    hourly: number;
    daily: number;
    weekly: number;
    monthly: number;
    yearly: number;
  } | null>(null);

  const calculate = () => {
    let yearly: number;

    switch (period) {
      case 'hour':
        yearly = amount * hoursPerWeek * weeksPerYear;
        break;
      case 'day':
        yearly = amount * (hoursPerWeek / 5) * weeksPerYear;
        break;
      case 'week':
        yearly = amount * weeksPerYear;
        break;
      case 'month':
        yearly = amount * 12;
        break;
      case 'year':
        yearly = amount;
        break;
      default:
        yearly = amount * hoursPerWeek * weeksPerYear;
    }

    const hourly = yearly / (hoursPerWeek * weeksPerYear);
    const daily = yearly / (weeksPerYear * 5);
    const weekly = yearly / weeksPerYear;
    const monthly = yearly / 12;

    setResult({
      hourly: Math.round(hourly * 100) / 100,
      daily: Math.round(daily * 100) / 100,
      weekly: Math.round(weekly * 100) / 100,
      monthly: Math.round(monthly * 100) / 100,
      yearly: Math.round(yearly * 100) / 100,
    });
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(num);
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Amount</Label>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label>Per</Label>
          <Select value={period} onValueChange={(v: any) => setPeriod(v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hour">Hour</SelectItem>
              <SelectItem value="day">Day</SelectItem>
              <SelectItem value="week">Week</SelectItem>
              <SelectItem value="month">Month</SelectItem>
              <SelectItem value="year">Year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Hours per Week</Label>
          <Input
            type="number"
            value={hoursPerWeek}
            onChange={(e) => setHoursPerWeek(Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label>Weeks per Year</Label>
          <Input
            type="number"
            value={weeksPerYear}
            onChange={(e) => setWeeksPerYear(Number(e.target.value))}
          />
        </div>
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <DollarSign className="h-4 w-4" />
        Calculate
      </Button>

      {result && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { label: 'Per Hour', value: result.hourly },
            { label: 'Per Day', value: result.daily },
            { label: 'Per Week', value: result.weekly },
            { label: 'Per Month', value: result.monthly },
            { label: 'Per Year', value: result.yearly },
          ].map(({ label, value }) => (
            <Card key={label}>
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">{label}</p>
                <p className="text-xl font-bold text-cyan-600 dark:text-cyan-400">
                  {formatCurrency(value)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
