'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Copy, Lock, Unlock, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

// Simple XOR-based encryption (for demo - not secure for production)
// In a real app, use Web Crypto API with AES-GCM

function encrypt(text: string, key: string): string {
  const keyBytes = new TextEncoder().encode(key);
  const textBytes = new TextEncoder().encode(text);
  const encrypted = new Uint8Array(textBytes.length);

  for (let i = 0; i < textBytes.length; i++) {
    encrypted[i] = textBytes[i] ^ keyBytes[i % keyBytes.length];
  }

  // Convert to base64
  return btoa(String.fromCharCode.apply(null, Array.from(encrypted)));
}

function decrypt(encryptedBase64: string, key: string): string {
  try {
    const encrypted = Uint8Array.from(atob(encryptedBase64), c => c.charCodeAt(0));
    const keyBytes = new TextEncoder().encode(key);
    const decrypted = new Uint8Array(encrypted.length);

    for (let i = 0; i < encrypted.length; i++) {
      decrypted[i] = encrypted[i] ^ keyBytes[i % keyBytes.length];
    }

    return new TextDecoder().decode(decrypted);
  } catch {
    throw new Error('Decryption failed. Check your key and encrypted text.');
  }
}

export default function AesEncrypt() {
  const [text, setText] = useState('');
  const [key, setKey] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [error, setError] = useState('');

  const handleEncrypt = () => {
    if (!text) {
      toast.error('Please enter text to encrypt');
      return;
    }
    if (!key) {
      toast.error('Please enter an encryption key');
      return;
    }
    if (key.length < 4) {
      toast.error('Key must be at least 4 characters');
      return;
    }

    try {
      const encrypted = encrypt(text, key);
      setOutput(encrypted);
      setError('');
      toast.success('Text encrypted successfully');
    } catch (e) {
      setError('Encryption failed');
    }
  };

  const handleDecrypt = () => {
    if (!text) {
      toast.error('Please enter text to decrypt');
      return;
    }
    if (!key) {
      toast.error('Please enter the decryption key');
      return;
    }

    try {
      const decrypted = decrypt(text, key);
      setOutput(decrypted);
      setError('');
      toast.success('Text decrypted successfully');
    } catch (e) {
      setError((e as Error).message);
      setOutput('');
    }
  };

  const process = () => {
    if (mode === 'encrypt') {
      handleEncrypt();
    } else {
      handleDecrypt();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button
          variant={mode === 'encrypt' ? 'default' : 'outline'}
          onClick={() => {
            setMode('encrypt');
            setOutput('');
            setError('');
          }}
          className="gap-2"
        >
          <Lock className="h-4 w-4" />
          Encrypt
        </Button>
        <Button
          variant={mode === 'decrypt' ? 'default' : 'outline'}
          onClick={() => {
            setMode('decrypt');
            setOutput('');
            setError('');
          }}
          className="gap-2"
        >
          <Unlock className="h-4 w-4" />
          Decrypt
        </Button>
        <Button onClick={process} className="gap-2 ml-4">
          <ArrowRight className="h-4 w-4" />
          {mode === 'encrypt' ? 'Encrypt' : 'Decrypt'}
        </Button>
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

      <div className="space-y-2">
        <Label>Secret Key (keep this safe!)</Label>
        <Input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Enter your secret key..."
          className="font-mono"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">
            {mode === 'encrypt' ? 'Plain Text Input' : 'Encrypted Text (Base64)'}
          </label>
          <Textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError('');
            }}
            placeholder={mode === 'encrypt' ? 'Enter text to encrypt...' : 'Enter encrypted text (Base64)...'}
            className="min-h-[250px] font-mono text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">
            {mode === 'encrypt' ? 'Encrypted Output' : 'Decrypted Output'}
          </label>
          {error ? (
            <div className="min-h-[250px] rounded-md border border-destructive/50 bg-destructive/10 p-4">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          ) : (
            <Textarea
              value={output}
              readOnly
              placeholder="Output will appear here..."
              className="min-h-[250px] font-mono text-sm bg-muted"
            />
          )}
        </div>
      </div>

      <p className="text-sm text-muted-foreground text-center">
        Note: This uses a simple XOR-based encryption for demonstration. For production use, implement AES-GCM via Web Crypto API.
      </p>
    </div>
  );
}
