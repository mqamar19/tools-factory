'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Ruler } from 'lucide-react';

const categories = {
  length: {
    units: ['meter', 'kilometer', 'mile', 'yard', 'foot', 'inch', 'centimeter', 'millimeter'],
    toBase: {
      meter: 1,
      kilometer: 1000,
      mile: 1609.344,
      yard: 0.9144,
      foot: 0.3048,
      inch: 0.0254,
      centimeter: 0.01,
      millimeter: 0.001,
    },
  },
  weight: {
    units: ['kg', 'gram', 'mg', 'lb', 'oz', 'ton', 'stone'],
    toBase: {
      kg: 1,
      gram: 0.001,
      mg: 0.000001,
      lb: 0.453592,
      oz: 0.0283495,
      ton: 1000,
      stone: 6.35029,
    },
  },
  temperature: {
    units: ['celsius', 'fahrenheit', 'kelvin'],
    toBase: {} as Record<string, number>, // Special handling
  },
  area: {
    units: ['sqm', 'sqkm', 'sqft', 'sqyd', 'acre', 'hectare'],
    toBase: {
      sqm: 1,
      sqkm: 1000000,
      sqft: 0.092903,
      sqyd: 0.836127,
      acre: 4046.86,
      hectare: 10000,
    },
  },
  volume: {
    units: ['liter', 'ml', 'gallon', 'quart', 'pint', 'cup', 'floz'],
    toBase: {
      liter: 1,
      ml: 0.001,
      gallon: 3.78541,
      quart: 0.946353,
      pint: 0.473176,
      cup: 0.236588,
      floz: 0.0295735,
    },
  },
  speed: {
    units: ['mps', 'kmh', 'mph', 'knot'],
    toBase: {
      mps: 1,
      kmh: 0.277778,
      mph: 0.44704,
      knot: 0.514444,
    },
  },
  time: {
    units: ['second', 'minute', 'hour', 'day', 'week', 'year'],
    toBase: {
      second: 1,
      minute: 60,
      hour: 3600,
      day: 86400,
      week: 604800,
      year: 31536000,
    },
  },
};

type Category = keyof typeof categories;

export default function UnitConverter() {
  const [category, setCategory] = useState<Category>('length');
  const [fromUnit, setFromUnit] = useState('meter');
  const [toUnit, setToUnit] = useState('foot');
  const [value, setValue] = useState('1');
  const [result, setResult] = useState<string | null>(null);

  const convert = useCallback(() => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) {
      setResult('Invalid number');
      return;
    }

    if (category === 'temperature') {
      let celsius: number;
      // Convert to Celsius first
      switch (fromUnit) {
        case 'celsius':
          celsius = numValue;
          break;
        case 'fahrenheit':
          celsius = (numValue - 32) * 5 / 9;
          break;
        case 'kelvin':
          celsius = numValue - 273.15;
          break;
        default:
          celsius = numValue;
      }

      // Convert from Celsius to target
      let converted: number;
      switch (toUnit) {
        case 'celsius':
          converted = celsius;
          break;
        case 'fahrenheit':
          converted = celsius * 9 / 5 + 32;
          break;
        case 'kelvin':
          converted = celsius + 273.15;
          break;
        default:
          converted = celsius;
      }

      setResult(converted.toFixed(4));
      return;
    }

    const catData = categories[category];
    const toBase = catData.toBase as Record<string, number>;
    const baseValue = numValue * (toBase[fromUnit] || 1);
    const converted = baseValue / (toBase[toUnit] || 1);
    setResult(converted.toPrecision(6));
  }, [category, fromUnit, toUnit, value]);

  const swapUnits = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  const categoryData = categories[category];
  const units = categoryData.units;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="space-y-2">
        <Label>Category</Label>
        <Select value={category} onValueChange={(v: Category) => {
          setCategory(v);
          const defaultUnits = categories[v].units;
          setFromUnit(defaultUnits[0]);
          setToUnit(defaultUnits[1]);
          setResult(null);
        }}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="length">Length</SelectItem>
            <SelectItem value="weight">Weight</SelectItem>
            <SelectItem value="temperature">Temperature</SelectItem>
            <SelectItem value="area">Area</SelectItem>
            <SelectItem value="volume">Volume</SelectItem>
            <SelectItem value="speed">Speed</SelectItem>
            <SelectItem value="time">Time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1 space-y-2">
          <Label>From</Label>
          <Select value={fromUnit} onValueChange={setFromUnit}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {units.map(u => (
                <SelectItem key={u} value={u}>{u}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            type="number"
          />
        </div>

        <Button variant="outline" size="icon" onClick={swapUnits} className="mt-8">
          <ArrowRight className="h-4 w-4" />
        </Button>

        <div className="flex-1 space-y-2">
          <Label>To</Label>
          <Select value={toUnit} onValueChange={setToUnit}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {units.map(u => (
                <SelectItem key={u} value={u}>{u}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            value={result || ''}
            readOnly
            placeholder="Result"
          />
        </div>
      </div>

      <Button onClick={convert} className="w-full gap-2">
        <Ruler className="h-4 w-4" />
        Convert
      </Button>
    </div>
  );
}
