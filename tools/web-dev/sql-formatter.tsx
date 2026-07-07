'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Database, Copy } from 'lucide-react';
import { toast } from 'sonner';

export default function SqlFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [indent, setIndent] = useState('2');

  const formatSql = () => {
    if (!input.trim()) return;

    let sql = input;

    // Convert to uppercase for keywords
    const keywords = [
      'SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN',
      'OUTER JOIN', 'ON', 'AND', 'OR', 'ORDER BY', 'GROUP BY', 'HAVING', 'LIMIT',
      'OFFSET', 'INSERT INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE TABLE',
      'ALTER TABLE', 'DROP TABLE', 'AS', 'IN', 'NOT', 'NULL', 'IS', 'DISTINCT',
      'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'UNION', 'ALL', 'EXISTS', 'BETWEEN',
      'LIKE', 'ASC', 'DESC', 'PRIMARY KEY', 'FOREIGN KEY', 'REFERENCES',
    ];

    // Basic formatting
    sql = sql.replace(/\s+/g, ' ')
      .replace(/\(\s*/g, ' (')
      .replace(/\s*\)/g, ') ');

    // Add newlines for major keywords
    keywords.forEach(keyword => {
      const regex = keyword === 'SELECT'
        ? /(?<=^|\(|\))\s*SELECT\s/gi
        : keyword === 'FROM'
        ? /\s+FROM\s+/gi
        : keyword.match(/JOIN/)
        ? /\s+(LEFT|RIGHT|INNER|OUTER)?\s+JOIN\s+/gi
        : keyword === 'WHERE'
        ? /\s+WHERE\s+/gi
        : keyword === 'ORDER BY'
        ? /\s+ORDER\s+BY\s+/gi
        : new RegExp(`\\s+${keyword}\\s+`, 'gi');

      sql = sql.replace(regex, match => {
        return '\n' + match.trim() + ' ';
      });
    });

    // Apply indentation
    const indentStr = ' '.repeat(parseInt(indent));
    const lines = sql.split('\n').map(line => {
      line = line.trim();
      return line ? indentStr + line : line;
    });

    setOutput(lines.join('\n'));
    toast.success('SQL formatted');
  };

  const minify = () => {
    setOutput(input.replace(/\s+/g, ' ').replace(/;\s*/g, '; ').trim());
    toast.success('SQL minified');
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 items-center">
        <Button onClick={formatSql} className="gap-2">
          <Database className="h-4 w-4" />
          Format
        </Button>
        <Button variant="outline" onClick={minify}>
          Minify
        </Button>
        <Select value={indent} onValueChange={setIndent}>
          <SelectTrigger className="w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2">2 spaces</SelectItem>
            <SelectItem value="4">4 spaces</SelectItem>
            <SelectItem value="1 tab">1 tab</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          onClick={() => {
            navigator.clipboard.writeText(output);
            toast.success('Copied');
          }}
          disabled={!output}
        >
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium">Input SQL</label>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="SELECT * FROM users WHERE id = 1"
            className="min-h-[300px] font-mono text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Formatted SQL</label>
          <Textarea
            value={output}
            readOnly
            placeholder="Formatted SQL will appear here..."
            className="min-h-[300px] font-mono text-sm bg-muted"
          />
        </div>
      </div>
    </div>
  );
}
