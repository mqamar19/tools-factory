'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Cake } from 'lucide-react';

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState('');
  const [result, setResult] = useState<{
    years: number;
    months: number;
    days: number;
    totalDays: number;
    nextBirthday: string;
    daysToNextBirthday: number;
  } | null>(null);

  const calculate = useCallback(() => {
    if (!birthDate) return;

    const birth = new Date(birthDate);
    const today = new Date();

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const totalDays = Math.floor((today.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));

    // Next birthday
    let nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday <= today) {
      nextBirthday = new Date(today.getFullYear() + 1, birth.getMonth(), birth.getDate());
    }
    const daysToNextBirthday = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    setResult({
      years,
      months,
      days,
      totalDays,
      nextBirthday: nextBirthday.toISOString().split('T')[0],
      daysToNextBirthday,
    });
  }, [birthDate]);

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="space-y-2">
        <Label>Your Birth Date</Label>
        <Input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
        />
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <Cake className="h-4 w-4" />
        Calculate Age
      </Button>

      {result && (
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white">
            <CardContent className="pt-6 text-center">
              <p className="text-sm opacity-90 mb-1">Your Age</p>
              <p className="text-4xl font-bold">
                {result.years} years, {result.months} months, {result.days} days
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">Total Days on Earth</p>
                <p className="text-xl font-bold">{result.totalDays.toLocaleString()}</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">Days to Next Birthday</p>
                <p className="text-xl font-bold text-cyan-600">{result.daysToNextBirthday}</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900">
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-6 w-6 text-amber-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Next Birthday</p>
                  <p className="font-medium">{result.nextBirthday}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
