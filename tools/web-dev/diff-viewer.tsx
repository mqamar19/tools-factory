'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Diff, Copy } from 'lucide-react';
import { toast } from 'sonner';

export default function DiffViewer() {
  const [left, setLeft] = useState('');
  const [right, setRight] = useState('');
  const [diff, setDiff] = useState<{ type: 'same' | 'left' | 'right'; text: string }[]>([]);

  const computeDiff = () => {
    const leftLines = left.split('\n');
    const rightLines = right.split('\n');

    const result: { type: 'same' | 'left' | 'right'; text: string }[] = [];

    const maxLen = Math.max(leftLines.length, rightLines.length);

    for (let i = 0; i < maxLen; i++) {
      const leftLine = leftLines[i] || '';
      const rightLine = rightLines[i] || '';

      if (leftLine === rightLine) {
        result.push({ type: 'same', text: leftLine });
      } else {
        if (leftLine) result.push({ type: 'left', text: leftLine });
        if (rightLine) result.push({ type: 'right', text: rightLine });
      }
    }

    setDiff(result);
    toast.success('Diff computed');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Original</label>
          <Textarea
            value={left}
            onChange={(e) => setLeft(e.target.value)}
            placeholder="Original text..."
            className="min-h-[200px] font-mono text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Modified</label>
          <Textarea
            value={right}
            onChange={(e) => setRight(e.target.value)}
            placeholder="Modified text..."
            className="min-h-[200px] font-mono text-sm"
          />
        </div>
      </div>

      <Button onClick={computeDiff} className="gap-2">
        <Diff className="h-4 w-4" />
        Compare
      </Button>

      {diff.length > 0 && (
        <Card>
          <CardContent className="pt-4">
            <div className="space-y-1 font-mono text-sm">
              {diff.map((line, i) => (
                <div
                  key={i}
                  className={`px-3 py-1 rounded ${
                    line.type === 'left'
                      ? 'bg-red-100 dark:bg-red-950/30 text-red-700 dark:text-red-300'
                      : line.type === 'right'
                      ? 'bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-300'
                      : 'bg-muted/50'
                  }`}
                >
                  <span className="mr-2 opacity-50">
                    {line.type === 'left' ? '-' : line.type === 'right' ? '+' : ' '}
                  </span>
                  {line.text || '\u00A0'}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
