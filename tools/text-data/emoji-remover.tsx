'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, Smile } from 'lucide-react';
import { toast } from 'sonner';

export default function EmojiRemover() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const emojiRegex = /[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{FE00}-\u{FE0F}]|[\u{1F900}-\u{1FAFF}]|[\u{1F000}-\u{1F02F}]|[\u{1F0A0}-\u{1F0FF}]|[\u{238C}-\u{2454}]|[\u{20D0}-\u{20FF}]/gu;

  const removeEmojis = () => {
    const cleaned = input.replace(emojiRegex, '');
    setOutput(cleaned);

    const removed = input.length - cleaned.length;
    toast.success(`Removed ${removed} emoji(s)`);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button onClick={removeEmojis} className="gap-2">
          <Smile className="h-4 w-4" />
          Remove Emojis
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
          Copy Result
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Input Text (with emojis)</label>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Hello 👋 World 🌍 How are you? 😊"
            className="min-h-[300px]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Output (emojis removed)</label>
          <Textarea
            value={output}
            readOnly
            placeholder="Clean text will appear here..."
            className="min-h-[300px] bg-muted"
          />
        </div>
      </div>
    </div>
  );
}
