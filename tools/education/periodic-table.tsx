'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Atom } from 'lucide-react';

const elements = [
  { number: 1, symbol: 'H', name: 'Hydrogen', mass: 1.008, category: 'nonmetal', period: 1, group: 1 },
  { number: 2, symbol: 'He', name: 'Helium', mass: 4.003, category: 'noblegas', period: 1, group: 18 },
  { number: 3, symbol: 'Li', name: 'Lithium', mass: 6.941, category: 'alkali', period: 2, group: 1 },
  { number: 4, symbol: 'Be', name: 'Beryllium', mass: 9.012, category: 'alkaline', period: 2, group: 2 },
  { number: 5, symbol: 'B', name: 'Boron', mass: 10.81, category: 'metalloid', period: 2, group: 13 },
  { number: 6, symbol: 'C', name: 'Carbon', mass: 12.01, category: 'nonmetal', period: 2, group: 14 },
  { number: 7, symbol: 'N', name: 'Nitrogen', mass: 14.01, category: 'nonmetal', period: 2, group: 15 },
  { number: 8, symbol: 'O', name: 'Oxygen', mass: 16.00, category: 'nonmetal', period: 2, group: 16 },
  { number: 9, symbol: 'F', name: 'Fluorine', mass: 19.00, category: 'halogen', period: 2, group: 17 },
  { number: 10, symbol: 'Ne', name: 'Neon', mass: 20.18, category: 'noblegas', period: 2, group: 18 },
  // Add more as needed...
];

const categoryColors: Record<string, string> = {
  alkali: 'bg-red-500',
  alkaline: 'bg-orange-500',
  transition: 'bg-yellow-500',
  'post-transition': 'bg-green-500',
  metalloid: 'bg-teal-500',
  nonmetal: 'bg-cyan-500',
  halogen: 'bg-blue-500',
  noblegas: 'bg-purple-500',
  lanthanide: 'bg-pink-500',
  actinide: 'bg-rose-500',
};

export default function PeriodicTable() {
  const [selected, setSelected] = useState<typeof elements[0] | null>(null);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-10 gap-1">
        {elements.slice(0, 10).map((el) => (
          <button
            key={el.number}
            onClick={() => setSelected(el)}
            className={`aspect-square p-2 rounded text-white text-xs font-medium ${categoryColors[el.category]} hover:scale-110 transition-transform`}
          >
            <span className="block text-xs">{el.number}</span>
            <span className="block text-lg font-bold">{el.symbol}</span>
          </button>
        ))}
      </div>

      <p className="text-sm text-muted-foreground text-center">
        Showing first 10 elements for demo. Click an element for details.
      </p>

      {selected && (
        <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30">
          <CardContent className="pt-6">
            <div className="text-center mb-4">
              <span className="text-6xl font-bold">{selected.symbol}</span>
              <h3 className="text-2xl font-medium">{selected.name}</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Atomic Number</p>
                <p className="text-xl font-bold">{selected.number}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Atomic Mass</p>
                <p className="text-xl font-bold">{selected.mass}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Period</p>
                <p className="text-xl font-bold">{selected.period}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Group</p>
                <p className="text-xl font-bold">{selected.group}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
