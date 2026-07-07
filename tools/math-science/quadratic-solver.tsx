'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Sigma } from 'lucide-react';

export default function QuadraticSolver() {
  const [a, setA] = useState('1');
  const [b, setB] = useState('-3');
  const [c, setC] = useState('2');
  const [result, setResult] = useState<{
    discriminant: number;
    roots: number[] | string;
    vertex: { x: number; y: number };
    steps: string[];
  } | null>(null);

  const solve = useCallback(() => {
    const coefA = parseFloat(a);
    const coefB = parseFloat(b);
    const coefC = parseFloat(c);

    if (isNaN(coefA) || isNaN(coefB) || isNaN(coefC)) {
      return;
    }

    if (coefA === 0) {
      setResult({ discriminant: 0, roots: 'Not a quadratic equation (a = 0)', vertex: { x: 0, y: 0 }, steps: [] });
      return;
    }

    const discriminant = coefB * coefB - 4 * coefA * coefC;
    const steps: string[] = [];

    // Equation
    steps.push(`Equation: ${coefA}x² + ${coefB}x + ${coefC} = 0`);
    steps.push('');

    // Step 1: Quoted form
    steps.push(`Using quadratic formula: x = (-b ± √(b² - 4ac)) / 2a`);
    steps.push('');

    // Step 2: Substitute values
    steps.push(`Substitute: a = ${coefA}, b = ${coefB}, c = ${coefC}`);
    steps.push('');

    // Step 3: Discriminant
    steps.push(`Discriminant = b² - 4ac = ${coefB}² - 4(${coefA})(${coefC}) = ${discriminant.toFixed(2)}`);
    steps.push('');

    // Vertex
    const vertexX = -coefB / (2 * coefA);
    const vertexY = coefA * vertexX * vertexX + coefB * vertexX + coefC;

    // Find roots
    let roots: number[] | string;
    if (discriminant > 0) {
      const x1 = (-coefB + Math.sqrt(discriminant)) / (2 * coefA);
      const x2 = (-coefB - Math.sqrt(discriminant)) / (2 * coefA);
      roots = [Math.round(x1 * 1000) / 1000, Math.round(x2 * 1000) / 1000];

      steps.push(`√${discriminant.toFixed(2)} = ${Math.sqrt(discriminant).toFixed(4)}`);
      steps.push('');
      steps.push(`x₁ = (${-coefB} + ${Math.sqrt(discriminant).toFixed(4)}) / ${2 * coefA} = ${x1.toFixed(4)}`);
      steps.push(`x₂ = (${-coefB} - ${Math.sqrt(discriminant).toFixed(4)}) / ${2 * coefA} = ${x2.toFixed(4)}`);
    } else if (discriminant === 0) {
      const x = -coefB / (2 * coefA);
      roots = [Math.round(x * 1000) / 1000];

      steps.push(`Discriminant = 0, one real root`);
      steps.push(`x = -b / 2a = ${-coefB} / ${2 * coefA} = ${x.toFixed(4)}`);
    } else {
      roots = 'No real roots (complex)';
      const realPart = -coefB / (2 * coefA);
      const imagPart = Math.sqrt(-discriminant) / (2 * coefA);

      steps.push(`Discriminant < 0, complex roots:`);
      steps.push(`x = ${realPart.toFixed(4)} ± ${imagPart.toFixed(4)}i`);
    }

    setResult({
      discriminant,
      roots,
      vertex: { x: Math.round(vertexX * 1000) / 1000, y: Math.round(vertexY * 1000) / 1000 },
      steps,
    });
  }, [a, b, c]);

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30">
        <CardContent className="pt-4">
          <div className="flex items-center gap-2 mb-4 justify-center">
            <span className="text-lg font-mono">{a || 'a'}</span>
            <span className="text-lg">x² +</span>
            <span className="text-lg font-mono">{b || 'b'}</span>
            <span className="text-lg">x +</span>
            <span className="text-lg font-mono">{c || 'c'}</span>
            <span className="text-lg">= 0</span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>a</Label>
              <Input value={a} onChange={(e) => setA(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>b</Label>
              <Input value={b} onChange={(e) => setB(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>c</Label>
              <Input value={c} onChange={(e) => setC(e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Button onClick={solve} className="w-full gap-2">
        <Sigma className="h-4 w-4" />
        Solve Equation
      </Button>

      {result && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">Discriminant</p>
                <p className={`text-2xl font-bold ${result.discriminant < 0 ? 'text-red-500' : result.discriminant > 0 ? 'text-green-500' : 'text-amber-500'}`}>
                  {result.discriminant.toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {result.discriminant < 0 ? 'Two complex roots' : result.discriminant > 0 ? 'Two real roots' : 'One real root'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">Roots</p>
                <p className="text-2xl font-bold">
                  {Array.isArray(result.roots)
                    ? result.roots.join(', ')
                    : 'Complex'}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent className="pt-4 text-center">
              <p className="text-sm text-muted-foreground mb-1">Vertex</p>
              <p className="text-lg font-medium">
                ({result.vertex.x}, {result.vertex.y})
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <h4 className="font-medium mb-3">Solution Steps</h4>
              <div className="font-mono text-sm space-y-1 bg-muted/50 p-3 rounded">
                {result.steps.map((step, i) => (
                  <p key={i}>{step}</p>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
