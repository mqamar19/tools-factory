'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Copy } from 'lucide-react';
import { toast } from 'sonner';

export default function CaseConverter() {
  const [text, setText] = useState('');

  const conversions = [
    { name: 'UPPERCASE', value: text.toUpperCase(), color: 'from-red-500 to-orange-500' },
    { name: 'lowercase', value: text.toLowerCase(), color: 'from-blue-500 to-cyan-500' },
    { name: 'Title Case', value: text.replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.substr(1).toLowerCase()), color: 'from-purple-500 to-pink-500' },
    { name: 'Sentence case', value: text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase()), color: 'from-emerald-500 to-teal-500' },
    { name: 'camelCase', value: text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, c) => c.toUpperCase()), color: 'from-amber-500 to-yellow-500' },
    { name: 'PascalCase', value: text.toLowerCase().replace(/(^.|[^a-zA-Z0-9]+.)/g, m => m.replace(/[^a-zA-Z0-9]/g, '').toUpperCase()), color: 'from-indigo-500 to-violet-500' },
    { name: 'snake_case', value: text.toLowerCase().replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, ''), color: 'from-rose-500 to-pink-500' },
    { name: 'kebab-case', value: text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, ''), color: 'from-sky-500 to-blue-500' },
    { name: 'CONSTANT_CASE', value: text.toUpperCase().replace(/\s+/g, '_').replace(/[^A-Z0-9_]/g, ''), color: 'from-fuchsia-500 to-pink-500' },
  ];

  const copyToClipboard = (value: string) => {
    navigator.clipboard.writeText(value);
    toast.success('Copied to clipboard');
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium">Your Text</label>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your text to convert case..."
          className="min-h-[120px]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {conversions.map((conv) => (
          <Card key={conv.name} className="group bg-white/60 dark:bg-slate-900/60 hover:shadow-lg transition-shadow">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm font-medium bg-gradient-to-r ${conv.color} bg-clip-text text-transparent`}>
                  {conv.name}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => copyToClipboard(conv.value)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground break-all min-h-[40px]">
                {conv.value || <span className="italic">Enter text above</span>}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
