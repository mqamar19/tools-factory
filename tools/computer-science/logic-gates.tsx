'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Cpu } from 'lucide-react';
import { toast } from 'sonner';

type GateType = 'AND' | 'OR' | 'NOT' | 'XOR' | 'NAND' | 'NOR';

const gateOperations: Record<GateType, (a: boolean, b?: boolean) => boolean> = {
  AND: (a, b) => a && (b ?? true),
  OR: (a, b) => a || (b ?? false),
  NOT: (a) => !a,
  XOR: (a, b) => a !== (b ?? false),
  NAND: (a, b) => !(a && (b ?? true)),
  NOR: (a, b) => !(a || (b ?? false)),
};

export default function LogicGates() {
  const [inputA, setInputA] = useState(false);
  const [inputB, setInputB] = useState(false);
  const [selectedGate, setSelectedGate] = useState<GateType>('AND');
  const [output, setOutput] = useState<boolean | null>(null);

  const simulate = () => {
    const operation = gateOperations[selectedGate];
    const result = selectedGate === 'NOT' ? operation(inputA) : operation(inputA, inputB);
    setOutput(result);
    toast.success('Gate simulated');
  };

  const gates: { type: GateType; label: string; inputs: number }[] = [
    { type: 'AND', label: 'AND', inputs: 2 },
    { type: 'OR', label: 'OR', inputs: 2 },
    { type: 'NOT', label: 'NOT', inputs: 1 },
    { type: 'XOR', label: 'XOR', inputs: 2 },
    { type: 'NAND', label: 'NAND', inputs: 2 },
    { type: 'NOR', label: 'NOR', inputs: 2 },
  ];

  const currentGate = gates.find(g => g.type === selectedGate)!;

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="grid grid-cols-3 gap-2">
        {gates.map((gate) => (
          <Button
            key={gate.type}
            variant={selectedGate === gate.type ? 'default' : 'outline'}
            onClick={() => {
              setSelectedGate(gate.type);
              setOutput(null);
            }}
          >
            {gate.label}
          </Button>
        ))}
      </div>

      <Card>
        <CardContent className="pt-4">
          <div className="flex items-center justify-between gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-sm w-8">A:</span>
                <Button
                  variant={inputA ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setInputA(!inputA)}
                >
                  {inputA ? '1' : '0'}
                </Button>
              </div>

              {currentGate.inputs === 2 && (
                <div className="flex items-center gap-2">
                  <span className="text-sm w-8">B:</span>
                  <Button
                    variant={inputB ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setInputB(!inputB)}
                  >
                    {inputB ? '1' : '0'}
                  </Button>
                </div>
              )}
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="w-24 h-20 bg-muted rounded-lg flex items-center justify-center border-2">
                <span className="font-bold text-lg">{selectedGate}</span>
              </div>
              <Button onClick={simulate} size="sm" className="gap-2">
                <Cpu className="h-4 w-4" />
                Simulate
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm w-16">Output:</span>
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center font-mono font-bold ${
                  output === null
                    ? 'bg-muted text-muted-foreground'
                    : output
                    ? 'bg-green-500 text-white'
                    : 'bg-red-500 text-white'
                }`}
              >
                {output === null ? '?' : output ? '1' : '0'}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-muted/50">
        <CardContent className="pt-4 text-sm space-y-1">
          <p className="font-medium">{selectedGate} Gate:</p>
          <p className="text-muted-foreground">
            {selectedGate === 'AND' && 'Output is 1 only when ALL inputs are 1'}
            {selectedGate === 'OR' && 'Output is 1 when ANY input is 1'}
            {selectedGate === 'NOT' && 'Output is the opposite of the input (Inverter)'}
            {selectedGate === 'XOR' && 'Output is 1 when inputs are DIFFERENT'}
            {selectedGate === 'NAND' && 'Output is 0 only when ALL inputs are 1'}
            {selectedGate === 'NOR' && 'Output is 1 only when ALL inputs are 0'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
