'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, Download, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export default function JsonToCsv() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const convert = () => {
    try {
      if (!input.trim()) {
        setOutput('');
        setError('');
        return;
      }

      const json = JSON.parse(input);
      const arr = Array.isArray(json) ? json : [json];

      if (arr.length === 0) {
        setError('Empty array');
        setOutput('');
        return;
      }

      // Get all unique headers
      const headers = new Set<string>();
      arr.forEach(item => {
        Object.keys(item).forEach(key => headers.add(key));
      });
      const headerArray = Array.from(headers);

      // Create CSV content
      const csvRows = [];
      csvRows.push(headerArray.join(','));

      arr.forEach(item => {
        const values = headerArray.map(header => {
          const val = item[header];
          if (val === null || val === undefined) return '';
          if (typeof val === 'object') return `"${JSON.stringify(val).replace(/"/g, '""')}"`;
          if (typeof val === 'string' && (val.includes(',') || val.includes('"') || val.includes('\n'))) {
            return `"${val.replace(/"/g, '""')}"`;
          }
          return String(val);
        });
        csvRows.push(values.join(','));
      });

      setOutput(csvRows.join('\n'));
      setError('');
      toast.success('Converted successfully');
    } catch (e) {
      setError('Invalid JSON: ' + (e as Error).message);
      setOutput('');
    }
  };

  const downloadCsv = () => {
    const blob = new Blob([output], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'output.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button onClick={convert} className="gap-2">
          <ArrowRight className="h-4 w-4" />
          Convert to CSV
        </Button>
        <Button variant="outline" onClick={downloadCsv} disabled={!output}>
          <Download className="h-4 w-4 mr-2" />
          Download CSV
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
          <label className="text-sm font-medium">JSON Input</label>
          <Textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setError('');
            }}
            placeholder='[{"name": "John", "age": 30}]'
            className="min-h-[400px] font-mono text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">CSV Output</label>
          {error ? (
            <div className="min-h-[400px] rounded-md border border-destructive/50 bg-destructive/10 p-4">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          ) : (
            <Textarea
              value={output}
              readOnly
              placeholder="CSV will appear here..."
              className="min-h-[400px] font-mono text-sm bg-muted"
            />
          )}
        </div>
      </div>
    </div>
  );
}
