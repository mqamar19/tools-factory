'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Copy, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export default function StringGenerator() {
  const [length, setLength] = useState(16);
  const [count, setCount] = useState(5);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: false,
  });
  const [output, setOutput] = useState('');

  const generateStrings = () => {
    let chars = '';
    if (options.uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (options.lowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (options.numbers) chars += '0123456789';
    if (options.symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (!chars) {
      toast.error('Please select at least one character type');
      return;
    }

    const strings: string[] = [];
    for (let i = 0; i < count; i++) {
      let str = '';
      for (let j = 0; j < length; j++) {
        str += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      strings.push(str);
    }
    setOutput(strings.join('\n'));
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>String Length: {length}</Label>
          <Input
            type="range"
            min={4}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        <div className="space-y-2">
          <Label>Number of Strings: {count}</Label>
          <Input
            type="range"
            min={1}
            max={50}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Object.entries(options).map(([key, value]) => (
          <div key={key} className="flex items-center space-x-2">
            <Switch
              checked={value}
              onCheckedChange={(checked) => setOptions({ ...options, [key]: checked })}
            />
            <Label className="capitalize">{key}</Label>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <Button onClick={generateStrings} className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Generate
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            navigator.clipboard.writeText(output);
            toast.success('Copied to clipboard');
          }}
          disabled={!output}
        >
          <Copy className="h-4 w-4 mr-2" />
          Copy All
        </Button>
      </div>

      <Textarea
        value={output}
        readOnly
        placeholder="Generated strings will appear here..."
        className="min-h-[200px] font-mono"
      />
    </div>
  );
}
