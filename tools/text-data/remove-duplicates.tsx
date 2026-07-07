'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function RemoveDuplicates() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [keepEmpty, setKeepEmpty] = useState(false);
  const [caseSensitive, setCaseSensitive] = useState(true);

  const removeDuplicates = () => {
    const lines = input.split('\n');
    const seen = new Set<string>();
    const result: string[] = [];

    lines.forEach(line => {
      if (!keepEmpty && line.trim() === '') return;

      const compareLine = caseSensitive ? line : line.toLowerCase();

      if (!seen.has(compareLine)) {
        seen.add(compareLine);
        result.push(line);
      }
    });

    setOutput(result.join('\n'));
    const removed = lines.length - result.length;
    toast.success(`Removed ${removed} duplicate(s)`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 items-center">
        <Button onClick={removeDuplicates} className="gap-2">
          <Trash2 className="h-4 w-4" />
          Remove Duplicates
        </Button>

        <label className="flex items-center gap-2 ml-4">
          <input
            type="checkbox"
            checked={keepEmpty}
            onChange={(e) => setKeepEmpty(e.target.checked)}
            className="rounded"
          />
          <span className="text-sm">Keep empty lines</span>
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={caseSensitive}
            onChange={(e) => setCaseSensitive(e.target.checked)}
            className="rounded"
          />
          <span className="text-sm">Case sensitive</span>
        </label>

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
            placeholder="apple&#10;banana&#10;apple&#10;cherry&#10;banana"
            className="min-h-[400px] font-mono"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Output (duplicates removed)</label>
          <Textarea
            value={output}
            readOnly
            placeholder="Unique lines will appear here..."
            className="min-h-[400px] font-mono bg-muted"
          />
        </div>
      </div>
    </div>
  );
}
