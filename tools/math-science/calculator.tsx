'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Delete, Equal } from 'lucide-react';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [memory, setMemory] = useState(0);
  const [isNewNumber, setIsNewNumber] = useState(true);

  const handleNumber = useCallback((num: string) => {
    if (isNewNumber) {
      setDisplay(num);
      setIsNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  }, [display, isNewNumber]);

  const handleOperator = useCallback((op: string) => {
    setEquation(display + ' ' + op + ' ');
    setIsNewNumber(true);
  }, [display]);

  const handleDecimal = useCallback(() => {
    if (isNewNumber) {
      setDisplay('0.');
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
    setIsNewNumber(false);
  }, [display, isNewNumber]);

  const handleFunction = useCallback((fn: string) => {
    const num = parseFloat(display);
    let result: number;

    switch (fn) {
      case 'sqrt':
        result = Math.sqrt(num);
        break;
      case 'pow2':
        result = Math.pow(num, 2);
        break;
      case 'inv':
        result = 1 / num;
        break;
      case 'sin':
        result = Math.sin(num * Math.PI / 180);
        break;
      case 'cos':
        result = Math.cos(num * Math.PI / 180);
        break;
      case 'tan':
        result = Math.tan(num * Math.PI / 180);
        break;
      case 'log':
        result = Math.log10(num);
        break;
      case 'ln':
        result = Math.log(num);
        break;
      case 'abs':
        result = Math.abs(num);
        break;
      default:
        return;
    }

    setDisplay(String(Math.round(result * 1e10) / 1e10));
    setIsNewNumber(true);
  }, [display]);

  const calculate = useCallback(() => {
    try {
      const fullEquation = equation + display;
      // Safe evaluation using Function
      const result = new Function('return ' + fullEquation.replace(/×/g, '*').replace(/÷/g, '/').replace(/\^/g, '**'))();
      setDisplay(String(Math.round(result * 1e10) / 1e10));
      setEquation('');
      setIsNewNumber(true);
    } catch {
      setDisplay('Error');
      setIsNewNumber(true);
    }
  }, [equation, display]);

  const clear = useCallback(() => {
    setDisplay('0');
    setEquation('');
    setIsNewNumber(true);
  }, []);

  const backspace = useCallback(() => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
      setIsNewNumber(true);
    }
  }, [display]);

  const toggleSign = useCallback(() => {
    setDisplay(String(-parseFloat(display)));
  }, [display]);

  const buttonClass = "h-12 text-lg font-medium transition-all active:scale-95";

  return (
    <div className="max-w-md mx-auto space-y-4">
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="p-4 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
            <div className="text-right text-muted-foreground h-6 text-sm overflow-hidden">
              {equation}
            </div>
            <div className="text-right text-4xl font-bold overflow-hidden">
              {display}
            </div>
          </div>

          {/* Scientific functions */}
          <div className="grid grid-cols-5 gap-1 p-2 bg-muted/30">
            {[
              { label: 'sin', fn: 'sin' },
              { label: 'cos', fn: 'cos' },
              { label: 'tan', fn: 'tan' },
              { label: 'log', fn: 'log' },
              { label: 'ln', fn: 'ln' },
              { label: '√', fn: 'sqrt' },
              { label: 'x²', fn: 'pow2' },
              { label: '1/x', fn: 'inv' },
              { label: '|x|', fn: 'abs' },
              { label: '^', op: '^' },
            ].map((btn) => (
              <Button
                key={btn.label}
                variant="secondary"
                className={`${buttonClass} text-sm`}
                onClick={() => btn.fn ? handleFunction(btn.fn) : handleOperator(btn.op || '')}
              >
                {btn.label}
              </Button>
            ))}
          </div>

          {/* Memory buttons */}
          <div className="grid grid-cols-5 gap-1 p-2 pt-0">
            <Button variant="outline" className={buttonClass} onClick={() => setMemory(memory + parseFloat(display))}>M+</Button>
            <Button variant="outline" className={buttonClass} onClick={() => setMemory(memory - parseFloat(display))}>M-</Button>
            <Button variant="outline" className={buttonClass} onClick={() => { setDisplay(String(memory)); setIsNewNumber(true); }}>MR</Button>
            <Button variant="outline" className={buttonClass} onClick={() => setMemory(0)}>MC</Button>
            <Button variant="outline" className={buttonClass} onClick={toggleSign}>±</Button>
          </div>

          {/* Number pad */}
          <div className="grid grid-cols-4 gap-1 p-2 pt-0">
            <Button variant="destructive" className={buttonClass} onClick={clear}>C</Button>
            <Button variant="secondary" className={buttonClass} onClick={backspace}>
              <Delete className="h-5 w-5" />
            </Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator('%')}>%</Button>
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator('÷')}>÷</Button>

            {[7, 8, 9].map((n) => (
              <Button key={n} variant="outline" className={buttonClass} onClick={() => handleNumber(String(n))}>{n}</Button>
            ))}
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator('×')}>×</Button>

            {[4, 5, 6].map((n) => (
              <Button key={n} variant="outline" className={buttonClass} onClick={() => handleNumber(String(n))}>{n}</Button>
            ))}
            <Button variant="secondary" className={buttonClass} onClick={() => handleOperator('-')}>−</Button>

            {[1, 2, 3].map((n) => (
              <Button key={n} variant="outline" className={buttonClass} onClick={() => handleNumber(String(n))}>{n}</Button>
            ))}
            <Button className={`${buttonClass} bg-gradient-to-br from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600`} onClick={() => handleOperator('+')}>+</Button>

            <Button variant="outline" className="col-span-2 h-12" onClick={() => handleOperator('00')}>00</Button>
            <Button variant="outline" className={buttonClass} onClick={() => handleNumber('0')}>0</Button>
            <Button className={`${buttonClass} bg-gradient-to-br from-cyan-500 to-blue-500`} onClick={calculate}>
              <Equal className="h-5 w-5" />
            </Button>
            <Button variant="outline" className={buttonClass} onClick={handleDecimal}>.</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
