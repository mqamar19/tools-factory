'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Flame } from 'lucide-react';

export default function CalorieCalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [activity, setActivity] = useState('1.55');
  const [results, setResults] = useState<{
    bmr: number;
    maintenance: number;
    weightLoss: number;
    weightGain: number;
    macros: { protein: number; carbs: number; fat: number };
  } | null>(null);

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);

    if (isNaN(w) || isNaN(h) || isNaN(a)) return;

    // Mifflin-St Jeor Equation
    const bmr = gender === 'male'
      ? 10 * w + 6.25 * h - 5 * a + 5
      : 10 * w + 6.25 * h - 5 * a - 161;

    const maintenance = Math.round(bmr * parseFloat(activity));
    const weightLoss = Math.round(maintenance - 500);
    const weightGain = Math.round(maintenance + 500);
    const protein = Math.round(w * 2);
    const fat = Math.round(w * 0.8);
    const carbs = Math.round((maintenance - protein * 4 - fat * 9) / 4);

    setResults({
      bmr: Math.round(bmr),
      maintenance,
      weightLoss,
      weightGain,
      macros: { protein, carbs, fat },
    });
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Weight (kg)</Label>
          <Input value={weight} onChange={(e) => setWeight(e.target.value)} type="number" />
        </div>
        <div className="space-y-2">
          <Label>Height (cm)</Label>
          <Input value={height} onChange={(e) => setHeight(e.target.value)} type="number" />
        </div>
        <div className="space-y-2">
          <Label>Age</Label>
          <Input value={age} onChange={(e) => setAge(e.target.value)} type="number" />
        </div>
        <div className="space-y-2">
          <Label>Gender</Label>
          <Select value={gender} onValueChange={setGender}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="col-span-2 space-y-2">
          <Label>Activity Level</Label>
          <Select value={activity} onValueChange={setActivity}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="1.2">Sedentary</SelectItem>
              <SelectItem value="1.375">Lightly active</SelectItem>
              <SelectItem value="1.55">Moderately active</SelectItem>
              <SelectItem value="1.725">Very active</SelectItem>
              <SelectItem value="1.9">Extra active</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <Flame className="h-4 w-4" />
        Calculate
      </Button>

      {results && (
        <div className="space-y-4">
          <Card className="bg-orange-50 dark:bg-orange-950/20">
            <CardContent className="pt-4 text-center">
              <p className="text-sm text-muted-foreground">BMR (Basal Metabolic Rate)</p>
              <p className="text-3xl font-bold">{results.bmr} kcal</p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Maintain', value: results.maintenance },
              { label: 'Lose', value: results.weightLoss },
              { label: 'Gain', value: results.weightGain },
            ].map((item) => (
              <Card key={item.label}>
                <CardContent className="pt-4 text-center">
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="font-bold">{item.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardContent className="pt-4">
              <p className="font-medium mb-2">Macros (for maintenance)</p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-sm text-muted-foreground">Protein</p>
                  <p className="font-bold">{results.macros.protein}g</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Carbs</p>
                  <p className="font-bold">{results.macros.carbs}g</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Fat</p>
                  <p className="font-bold">{results.macros.fat}g</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
