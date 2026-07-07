'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Palette, Copy } from 'lucide-react';
import { toast } from 'sonner';

export default function CssGradient() {
  const [angle, setAngle] = useState(90);
  const [type, setType] = useState<'linear' | 'radial'>('linear');
  const [stops, setStops] = useState([
    { color: '#06b6d4', position: 0 },
    { color: '#3b82f6', position: 50 },
    { color: '#8b5cf6', position: 100 },
  ]);
  const [css, setCss] = useState('');

  const generateGradient = () => {
    const stopsStr = stops.map(s => `${s.color} ${s.position}%`).join(', ');
    const gradient = type === 'linear'
      ? `linear-gradient(${angle}deg, ${stopsStr})`
      : `radial-gradient(circle, ${stopsStr})`;

    setCss(`background: ${gradient};`);
    toast.success('Gradient generated');
  };

  const addStop = () => {
    const newColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    const newPosition = stops.length > 0 ? (stops[stops.length - 1].position + 25) % 100 : 0;
    setStops([...stops, { color: newColor, position: Math.min(newPosition, 100) }]);
  };

  const removeStop = (index: number) => {
    setStops(stops.filter((_, i) => i !== index));
  };

  const updateStop = (index: number, key: 'color' | 'position', value: string | number) => {
    const newStops = [...stops];
    newStops[index] = { ...newStops[index], [key]: value };
    setStops(newStops);
  };

  const previewStyle = {
    background: type === 'linear'
      ? `linear-gradient(${angle}deg, ${stops.map(s => `${s.color} ${s.position}%`).join(', ')})`
      : `radial-gradient(circle, ${stops.map(s => `${s.color} ${s.position}%`).join(', ')})`,
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button
          variant={type === 'linear' ? 'default' : 'outline'}
          onClick={() => setType('linear')}
        >
          Linear
        </Button>
        <Button
          variant={type === 'radial' ? 'default' : 'outline'}
          onClick={() => setType('radial')}
        >
          Radial
        </Button>
        <Button onClick={addStop} variant="outline" className="ml-auto">
          Add Color
        </Button>
      </div>

      {type === 'linear' && (
        <div className="space-y-2">
          <label className="text-sm font-medium">Angle: {angle}deg</label>
          <input
            type="range"
            min="0"
            max="360"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="w-full"
          />
        </div>
      )}

      <div className="space-y-4">
        {stops.map((stop, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type="color"
              value={stop.color}
              onChange={(e) => updateStop(index, 'color', e.target.value)}
              className="w-12 h-10 rounded cursor-pointer"
            />
            <input
              type="number"
              value={stop.position}
              onChange={(e) => updateStop(index, 'position', Number(e.target.value))}
              min="0"
              max="100"
              className="w-16 border rounded px-2 py-1"
            />
            <span className="text-sm">%</span>
            {stops.length > 2 && (
              <Button variant="ghost" size="sm" onClick={() => removeStop(index)}>
                Remove
              </Button>
            )}
          </div>
        ))}
      </div>

      <Button onClick={generateGradient} className="gap-2">
        <Palette className="h-4 w-4" />
        Generate CSS
      </Button>

      <div className="aspect-video rounded-lg" style={previewStyle} />

      {css && (
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">CSS Code</span>
              <Button variant="ghost" size="sm" onClick={() => {
                navigator.clipboard.writeText(css);
                toast.success('Copied');
              }}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <pre className="p-3 bg-muted rounded font-mono text-sm">{css}</pre>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
