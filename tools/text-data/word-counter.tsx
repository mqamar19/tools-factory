'use client';

import { useState, useEffect } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Copy, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function WordCounter() {
  const [text, setText] = useState('');

  const stats = {
    characters: text.length,
    charactersNoSpace: text.replace(/\s/g, '').length,
    words: text.trim() === '' ? 0 : text.trim().split(/\s+/).length,
    sentences: text.trim() === '' ? 0 : text.split(/[.!?]+/).filter(s => s.trim()).length,
    paragraphs: text.trim() === '' ? 0 : text.split(/\n\n+/).filter(p => p.trim()).length,
    lines: text.trim() === '' ? 0 : text.split('\n').filter(l => l.trim()).length,
  };

  const readingTime = Math.ceil(stats.words / 200); // 200 words per minute
  const speakingTime = Math.ceil(stats.words / 150); // 150 words per minute

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {[
          { label: 'Characters', value: stats.characters },
          { label: 'No Spaces', value: stats.charactersNoSpace },
          { label: 'Words', value: stats.words },
          { label: 'Sentences', value: stats.sentences },
          { label: 'Paragraphs', value: stats.paragraphs },
          { label: 'Lines', value: stats.lines },
        ].map((stat) => (
          <Card key={stat.label} className="bg-white/60 dark:bg-slate-900/60">
            <CardContent className="pt-4 pb-3 text-center">
              <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30">
          <CardContent className="pt-4 pb-3">
            <p className="text-lg font-semibold">{readingTime} min</p>
            <p className="text-sm text-muted-foreground">Reading time (200 wpm)</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30">
          <CardContent className="pt-4 pb-3">
            <p className="text-lg font-semibold">{speakingTime} min</p>
            <p className="text-sm text-muted-foreground">Speaking time (150 wpm)</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium">Your Text</label>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setText('')}
              disabled={!text}
            >
              Clear
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                navigator.clipboard.writeText(text);
                toast.success('Copied to clipboard');
              }}
              disabled={!text}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start typing or paste your text here..."
          className="min-h-[300px] font-mono"
        />
      </div>
    </div>
  );
}
