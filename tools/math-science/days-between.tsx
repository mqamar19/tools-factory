'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Calculator } from 'lucide-react';

export default function DaysBetween() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [result, setResult] = useState<{
    days: number;
    weeks: number;
    months: number;
    years: number;
  } | null>(null);

  const calculate = useCallback(() => {
    if (!startDate || !endDate) {
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return;
    }

    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const diffWeeks = Math.floor(diffDays / 7);
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);

    setResult({
      days: diffDays,
      weeks: diffWeeks,
      months: diffMonths,
      years: diffYears,
    });
  }, [startDate, endDate]);

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="space-y-2">
        <Label>Start Date</Label>
        <Input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label>End Date</Label>
        <Input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <Calendar className="h-4 w-4" />
        Calculate
      </Button>

      {result && (
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white">
            <CardContent className="pt-6 text-center">
              <p className="text-sm opacity-90 mb-1">Total Days</p>
              <p className="text-4xl font-bold">{result.days}</p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">Years</p>
                <p className="text-xl font-bold">{result.years}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">Months</p>
                <p className="text-xl font-bold">{result.months}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">Weeks</p>
                <p className="text-xl font-bold">{result.weeks}</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-muted/50">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground text-center">
                Approximately {result.years} years, {result.months % 12} months, and {(result.days % 30) % 7} days
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
