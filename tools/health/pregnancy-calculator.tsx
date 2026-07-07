'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Baby } from 'lucide-react';

export default function PregnancyCalculator() {
  const [lastPeriod, setLastPeriod] = useState('');
  const [result, setResult] = useState<{
    dueDate: string;
    currentWeek: number;
    trimester: string;
    daysRemaining: number;
  } | null>(null);

  const calculate = () => {
    if (!lastPeriod) return;

    const lmp = new Date(lastPeriod);
    const dueDate = new Date(lmp);
    dueDate.setDate(dueDate.getDate() + 280); // 40 weeks

    const today = new Date();
    const daysPregnant = Math.floor((today.getTime() - lmp.getTime()) / (1000 * 60 * 60 * 24));
    const currentWeek = Math.floor(daysPregnant / 7);

    let trimester: string;
    if (currentWeek < 13) trimester = 'First trimester (weeks 1-12)';
    else if (currentWeek < 27) trimester = 'Second trimester (weeks 13-26)';
    else trimester = 'Third trimester (weeks 27-40)';

    const daysRemaining = Math.max(0, Math.floor((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));

    setResult({
      dueDate: dueDate.toISOString().split('T')[0],
      currentWeek: Math.max(0, currentWeek),
      trimester,
      daysRemaining,
    });
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="space-y-2">
        <Label>First Day of Last Menstrual Period</Label>
        <Input type="date" value={lastPeriod} onChange={(e) => setLastPeriod(e.target.value)} />
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <Baby className="h-4 w-4" />
        Calculate Due Date
      </Button>

      {result && (
        <div className="space-y-4">
          <Card className="bg-pink-50 dark:bg-pink-950/20 text-center">
            <CardContent className="pt-6">
              <Baby className="h-12 w-12 mx-auto mb-2 text-pink-500" />
              <p className="text-sm text-muted-foreground">Estimated Due Date</p>
              <p className="text-2xl font-bold">{new Date(result.dueDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground">Current Week</p>
                <p className="text-2xl font-bold">{result.currentWeek}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground">Days Remaining</p>
                <p className="text-2xl font-bold">{result.daysRemaining}</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-muted/50">
            <CardContent className="pt-4 text-center">
              <p className="font-medium">{result.trimester}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
