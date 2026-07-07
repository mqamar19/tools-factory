'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Sigma } from 'lucide-react';

const complexities = [
  {
    name: 'O(1)',
    label: 'Constant',
    color: 'bg-green-500',
    examples: ['Array access', 'Hash table lookup', 'Push/pop stack'],
    description: 'Execution time does not depend on input size',
  },
  {
    name: 'O(log n)',
    label: 'Logarithmic',
    color: 'bg-emerald-500',
    examples: ['Binary search', 'Balanced BST operations', 'Finding largest number'],
    description: 'Divides the problem each step',
  },
  {
    name: 'O(n)',
    label: 'Linear',
    color: 'bg-cyan-500',
    examples: ['Linear search', 'Traversing array', 'Finding max/min'],
    description: 'Execution time grows linearly with input',
  },
  {
    name: 'O(n log n)',
    label: 'Linearithmic',
    color: 'bg-blue-500',
    examples: ['Merge sort', 'Heap sort', 'Quick sort (avg)'],
    description: 'Efficient divide-and-conquer algorithms',
  },
  {
    name: 'O(n²)',
    label: 'Quadratic',
    color: 'bg-amber-500',
    examples: ['Bubble sort', 'Insertion sort', 'Nested loops'],
    description: 'Execution time proportional to square of input',
  },
  {
    name: 'O(n³)',
    label: 'Cubic',
    color: 'bg-orange-500',
    examples: ['Matrix multiplication', 'Floyd-Warshall', '3 nested loops'],
    description: 'Triple nested loops over data',
  },
  {
    name: 'O(2^n)',
    label: 'Exponential',
    color: 'bg-red-500',
    examples: ['Recursive Fibonacci', 'Power set', 'Subset problems'],
    description: 'Doubles with each addition to input',
  },
  {
    name: 'O(n!)',
    label: 'Factorial',
    color: 'bg-rose-600',
    examples: ['Permutations', 'Traveling salesman (brute)', 'All arrangements'],
    description: 'Truly impractical for any size',
  },
];

const spaceComplexities = [
  { name: 'O(1)', description: 'Constant extra space', examples: ['In-place sort', 'Iterative algorithms'] },
  { name: 'O(n)', description: 'Linear space', examples: ['Recursion stack', 'Hash table'] },
  { name: 'O(n²)', description: 'Quadratic space', examples: ['Adjacency matrix', 'DP table'] },
];

export default function BigO() {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">Big-O Algorithm Complexity Cheat Sheet</h2>
        <p className="text-muted-foreground">Time complexity from best to worst</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {complexities.map((c) => (
          <Card key={c.name} className="overflow-hidden">
            <div className={`h-1 ${c.color}`} />
            <CardContent className="pt-4">
              <div className="flex items-center gap-3 mb-2">
                <span className={`font-mono font-bold text-lg`}>{c.name}</span>
                <span className="text-sm text-muted-foreground">{c.label}</span>
              </div>
              <p className="text-sm mb-3">{c.description}</p>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Examples:</p>
                <ul className="text-xs list-disc list-inside text-muted-foreground">
                  {c.examples.map((ex, i) => (
                    <li key={i}>{ex}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardContent className="pt-4">
          <h3 className="font-bold mb-3">Space Complexity</h3>
          <div className="grid grid-cols-3 gap-4">
            {spaceComplexities.map((s) => (
              <div key={s.name}>
                <p className="font-mono font-bold">{s.name}</p>
                <p className="text-sm text-muted-foreground">{s.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-muted/50">
        <CardContent className="pt-4">
          <p className="text-sm">
            <strong>Best to Worst:</strong> O(1) {`< O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2^n) < O(n!)`}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
