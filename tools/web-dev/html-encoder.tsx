'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export default function HtmlEncoder() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const htmlEntities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };

  const encode = () => {
    let result = input;
    result = result.replace(/&/g, '&amp;');
    result = result.replace(/</g, '&lt;');
    result = result.replace(/>/g, '&gt;');
    result = result.replace(/"/g, '&quot;');
    result = result.replace(/'/g, '&#39;');
    setOutput(result);
    toast.success('HTML entities encoded');
  };

  const decode = () => {
    let result = input;
    result = result.replace(/&lt;/g, '<');
    result = result.replace(/&gt;/g, '>');
    result = result.replace(/&quot;/g, '"');
    result = result.replace(/&#39;/g, "'");
    result = result.replace(/&amp;/g, '&');
    setOutput(result);
    toast.success('HTML entities decoded');
  };

  const convert = () => {
    if (mode === 'encode') {
      encode();
    } else {
      decode();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button
          variant={mode === 'encode' ? 'default' : 'outline'}
          onClick={() => setMode('encode')}
        >
          Encode
        </Button>
        <Button
          variant={mode === 'decode' ? 'default' : 'outline'}
          onClick={() => setMode('decode')}
        >
          Decode
        </Button>
        <Button onClick={convert} className="gap-2 ml-4">
          <ArrowRight className="h-4 w-4" />
          {mode === 'encode' ? 'Encode' : 'Decode'}
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            navigator.clipboard.writeText(output);
            toast.success('Copied');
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
          <label className="text-sm font-medium">Input</label>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'encode' ? '<div class="test">Hello</div>' : '&lt;div class=&quot;test&quot;&gt;Hello&lt;/div&gt;'}
            className="min-h-[250px] font-mono text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Output</label>
          <Textarea
            value={output}
            readOnly
            placeholder="Output will appear here..."
            className="min-h-[250px] font-mono text-sm bg-muted"
          />
        </div>
      </div>
    </div>
  );
}
