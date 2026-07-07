'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Binary } from 'lucide-react';
import { toast } from 'sonner';

export default function NumberBase() {
  const [input, setInput] = useState('');
  const [inputBase, setInputBase] = useState<'2' | '8' | '10' | '16'>('10');
  const [results, setResults] = useState<{ binary: string; octal: string; decimal: string; hex: string } | null>(null);

  const convert = () => {
    if (!input.trim()) return;

    let decimal: number;
    const cleanInput = input.trim().toUpperCase();

    try {
      switch (inputBase) {
        case '2':
          if (!/^[01]+$/.test(cleanInput)) throw new Error('Invalid binary');
          decimal = parseInt(cleanInput, 2);
          break;
        case '8':
          if (!/^[0-7]+$/.test(cleanInput)) throw new Error('Invalid octal');
          decimal = parseInt(cleanInput, 8);
          break;
        case '10':
          if (!/^[0-9]+$/.test(cleanInput)) throw new Error('Invalid decimal');
          decimal = parseInt(cleanInput, 10);
          break;
        case '16':
          if (!/^[0-9A-F]+$/.test(cleanInput)) throw new Error('Invalid hex');
          decimal = parseInt(cleanInput, 16);
          break;
        default:
          decimal = 0;
      }

      setResults({
        binary: decimal.toString(2),
        octal: decimal.toString(8),
        decimal: decimal.toString(10),
        hex: decimal.toString(16).toUpperCase(),
      });
      toast.success('Converted');
    } catch (e) {
      toast.error((e as Error).message);
    }
  };

  const bases = [
    { key: 'binary', label: 'Binary (Base 2)', value: '2' },
    { key: 'octal', label: 'Octal (Base 8)', value: '8' },
    { key: 'decimal', label: 'Decimal (Base 10)', value: '10' },
    { key: 'hex', label: 'Hexadecimal (Base 16)', value: '16' },
  ];

  return (
    <div className="space-y-6 max-w-lg mx-auto">
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a number"
          className="font-mono"
        />
        <select
          value={inputBase}
          onChange={(e) => setInputBase(e.target.value as any)}
          className="border rounded px-3 bg-background"
        >
          {bases.map(b => (
            <option key={b.value} value={b.value}>Base {b.value}</option>
          ))}
        </select>
      </div>

      <Button onClick={convert} className="w-full gap-2">
        <Binary className="h-4 w-4" />
        Convert
      </Button>

      {results && (
        <div className="space-y-2">
          {[
            { label: 'Binary', value: results.binary, prefix: '0b' },
            { label: 'Octal', value: results.octal, prefix: '0o' },
            { label: 'Decimal', value: results.decimal, prefix: '' },
            { label: 'Hexadecimal', value: results.hex, prefix: '0x' },
          ].map((r) => (
            <Card key={r.label}>
              <CardContent className="pt-4 flex justify-between items-center">
                <div>
                  <p className="text-sm text-muted-foreground">{r.label}</p>
                  <p className="font-mono text-lg">
                    {r.prefix && <span className="text-muted-foreground">{r.prefix}</span>}
                    {r.value}
                  </p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => {
                  navigator.clipboard.writeText(r.value);
                  toast.success('Copied');
                }}>
                  Copy
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
