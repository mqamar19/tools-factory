'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Table } from 'lucide-react';
import { toast } from 'sonner';

export default function TruthTable() {
  const [expression, setExpression] = useState('A AND B');
  const [variables, setVariables] = useState<string[]>(['A', 'B']);
  const [table, setTable] = useState<{ inputs: Record<string, boolean>; result: boolean }[]>([]);

  const parseExpression = (expr: string, values: Record<string, boolean>): boolean => {
    let result = expr.toUpperCase();

    // Replace variables with their values
    Object.entries(values).forEach(([varName, value]) => {
      result = result.replace(new RegExp(`\\b${varName.toUpperCase()}\\b`, 'g'), value.toString());
    });

    // Evaluate the expression
    result = result
      .replace(/TRUE/g, '1')
      .replace(/FALSE/g, '0')
      .replace(/NOT\s+1/g, '0')
      .replace(/NOT\s+0/g, '1')
      .replace(/1\s+AND\s+1/g, '1')
      .replace(/1\s+AND\s+0/g, '0')
      .replace(/0\s+AND\s+1/g, '0')
      .replace(/0\s+AND\s+0/g, '0')
      .replace(/1\s+OR\s+1/g, '1')
      .replace(/1\s+OR\s+0/g, '1')
      .replace(/0\s+OR\s+1/g, '1')
      .replace(/0\s+OR\s+0/g, '0')
      .replace(/1\s+XOR\s+1/g, '0')
      .replace(/1\s+XOR\s+0/g, '1')
      .replace(/0\s+XOR\s+1/g, '1')
      .replace(/0\s+XOR\s+0/g, '0');

    return result.includes('1');
  };

  const generate = () => {
    // Extract variables from expression
    const vars = expression.match(/[A-Z]/gi) || [];
    const uniqueVars = Array.from(new Set(vars.map(v => v.toUpperCase()))).sort();
    setVariables(uniqueVars);

    if (uniqueVars.length === 0) {
      toast.error('No variables found in expression');
      return;
    }

    // Generate all combinations
    const combinations = Math.pow(2, uniqueVars.length);
    const newTable: { inputs: Record<string, boolean>; result: boolean }[] = [];

    for (let i = 0; i < combinations; i++) {
      const inputs: Record<string, boolean> = {};
      uniqueVars.forEach((varName, index) => {
        inputs[varName] = Boolean((i >> (uniqueVars.length - 1 - index)) & 1);
      });
      const result = parseExpression(expression, inputs);
      newTable.push({ inputs, result });
    }

    setTable(newTable);
    toast.success('Truth table generated');
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Boolean Expression</Label>
        <Input
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          placeholder="A AND B"
          className="font-mono"
        />
        <p className="text-sm text-muted-foreground">
          Operators: AND, OR, NOT, XOR (use uppercase variables like A, B, C)
        </p>
      </div>

      <Button onClick={generate} className="gap-2">
        <Table className="h-4 w-4" />
        Generate Truth Table
      </Button>

      {table.length > 0 && (
        <Card>
          <CardContent className="pt-4">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b">
                    {variables.map((v) => (
                      <th key={v} className="px-4 py-2 text-center font-mono">{v}</th>
                    ))}
                    <th className="px-4 py-2 text-center font-mono bg-cyan-50 dark:bg-cyan-950/30">
                      {expression}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {table.map((row, i) => (
                    <tr key={i} className="border-b">
                      {variables.map((v) => (
                        <td key={v} className="px-4 py-2 text-center font-mono">
                          {row.inputs[v] ? 'T' : 'F'}
                        </td>
                      ))}
                      <td className="px-4 py-2 text-center font-mono bg-cyan-50/50 dark:bg-cyan-950/10">
                        <span className={row.result ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>
                          {row.result ? 'T' : 'F'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
