'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Code, Copy } from 'lucide-react';
import { toast } from 'sonner';

export default function JsonToCode() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [targetLang, setTargetLang] = useState('typescript');

  const convert = () => {
    if (!input.trim()) return;

    try {
      const json = JSON.parse(input);
      const result = convertToCode(json, targetLang);
      setOutput(result);
      toast.success(`Converted to ${targetLang}`);
    } catch (e) {
      toast.error('Invalid JSON');
    }
  };

  const convertToCode = (obj: any, lang: string, name = 'RootType', depth = 0): string => {
    const indent = '  '.repeat(depth);
    const nextIndent = '  '.repeat(depth + 1);

    if (Array.isArray(obj)) {
      const item = obj[0] || {};
      const itemType = getType(item, lang);
      switch (lang) {
        case 'typescript':
          return `export interface ${name} {\n${nextIndent}items: ${itemType}[];\n}`;
        case 'python':
          return `from typing import List\n\nclass ${name}:\n${nextIndent}items: List[${itemType}]`;
        case 'go':
          return `type ${name} struct {\n${nextIndent}Items []${itemType} \`json:"items"\`\n}`;
        default:
          return JSON.stringify(obj, null, 2);
      }
    }

    if (typeof obj === 'object' && obj !== null) {
      const entries = Object.entries(obj);

      switch (lang) {
        case 'typescript':
        case 'javascript':
          return `export interface ${name} {\n${entries.map(([k, v]) => {
            const type = getType(v, lang, k);
            return `${nextIndent}${k}: ${type};`;
          }).join('\n')}\n}`;

        case 'python':
          return `from dataclasses import dataclass\nfrom typing import ${entries.some(([, v]) => v === null) ? 'Optional' : ''}\n\n@dataclass\nclass ${name}:\n${entries.map(([k, v]) => {
            const type = getType(v, lang, k);
            return `${nextIndent}${k}: ${type}`;
          }).join('\n')}`;

        case 'go':
          return `type ${name} struct {\n${entries.map(([k, v]) => {
            const type = getType(v, lang, k);
            const fieldName = k.charAt(0).toUpperCase() + k.slice(1);
            return `${nextIndent}${fieldName} ${type} \`json:"${k}"\``;
          }).join('\n')}\n}`;

        case 'java':
          return `public class ${name} {\n${entries.map(([k, v]) => {
            const type = getType(v, lang, k);
            return `${nextIndent}private ${type} ${k};\n${nextIndent}public ${type} get${k.charAt(0).toUpperCase() + k.slice(1)}() { return ${k}; }\n${nextIndent}public void set${k.charAt(0).toUpperCase() + k.slice(1)}(${type} ${k}) { this.${k} = ${k}; }`;
          }).join('\n')}\n}`;

        case 'csharp':
          return `public class ${name} {\n${entries.map(([k, v]) => {
            const type = getType(v, lang, k);
            return `${nextIndent}public ${type} ${k} { get; set; }`;
          }).join('\n')}\n}`;

        default:
          return JSON.stringify(obj, null, 2);
      }
    }

    return JSON.stringify(obj, null, 2);
  };

  const getType = (value: any, lang: string, key = ''): string => {
    if (value === null) {
      return lang === 'typescript' || lang === 'javascript' ? 'null' :
             lang === 'python' ? 'Optional[any]' :
             lang === 'go' ? 'interface{}' :
             lang === 'java' ? 'Object' :
             lang === 'csharp' ? 'object' : 'any';
    }
    if (Array.isArray(value)) {
      return lang === 'typescript' || lang === 'javascript' ? 'any[]' :
             lang === 'python' ? 'list' :
             lang === 'go' ? '[]interface{}' :
             '[]any';
    }
    if (typeof value === 'object') {
      return key ? key.charAt(0).toUpperCase() + key.slice(1) + 'Type' : 'object';
    }
    if (typeof value === 'string') return lang === 'go' ? 'string' : lang === 'java' ? 'String' : 'string';
    if (typeof value === 'number') return Number.isInteger(value) ? (lang === 'go' || lang === 'python' ? 'int' : 'number') : (lang === 'go' ? 'float64' : lang === 'python' ? 'float' : 'number');
    if (typeof value === 'boolean') return lang === 'go' ? 'bool' : 'boolean';

    return 'any';
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 items-center">
        <Select value={targetLang} onValueChange={setTargetLang}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="typescript">TypeScript</SelectItem>
            <SelectItem value="javascript">JavaScript</SelectItem>
            <SelectItem value="python">Python</SelectItem>
            <SelectItem value="go">Go</SelectItem>
            <SelectItem value="java">Java</SelectItem>
            <SelectItem value="csharp">C#</SelectItem>
          </SelectContent>
        </Select>
        <Button onClick={convert} className="gap-2">
          <Code className="h-4 w-4" />
          Convert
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
          <label className="text-sm font-medium">JSON Input</label>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='{"name": "John", "age": 30}'
            className="min-h-[300px] font-mono text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">{targetLang} Output</label>
          <Textarea
            value={output}
            readOnly
            placeholder="Generated code will appear here..."
            className="min-h-[300px] font-mono text-sm bg-muted"
          />
        </div>
      </div>
    </div>
  );
}
