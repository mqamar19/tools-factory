'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { BarChart } from 'lucide-react';

interface DataRow {
  label: string;
  value1: number;
  value2: number;
}

export default function GraphMaker() {
  const [chartType, setChartType] = useState<'bar' | 'line' | 'pie'>('bar');
  const [data, setData] = useState<DataRow[]>([
    { label: 'A', value1: 10, value2: 5 },
    { label: 'B', value1: 20, value2: 15 },
    { label: 'C', value1: 30, value2: 25 },
  ]);

  const addRow = () => {
    setData([...data, { label: String.fromCharCode(65 + data.length), value1: 0, value2: 0 }]);
  };

  const updateRow = (index: number, field: keyof DataRow, value: string | number) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    setData(updated);
  };

  const maxValue = Math.max(...data.map((d) => Math.max(d.value1, d.value2)));

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button variant={chartType === 'bar' ? 'default' : 'outline'} onClick={() => setChartType('bar')}>Bar</Button>
        <Button variant={chartType === 'line' ? 'default' : 'outline'} onClick={() => setChartType('line')}>Line</Button>
        <Button variant={chartType === 'pie' ? 'default' : 'outline'} onClick={() => setChartType('pie')}>Pie</Button>
        <Button variant="outline" onClick={addRow} className="ml-auto">Add Row</Button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <Label>Label</Label>
        <Label>Value 1</Label>
        <Label>Value 2</Label>
        <div></div>
        {data.map((row, i) => (
          <>
            <Input key={`l${i}`} value={row.label} onChange={(e) => updateRow(i, 'label', e.target.value)} className="w-20" />
            <Input key={`v1${i}`} value={row.value1} onChange={(e) => updateRow(i, 'value1', Number(e.target.value))} type="number" className="w-20" />
            <Input key={`v2${i}`} value={row.value2} onChange={(e) => updateRow(i, 'value2', Number(e.target.value))} type="number" className="w-20" />
            <Button key={`d${i}`} variant="ghost" size="sm" onClick={() => setData(data.filter((_, idx) => idx !== i))} disabled={data.length <= 1}>x</Button>
          </>
        ))}
      </div>

      <Card className="p-8">
        <CardContent className="pt-4">
          {chartType === 'bar' && (
            <div className="flex items-end justify-around gap-4 h-64">
              {data.map((d, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div className="flex gap-1 items-end h-48">
                    <div
                      className="w-8 bg-cyan-500 rounded-t"
                      style={{ height: `${(d.value1 / maxValue) * 100}%` }}
                    />
                    <div
                      className="w-8 bg-blue-500 rounded-t"
                      style={{ height: `${(d.value2 / maxValue) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm">{d.label}</span>
                </div>
              ))}
            </div>
          )}

          {chartType === 'line' && (
            <svg className="w-full h-64" viewBox="0 0 300 200">
              <polyline
                fill="none"
                stroke="#06b6d4"
                strokeWidth="2"
                points={data.map((d, i) => `${i * 40 + 20},${180 - (d.value1 / maxValue) * 150}`).join(' ')}
              />
              <polyline
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2"
                points={data.map((d, i) => `${i * 40 + 20},${180 - (d.value2 / maxValue) * 150}`).join(' ')}
              />
              {data.map((d, i) => (
                <text key={i} x={i * 40 + 20} y={195} textAnchor="middle" className="text-xs">{d.label}</text>
              ))}
            </svg>
          )}

          {chartType === 'pie' && (
            <div className="flex justify-center">
              <svg className="w-48 h-48" viewBox="0 0 200 200">
                {(() => {
                  const total = data.reduce((a, b) => a + b.value1, 0);
                  let startAngle = 0;
                  const colors = ['#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f97316', '#10b981'];
                  return data.map((d, i) => {
                    const sliceAngle = (d.value1 / total) * 360;
                    const endAngle = startAngle + sliceAngle;
                    const x1 = 100 + 80 * Math.cos((startAngle * Math.PI) / 180);
                    const y1 = 100 + 80 * Math.sin((startAngle * Math.PI) / 180);
                    const x2 = 100 + 80 * Math.cos((endAngle * Math.PI) / 180);
                    const y2 = 100 + 80 * Math.sin((endAngle * Math.PI) / 180);
                    const largeArc = sliceAngle > 180 ? 1 : 0;
                    const path = `M100,100 L${x1},${y1} A80,80 0 ${largeArc},1 ${x2},${y2} Z`;
                    startAngle = endAngle;
                    return <path key={i} d={path} fill={colors[i % colors.length]} />;
                  });
                })()}
              </svg>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
