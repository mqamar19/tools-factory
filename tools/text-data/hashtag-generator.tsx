'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent } from '@/components/ui/card';
import { Copy, Hash, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export default function HashtagGenerator() {
  const [text, setText] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [options, setOptions] = useState({
    includeOriginal: true,
    lowercase: true,
    underscores: false,
    removeSpecial: true,
  });

  const generateHashtags = () => {
    if (!text.trim()) {
      toast.error('Please enter some text');
      return;
    }

    const words = text.match(/\b\w+\b/g) || [];
    let tags: string[] = [];

    // Generate individual word hashtags
    words.forEach(word => {
      if (word.length >= 3) {
        let cleanWord = word;
        if (options.removeSpecial) {
          cleanWord = word.replace(/[^a-zA-Z0-9]/g, '');
        }
        if (options.lowercase) {
          cleanWord = cleanWord.toLowerCase();
        }
        if (cleanWord && cleanWord.length >= 3) {
          tags.push(cleanWord);
        }
      }
    });

    // Generate multi-word combinations
    if (words.length >= 2) {
      for (let i = 0; i < words.length - 1; i++) {
        const combo = words.slice(i, i + 2).join('');
        if (combo.length >= 3) {
          let cleanCombo = combo;
          if (options.removeSpecial) {
            cleanCombo = combo.replace(/[^a-zA-Z0-9]/g, '');
          }
          if (options.lowercase) {
            cleanCombo = cleanCombo.toLowerCase();
          }
          tags.push(cleanCombo);
        }
      }
    }

    // Add original phrase
    if (options.includeOriginal) {
      let cleanText = text.replace(/\s+/g, '');
      if (options.removeSpecial) {
        cleanText = cleanText.replace(/[^a-zA-Z0-9]/g, '');
      }
      if (options.lowercase) {
        cleanText = cleanText.toLowerCase();
      }
      tags.unshift(cleanText);
    }

    // Remove duplicates and filter valid tags
    const uniqueTags = Array.from(new Set(tags)).filter(tag => tag.length >= 3 && tag.length <= 30);

    // Format hashtags
    const formattedTags = uniqueTags.map(tag => {
      if (options.underscores) {
        // Add underscores between capital letters for camelCase
        return tag.replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase();
      }
      return tag;
    });

    setHashtags(formattedTags);
    toast.success(`Generated ${formattedTags.length} hashtags`);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(hashtags.map(t => `#${t}`).join(' '));
    toast.success('Copied all hashtags');
  };

  const copySingle = (tag: string) => {
    navigator.clipboard.writeText(`#${tag}`);
    toast.success('Copied hashtag');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Object.entries(options).map(([key, value]) => (
          <div key={key} className="flex items-center space-x-2">
            <Switch
              checked={value}
              onCheckedChange={(checked) => setOptions({ ...options, [key]: checked })}
            />
            <Label className="capitalize text-sm">{key.replace(/([A-Z])/g, ' $1').trim()}</Label>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Enter your text</label>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your content here to generate relevant hashtags..."
          className="min-h-[150px]"
        />
      </div>

      <div className="flex gap-2">
        <Button onClick={generateHashtags} className="gap-2">
          <Hash className="h-4 w-4" />
          Generate Hashtags
        </Button>
        <Button variant="outline" onClick={copyAll} disabled={!hashtags.length}>
          <Copy className="h-4 w-4 mr-2" />
          Copy All
        </Button>
      </div>

      {hashtags.length > 0 && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-2">
              {hashtags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => copySingle(tag)}
                  className="px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full text-sm hover:opacity-90 transition-opacity cursor-pointer"
                >
                  #{tag}
                </button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              {hashtags.length} hashtags generated. Click any hashtag to copy it.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
