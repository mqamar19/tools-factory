'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Cloud } from 'lucide-react';

export default function WordCloud() {
  const [text, setText] = useState('');
  const [words, setWords] = useState<{ word: string; size: number; color: string }[]>([]);

  const colors = [
    '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f97316',
    '#10b981', '#14b8a6', '#6366f1', '#f43f5e', '#84cc16',
  ];

  const generate = () => {
    const wordMap: Record<string, number> = {};
    const wordsArray = text.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];

    wordsArray.forEach(word => {
      wordMap[word] = (wordMap[word] || 0) + 1;
    });

    const sorted = Object.entries(wordMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 50);

    const maxCount = sorted[0]?.[1] || 1;

    const cloudWords = sorted.map(([word, count], i) => ({
      word,
      size: Math.max(12, (count / maxCount) * 48),
      color: colors[i % colors.length],
    }));

    setWords(cloudWords);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium">Enter Text</label>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your text here..."
          className="min-h-[150px]"
        />
      </div>

      <Button onClick={generate} className="gap-2">
        <Cloud className="h-4 w-4" />
        Generate Word Cloud
      </Button>

      <Card className="min-h-[400px] p-8">
        <div className="flex flex-wrap items-center justify-center gap-4">
          {words.map((w, i) => (
            <span
              key={i}
              style={{
                fontSize: `${w.size}px`,
                color: w.color,
                fontWeight: w.size > 30 ? 'bold' : 'normal',
              }}
              className="transition-transform hover:scale-110 cursor-default"
            >
              {w.word}
            </span>
          ))}
        </div>
      </Card>
    </div>
  );
}
