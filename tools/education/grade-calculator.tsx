'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Award } from 'lucide-react';

export default function GradeCalculator() {
  const [items, setItems] = useState([
    { name: 'Exam', grade: 85, weight: 30 },
    { name: 'Assignment', grade: 90, weight: 20 },
    { name: 'Final', grade: 80, weight: 50 },
  ]);
  const [result, setResult] = useState<{ weightedAverage: number; letterGrade: string } | null>(null);

  const addItem = () => {
    setItems([...items, { name: 'New Item', grade: 0, weight: 0 }]);
  };

  const updateItem = (index: number, field: string, value: any) => {
    const updated = [...items];
    updated[index] = { ...updated[index], [field]: value };
    setItems(updated);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const calculate = () => {
    let totalWeight = 0;
    let weightedSum = 0;

    items.forEach(item => {
      weightedSum += item.grade * item.weight;
      totalWeight += item.weight;
    });

    const weightedAverage = totalWeight > 0 ? weightedSum / totalWeight : 0;

    const letterGrade = weightedAverage >= 93 ? 'A' :
                        weightedAverage >= 90 ? 'A-' :
                        weightedAverage >= 87 ? 'B+' :
                        weightedAverage >= 83 ? 'B' :
                        weightedAverage >= 80 ? 'B-' :
                        weightedAverage >= 77 ? 'C+' :
                        weightedAverage >= 73 ? 'C' :
                        weightedAverage >= 70 ? 'C-' :
                        weightedAverage >= 67 ? 'D+' :
                        weightedAverage >= 60 ? 'D' : 'F';

    setResult({ weightedAverage: Math.round(weightedAverage * 100) / 100, letterGrade });
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {items.map((item, i) => (
        <div key={i} className="grid grid-cols-4 gap-4 items-end">
          <div className="space-y-2">
            <Label>Category</Label>
            <Input value={item.name} onChange={(e) => updateItem(i, 'name', e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Grade (%)</Label>
            <Input type="number" value={item.grade} onChange={(e) => updateItem(i, 'grade', Number(e.target.value))} />
          </div>
          <div className="space-y-2">
            <Label>Weight (%)</Label>
            <Input type="number" value={item.weight} onChange={(e) => updateItem(i, 'weight', Number(e.target.value))} />
          </div>
          <Button variant="ghost" onClick={() => removeItem(i)} disabled={items.length === 1}>Remove</Button>
        </div>
      ))}

      <Button onClick={addItem} variant="outline">Add Item</Button>

      <Button onClick={calculate} className="gap-2 w-full">
        <Award className="h-4 w-4" />
        Calculate Grade
      </Button>

      {result && (
        <div className="grid grid-cols-2 gap-4">
          <Card className="text-center">
            <CardContent className="pt-4">
              <p className="text-sm text-muted-foreground">Weighted Average</p>
              <p className="text-3xl font-bold">{result.weightedAverage}%</p>
            </CardContent>
          </Card>
          <Card className="text-center bg-gradient-to-br from-cyan-500 to-blue-500 text-white">
            <CardContent className="pt-4">
              <p className="text-sm opacity-90">Letter Grade</p>
              <p className="text-4xl font-bold">{result.letterGrade}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
