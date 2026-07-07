'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Palette, Copy } from 'lucide-react';
import { toast } from 'sonner';

export default function ColorConverter() {
  const [hex, setHex] = useState('#06b6d4');
  const [rgb, setRgb] = useState({ r: 6, g: 182, b: 212 });
  const [hsl, setHsl] = useState({ h: 188, s: 94, l: 43 });
  const [pickerColor, setPickerColor] = useState('#06b6d4');

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16),
    } : null;
  };

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  };

  const updateFromHex = (newHex: string) => {
    setHex(newHex);
    const newRgb = hexToRgb(newHex);
    if (newRgb) {
      setRgb(newRgb);
      setHsl(rgbToHsl(newRgb.r, newRgb.g, newRgb.b));
    }
  };

  const updateFromPicker = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value;
    setPickerColor(newColor);
    updateFromHex(newColor);
  };

  const copyValue = (value: string) => {
    navigator.clipboard.writeText(value);
    toast.success('Copied');
  };

  return (
    <div className="space-y-6 max-w-lg mx-auto">
      <div className="flex gap-4 items-center">
        <input
          type="color"
          value={pickerColor}
          onChange={updateFromPicker}
          className="w-20 h-20 rounded cursor-pointer"
        />
        <div
          className="w-20 h-20 rounded border"
          style={{ backgroundColor: hex }}
        />
      </div>

      <div className="space-y-4">
        <Card>
          <CardContent className="pt-4 flex items-center justify-between">
            <div className="space-y-1">
              <Label>HEX</Label>
              <Input
                value={hex}
                onChange={(e) => updateFromHex(e.target.value)}
                className="font-mono w-32"
              />
            </div>
            <Button variant="ghost" size="sm" onClick={() => copyValue(hex)}>
              <Copy className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4 flex items-center justify-between">
            <div className="space-y-1">
              <Label>RGB</Label>
              <div className="font-mono">
                rgb({rgb.r}, {rgb.g}, {rgb.b})
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => copyValue(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`)}>
              <Copy className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4 flex items-center justify-between">
            <div className="space-y-1">
              <Label>HSL</Label>
              <div className="font-mono">
                hsl({hsl.h}, {hsl.s}%, {hsl.l}%)
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={() => copyValue(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`)}>
              <Copy className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-2 text-sm">
        <div className="text-center">
          <span className="text-muted-foreground">R: </span>
          <span className="font-mono font-medium">{rgb.r}</span>
        </div>
        <div className="text-center">
          <span className="text-muted-foreground">G: </span>
          <span className="font-mono font-medium">{rgb.g}</span>
        </div>
        <div className="text-center">
          <span className="text-muted-foreground">B: </span>
          <span className="font-mono font-medium">{rgb.b}</span>
        </div>
      </div>
    </div>
  );
}
