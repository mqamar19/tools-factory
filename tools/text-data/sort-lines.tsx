'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, ArrowDownUp } from 'lucide-react';
import { toast } from 'sonner';

export default function SortLines() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [order, setOrder] = useState<'asc' | 'desc' | 'random'>('asc');
  const [sortBy, setSortBy] = useState<'alpha' | 'length' | 'numeric'>('alpha');

  const sortLines = () => {
    let lines = input.split('\n');

    if (order === 'random') {
      // Fisher-Yates shuffle
      for (let i = lines.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lines[i], lines[j]] = [lines[j], lines[i]];
      }
    } else {
      lines.sort((a, b) => {
        let comparison = 0;

        switch (sortBy) {
          case 'length':
            comparison = a.length - b.length;
            break;
          case 'numeric':
            comparison = parseFloat(a) - parseFloat(b);
            break;
          default:
            comparison = a.localeCompare(b);
        }

        return order === 'desc' ? -comparison : comparison;
      });
    }

    setOutput(lines.join('\n'));
    toast.success('Lines sorted successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 items-center">
        <Select value={order} onValueChange={(v: any) => setOrder(v)}>
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="asc">A-Z</SelectItem>
            <SelectItem value="desc">Z-A</SelectItem>
            <SelectItem value="random">Random</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={(v: any) => setSortBy(v)}>
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="alpha">Alphabetically</SelectItem>
            <SelectItem value="length">By Length</SelectItem>
            <SelectItem value="numeric">Numerically</SelectItem>
          </SelectContent>
        </Select>

        <Button onClick={sortLines} className="gap-2">
          <ArrowDownUp className="h-4 w-4" />
          Sort Lines
        </Button>

        <Button
          variant="outline"
          onClick={() => {
            navigator.clipboard.writeText(output);
            toast.success('Copied to clipboard');
          }}
          disabled={!output}
          className="ml-auto"
        >
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Input (one item per line)</label>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="cherry&#10;apple&#10;banana"
            className="min-h-[400px] font-mono"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Sorted Output</label>
          <Textarea
            value={output}
            readOnly
            placeholder="Sorted lines will appear here..."
            className="min-h-[400px] font-mono bg-muted"
          />
        </div>
      </div>
    </div>
  );
}
