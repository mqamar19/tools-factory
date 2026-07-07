'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export default function UrlEncoder() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const encode = () => {
    try {
      const encoded = encodeURIComponent(input);
      setOutput(encoded);
      toast.success('URL encoded successfully');
    } catch (e) {
      toast.error('Encoding failed');
    }
  };

  const decode = () => {
    try {
      const decoded = decodeURIComponent(input);
      setOutput(decoded);
      toast.success('URL decoded successfully');
    } catch (e) {
      toast.error('Invalid URL-encoded string');
    }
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
          onClick={() => {
            setMode('encode');
            setOutput('');
          }}
        >
          Encode
        </Button>
        <Button
          variant={mode === 'decode' ? 'default' : 'outline'}
          onClick={() => {
            setMode('decode');
            setOutput('');
          }}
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
            toast.success('Copied to clipboard');
          }}
          disabled={!output}
        >
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">
            {mode === 'encode' ? 'Plain Text/URL Input' : 'Encoded URL Input'}
          </label>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'encode' ? 'https://example.com/path?query=hello world' : 'https%3A%2F%2Fexample.com%2Fpath%3Fquery%3Dhello%20world'}
            className="min-h-[300px] font-mono text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            {mode === 'encode' ? 'Encoded URL Output' : 'Decoded URL Output'}
          </label>
          <Textarea
            value={output}
            readOnly
            placeholder="Output will appear here..."
            className="min-h-[300px] font-mono text-sm bg-muted"
          />
        </div>
      </div>
    </div>
  );
}
