'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Search, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function RegexTester() {
  const [pattern, setPattern] = useState('');
  const [text, setText] = useState('');
  const [flags, setFlags] = useState('g');
  const [result, setResult] = useState<{
    matches: string[];
    error: string | null;
  } | null>(null);

  const testRegex = () => {
    if (!pattern) {
      toast.error('Please enter a pattern');
      return;
    }

    try {
      const regex = new RegExp(pattern, flags);
      const matches = text.match(regex) || [];
      setResult({ matches, error: null });
      toast.success(`Found ${matches.length} match(es)`);
    } catch (e) {
      setResult({ matches: [], error: (e as Error).message });
      toast.error('Invalid regex');
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Regular Expression</Label>
        <div className="flex gap-2">
          <Input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="^[a-z]+$"
            className="font-mono"
          />
          <Input
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            placeholder="gimi"
            className="w-20"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Test String</Label>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text to test against..."
          className="min-h-[200px] font-mono text-sm"
        />
      </div>

      <Button onClick={testRegex} className="gap-2">
        <Search className="h-4 w-4" />
        Test Regex
      </Button>

      {result && (
        <Card>
          <CardContent className="pt-4">
            {result.error ? (
              <div className="flex items-center gap-2 text-red-500">
                <XCircle className="h-5 w-5" />
                <span>{result.error}</span>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 text-green-500 mb-4">
                  <CheckCircle className="h-5 w-5" />
                  <span>{result.matches.length} matches found</span>
                </div>

                {result.matches.length > 0 && (
                  <div className="space-y-2">
                    <Label>Matches</Label>
                    <div className="flex flex-wrap gap-2">
                      {result.matches.map((match, i) => (
                        <span key={i} className="px-2 py-1 bg-cyan-100 dark:bg-cyan-950/30 rounded text-cyan-700 dark:text-cyan-300 font-mono text-sm">
                          {match}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Card className="bg-muted/50">
        <CardContent className="pt-4 text-sm space-y-2">
          <p className="font-medium">Common Flags:</p>
          <div className="grid grid-cols-2 gap-2 text-muted-foreground">
            <div><code>g</code> - Global search</div>
            <div><code>i</code> - Case insensitive</div>
            <div><code>m</code> - Multiline mode</div>
            <div><code>s</code> - Dot matches newline</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
