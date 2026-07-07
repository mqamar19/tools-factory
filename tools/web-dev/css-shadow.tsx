'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Box, Copy } from 'lucide-react';
import { toast } from 'sonner';

export default function CssShadow() {
  const [shadow, setShadow] = useState({
    hOffset: 10,
    vOffset: 10,
    blur: 20,
    spread: 0,
    color: '#000000',
    opacity: 25,
    inset: false,
  });
  const [css, setCss] = useState('');

  const generateShadow = () => {
    const hex = shadow.color;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const rgba = `rgba(${r}, ${g}, ${b}, ${shadow.opacity / 100})`;

    const shadowStr = `${shadow.inset ? 'inset ' : ''}${shadow.hOffset}px ${shadow.vOffset}px ${shadow.blur}px ${shadow.spread}px ${rgba}`;

    setCss(`box-shadow: ${shadowStr};`);
    toast.success('Shadow generated');
  };

  const previewStyle = {
    width: '200px',
    height: '100px',
    backgroundColor: 'white',
    boxShadow: `${shadow.inset ? 'inset ' : ''}${shadow.hOffset}px ${shadow.vOffset}px ${shadow.blur}px ${shadow.spread}px rgba(${parseInt(shadow.color.slice(1, 3), 16)}, ${parseInt(shadow.color.slice(3, 5), 16)}, ${parseInt(shadow.color.slice(5, 7), 16)}, ${shadow.opacity / 100})`,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Horizontal Offset: {shadow.hOffset}px</Label>
          <Input
            type="range"
            min="-50"
            max="50"
            value={shadow.hOffset}
            onChange={(e) => setShadow({ ...shadow, hOffset: Number(e.target.value) })}
          />
        </div>

        <div className="space-y-2">
          <Label>Vertical Offset: {shadow.vOffset}px</Label>
          <Input
            type="range"
            min="-50"
            max="50"
            value={shadow.vOffset}
            onChange={(e) => setShadow({ ...shadow, vOffset: Number(e.target.value) })}
          />
        </div>

        <div className="space-y-2">
          <Label>Blur: {shadow.blur}px</Label>
          <Input
            type="range"
            min="0"
            max="100"
            value={shadow.blur}
            onChange={(e) => setShadow({ ...shadow, blur: Number(e.target.value) })}
          />
        </div>

        <div className="space-y-2">
          <Label>Spread: {shadow.spread}px</Label>
          <Input
            type="range"
            min="-50"
            max="50"
            value={shadow.spread}
            onChange={(e) => setShadow({ ...shadow, spread: Number(e.target.value) })}
          />
        </div>

        <div className="space-y-2">
          <Label>Opacity: {shadow.opacity}%</Label>
          <Input
            type="range"
            min="0"
            max="100"
            value={shadow.opacity}
            onChange={(e) => setShadow({ ...shadow, opacity: Number(e.target.value) })}
          />
        </div>

        <div className="space-y-2">
          <Label>Color</Label>
          <Input
            type="color"
            value={shadow.color}
            onChange={(e) => setShadow({ ...shadow, color: e.target.value })}
          />
        </div>
      </div>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={shadow.inset}
          onChange={(e) => setShadow({ ...shadow, inset: e.target.checked })}
        />
        <span>Inset shadow</span>
      </label>

      <Button onClick={generateShadow} className="gap-2">
        <Box className="h-4 w-4" />
        Generate CSS
      </Button>

      <div className="flex justify-center p-8 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-lg">
        <div style={previewStyle} className="rounded-lg" />
      </div>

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
