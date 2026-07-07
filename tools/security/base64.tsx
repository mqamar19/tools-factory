'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export default function Base64() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [error, setError] = useState('');

  const encode = () => {
    try {
      const encoded = btoa(unescape(encodeURIComponent(input)));
      setOutput(encoded);
      setError('');
      toast.success('Encoded successfully');
    } catch (e) {
      setError('Encoding failed');
      setOutput('');
    }
  };

  const decode = () => {
    try {
      const decoded = decodeURIComponent(escape(atob(input)));
      setOutput(decoded);
      setError('');
      toast.success('Decoded successfully');
    } catch (e) {
      setError('Invalid Base64 string');
      setOutput('');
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
            setError('');
          }}
        >
          Encode
        </Button>
        <Button
          variant={mode === 'decode' ? 'default' : 'outline'}
          onClick={() => {
            setMode('decode');
            setOutput('');
            setError('');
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
            {mode === 'encode' ? 'Plain Text Input' : 'Base64 Input'}
          </label>
          <Textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setError('');
            }}
            placeholder={mode === 'encode' ? 'Hello World' : 'SGVsbG8gV29ybGQ='}
            className="min-h-[300px] font-mono text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            {mode === 'encode' ? 'Base64 Output' : 'Plain Text Output'}
          </label>
          {error ? (
            <div className="min-h-[300px] rounded-md border border-destructive/50 bg-destructive/10 p-4">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          ) : (
            <Textarea
              value={output}
              readOnly
              placeholder="Output will appear here..."
              className="min-h-[300px] font-mono text-sm bg-muted"
            />
          )}
        </div>
      </div>
    </div>
  );
}
