'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Copy, Ticket } from 'lucide-react';
import { toast } from 'sonner';

interface JwtParts {
  header: object;
  payload: object;
  signature: string;
}

export default function JwtDecoder() {
  const [input, setInput] = useState('');
  const [decoded, setDecoded] = useState<JwtParts | null>(null);
  const [error, setError] = useState('');

  const decodeJwt = () => {
    if (!input.trim()) {
      setError('Please enter a JWT token');
      setDecoded(null);
      return;
    }

    try {
      const parts = input.split('.');
      if (parts.length !== 3) {
        throw new Error('Invalid JWT format. Expected 3 parts separated by dots.');
      }

      const header = JSON.parse(atob(parts[0]));
      const payload = JSON.parse(atob(parts[1]));

      setDecoded({
        header,
        payload,
        signature: parts[2],
      });
      setError('');
      toast.success('JWT decoded successfully');
    } catch (e) {
      setError((e as Error).message);
      setDecoded(null);
    }
  };

  const copyJson = (obj: object) => {
    navigator.clipboard.writeText(JSON.stringify(obj, null, 2));
    toast.success('Copied to clipboard');
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button onClick={decodeJwt} className="gap-2">
          <Ticket className="h-4 w-4" />
          Decode JWT
        </Button>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">JWT Token</label>
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
          className="min-h-[100px] font-mono text-sm"
        />
      </div>

      {error && (
        <div className="p-4 border border-destructive/50 bg-destructive/10 rounded-lg">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {decoded && (
        <div className="space-y-4">
          <Card className="overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />
            <CardContent className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Header</span>
                <Button variant="ghost" size="sm" onClick={() => copyJson(decoded.header)}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <pre className="p-3 bg-muted rounded-lg overflow-auto text-sm font-mono">
                {JSON.stringify(decoded.header, null, 2)}
              </pre>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
            <CardContent className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Payload</span>
                <Button variant="ghost" size="sm" onClick={() => copyJson(decoded.payload)}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <pre className="p-3 bg-muted rounded-lg overflow-auto text-sm font-mono">
                {JSON.stringify(decoded.payload, null, 2)}
              </pre>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-amber-500 to-orange-500" />
            <CardContent className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Signature</span>
                <Button variant="ghost" size="sm" onClick={() => {
                  navigator.clipboard.writeText(decoded.signature);
                  toast.success('Copied');
                }}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <pre className="p-3 bg-muted rounded-lg overflow-auto text-sm font-mono break-all">
                {decoded.signature}
              </pre>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="p-4 bg-muted/50 rounded-lg">
        <h3 className="font-medium mb-2">What is JWT?</h3>
        <p className="text-sm text-muted-foreground">
          JSON Web Token (JWT) is a compact, URL-safe means of representing claims between two parties.
          It consists of three Base64-encoded parts: Header, Payload, and Signature, separated by dots.
        </p>
      </div>
    </div>
  );
}
