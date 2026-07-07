'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dices, RotateCcw } from 'lucide-react';

export default function Probability() {
  const [coinResults, setCoinResults] = useState<string[]>([]);
  const [diceResults, setDiceResults] = useState<number[]>([]);
  const [diceCount, setDiceCount] = useState(2);
  const [coinStats, setCoinStats] = useState({ heads: 0, tails: 0 });
  const [diceStats, setDiceStats] = useState<Record<number, number>>({});

  const flipCoin = useCallback(() => {
    const results = Array.from({ length: 10 }, () =>
      Math.random() < 0.5 ? 'H' : 'T'
    );
    setCoinResults(results);

    const heads = results.filter(r => r === 'H').length;
    const tails = results.filter(r => r === 'T').length;
    setCoinStats({ heads, tails });
  }, []);

  const rollDice = useCallback(() => {
    const results = Array.from({ length: diceCount }, () =>
      Math.floor(Math.random() * 6) + 1
    );
    setDiceResults(results);

    const stats: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    results.forEach(r => stats[r]++);
    setDiceStats(stats);
  }, [diceCount]);

  const clearResults = () => {
    setCoinResults([]);
    setDiceResults([]);
    setCoinStats({ heads: 0, tails: 0 });
    setDiceStats({});
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      {/* Coin Flip */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <h3 className="text-lg font-semibold">Coin Flip Simulator</h3>

          <Button onClick={flipCoin} className="gap-2">
            <Dices className="h-4 w-4" />
            Flip 10 Coins
          </Button>

          {coinResults.length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {coinResults.map((result, i) => (
                  <div
                    key={i}
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold ${
                      result === 'H'
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-600 text-white'
                    }`}
                  >
                    {result === 'H' ? '👑' : '🪙'}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-amber-50 dark:bg-amber-950/30 rounded-lg">
                  <p className="text-sm text-muted-foreground">Heads</p>
                  <p className="text-xl font-bold">{coinStats.heads}</p>
                  <p className="text-xs text-muted-foreground">
                    ({(coinStats.heads / coinResults.length * 100).toFixed(0)}%)
                  </p>
                </div>
                <div className="text-center p-3 bg-slate-100 dark:bg-slate-800 rounded-lg">
                  <p className="text-sm text-muted-foreground">Tails</p>
                  <p className="text-xl font-bold">{coinStats.tails}</p>
                  <p className="text-xs text-muted-foreground">
                    ({(coinStats.tails / coinResults.length * 100).toFixed(0)}%)
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dice Roll */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <h3 className="text-lg font-semibold">Dice Roll Simulator</h3>

          <div className="flex gap-4 items-center">
            <label className="text-sm">Number of Dice:</label>
            <select
              value={diceCount}
              onChange={(e) => setDiceCount(Number(e.target.value))}
              className="border rounded px-3 py-1"
            >
              {[1, 2, 3, 4, 5, 6].map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>

            <Button onClick={rollDice} className="gap-2">
              <Dices className="h-4 w-4" />
              Roll Dice
            </Button>
          </div>

          {diceResults.length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-3 justify-center">
                {diceResults.map((result, i) => (
                  <div
                    key={i}
                    className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                  >
                    {result}
                  </div>
                ))}
              </div>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">Total: {diceResults.reduce((a, b) => a + b, 0)}</p>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {[1, 2, 3, 4, 5, 6].map(n => (
                  <div key={n} className="text-center">
                    <p className="text-xs text-muted-foreground">{n}</p>
                    <p className="font-bold">{diceStats[n] || 0}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Button variant="outline" onClick={clearResults} className="gap-2 w-full">
        <RotateCcw className="h-4 w-4" />
        Clear Results
      </Button>
    </div>
  );
}
