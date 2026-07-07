'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Copy, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

// Simple YAML parser for basic cases
function parseYaml(yaml: string): any {
  const lines = yaml.split('\n').filter(l => l.trim());
  const result: any = {};
  let currentKey = '';
  let currentIndent = 0;

  for (const line of lines) {
    const indent = line.search(/\S/);
    const trimmed = line.trim();

    if (trimmed.startsWith('#') || !trimmed.includes(':')) continue;

    const colonIndex = trimmed.indexOf(':');
    const key = trimmed.substring(0, colonIndex).trim();
    let value = trimmed.substring(colonIndex + 1).trim();

    // Parse value
    if (value === '' || value.startsWith('\n')) {
      result[key] = {};
    } else if (value === 'true') {
      result[key] = true;
    } else if (value === 'false') {
      result[key] = false;
    } else if (value === 'null') {
      result[key] = null;
    } else if (!isNaN(Number(value))) {
      result[key] = Number(value);
    } else if (value.startsWith('"') && value.endsWith('"')) {
      result[key] = value.slice(1, -1);
    } else if (value.startsWith("'") && value.endsWith("'")) {
      result[key] = value.slice(1, -1);
    } else {
      result[key] = value;
    }
  }

  return result;
}

function jsonToYaml(json: any, indent = 0): string {
  const spaces = '  '.repeat(indent);
  let result = '';

  if (Array.isArray(json)) {
    json.forEach(item => {
      if (typeof item === 'object') {
        result += `${spaces}-\n${jsonToYaml(item, indent + 1)}`;
      } else {
        result += `${spaces}- ${item}\n`;
      }
    });
  } else if (typeof json === 'object' && json !== null) {
    Object.entries(json).forEach(([key, value]) => {
      if (typeof value === 'object' && value !== null) {
        result += `${spaces}${key}:\n${jsonToYaml(value, indent + 1)}`;
      } else {
        result += `${spaces}${key}: ${value}\n`;
      }
    });
  } else {
    result = String(json);
  }

  return result;
}

export default function YamlToJson() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'yaml-to-json' | 'json-to-yaml'>('yaml-to-json');
  const [error, setError] = useState('');

  const convert = () => {
    try {
      if (!input.trim()) {
        setOutput('');
        setError('');
        return;
      }

      if (mode === 'yaml-to-json') {
        const parsed = parseYaml(input);
        setOutput(JSON.stringify(parsed, null, 2));
      } else {
        const json = JSON.parse(input);
        setOutput(jsonToYaml(json));
      }
      setError('');
      toast.success('Converted successfully');
    } catch (e) {
      setError('Conversion failed: ' + (e as Error).message);
      setOutput('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button
          variant={mode === 'yaml-to-json' ? 'default' : 'outline'}
          onClick={() => setMode('yaml-to-json')}
        >
          YAML to JSON
        </Button>
        <Button
          variant={mode === 'json-to-yaml' ? 'default' : 'outline'}
          onClick={() => setMode('json-to-yaml')}
        >
          JSON to YAML
        </Button>
        <Button onClick={convert} className="gap-2 ml-4">
          <ArrowRight className="h-4 w-4" />
          Convert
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
          <label className="text-sm font-medium">{mode === 'yaml-to-json' ? 'YAML Input' : 'JSON Input'}</label>
          <Textarea
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setError('');
            }}
            placeholder={mode === 'yaml-to-json' ? 'name: John\nage: 30' : '{"name": "John", "age": 30}'}
            className="min-h-[400px] font-mono text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">{mode === 'yaml-to-json' ? 'JSON Output' : 'YAML Output'}</label>
          {error ? (
            <div className="min-h-[400px] rounded-md border border-destructive/50 bg-destructive/10 p-4">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          ) : (
            <Textarea
              value={output}
              readOnly
              placeholder="Output will appear here..."
              className="min-h-[400px] font-mono text-sm bg-muted"
            />
          )}
        </div>
      </div>
    </div>
  );
}
