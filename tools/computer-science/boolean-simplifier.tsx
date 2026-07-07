'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Cpu } from 'lucide-react';
import { toast } from 'sonner';

export default function BooleanSimplifier() {
  const [expression, setExpression] = useState('');
  const [simplified, setSimplified] = useState('');
  const [steps, setSteps] = useState<string[]>([]);

  const simplify = () => {
    if (!expression.trim()) {
      toast.error('Please enter an expression');
      return;
    }

    const newSteps: string[] = [];
    let expr = expression.toUpperCase().replace(/\s+/g, ' ').trim();

    newSteps.push(`Original: ${expr}`);

    // Apply basic simplification rules
    expr = expr.replace(/ A OR A\b/g, ' A');
    expr = expr.replace(/ A AND A\b/g, ' A');
    expr = expr.replace(/ NOT NOT (\w)/g, ' $1');
    expr = expr.replace(/ TRUE/g, '1');
    expr = expr.replace(/ FALSE/g, '0');
    expr = expr.replace(/(\w+) OR 1/g, '1');
    expr = expr.replace(/(\w+) AND 1/g, '$1');
    expr = expr.replace(/(\w+) OR 0/g, '$1');
    expr = expr.replace(/(\w+) AND 0/g, '0');

    // De Morgan's laws
    expr = expr.replace(/NOT \( (.*?) \)/g, (_, inner) => {
      const parts = inner.split(/ (OR|AND) /);
      if (parts.length === 3) {
        const [a, op, b] = parts;
        return op === 'AND'
          ? `NOT ${a} OR NOT ${b}`
          : `NOT ${a} AND NOT ${b}`;
      }
      return `NOT ( ${inner} )`;
    });

    newSteps.push(`Preprocessed: ${expr}`);

    // Final cleanup
    expr = expr.replace(/\s+/g, ' ').trim();

    newSteps.push(`Simplified: ${expr}`);

    setSteps(newSteps);
    setSimplified(expr);
    toast.success('Expression analyzed');
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="space-y-2">
        <label className="text-sm font-medium">Boolean Expression</label>
        <Input
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          placeholder="A OR A AND B"
          className="font-mono"
        />
        <p className="text-sm text-muted-foreground">
          Use: AND, OR, NOT, TRUE, FALSE, variables (A, B, C...)
        </p>
      </div>

      <Button onClick={simplify} className="w-full gap-2">
        <Cpu className="h-4 w-4" />
        Simplify
      </Button>

      {simplified && (
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30">
            <CardContent className="pt-4 text-center">
              <p className="text-sm text-muted-foreground mb-2">Simplified Result</p>
              <p className="text-xl font-mono font-bold">{simplified}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <p className="font-medium mb-3">Simplification Steps</p>
              <ol className="space-y-2">
                {steps.map((step, i) => (
                  <li key={i} className="text-sm font-mono">{step}</li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
