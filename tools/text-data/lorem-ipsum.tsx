'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

const loremWords = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
  'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
  'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'
];

function generateLorem(paragraphs: number, type: string): string {
  const result: string[] = [];

  for (let p = 0; p < paragraphs; p++) {
    let sentenceCount = Math.floor(Math.random() * 3) + 4; // 4-6 sentences
    if (type === 'sentence') sentenceCount = 1;
    if (type === 'word') return loremWords.slice(0, 10).join(' ');

    const paragraph: string[] = [];

    for (let s = 0; s < sentenceCount; s++) {
      const wordCount = Math.floor(Math.random() * 10) + 8; // 8-17 words
      const sentence: string[] = [];

      for (let w = 0; w < wordCount; w++) {
        const word = loremWords[Math.floor(Math.random() * loremWords.length)];
        if (w === 0) {
          sentence.push(word.charAt(0).toUpperCase() + word.slice(1));
        } else {
          sentence.push(word);
        }
      }
      paragraph.push(sentence.join(' ') + '.');
    }

    result.push(paragraph.join(' '));
  }

  if (type === 'sentence') return result[0]?.split('.')[0] + '.' || '';
  return result.join('\n\n');
}

export default function LoremIpsum() {
  const [output, setOutput] = useState(generateLorem(3, 'paragraph'));
  const [count, setCount] = useState('3');
  const [type, setType] = useState('paragraph');

  const handleGenerate = () => {
    const num = parseInt(count) || 1;
    setOutput(generateLorem(num, type));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Generate</label>
          <Select value={count} onValueChange={setCount}>
            <SelectTrigger className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="paragraph">Paragraphs</SelectItem>
            <SelectItem value="sentence">Sentences</SelectItem>
            <SelectItem value="word">Words</SelectItem>
          </SelectContent>
        </Select>

        <Button onClick={handleGenerate} className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Generate
        </Button>

        <Button
          variant="outline"
          onClick={() => {
            navigator.clipboard.writeText(output);
            toast.success('Copied to clipboard');
          }}
        >
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </Button>
      </div>

      <Textarea
        value={output}
        onChange={(e) => setOutput(e.target.value)}
        className="min-h-[300px]"
      />
    </div>
  );
}
