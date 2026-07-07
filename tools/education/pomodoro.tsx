'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Timer, Play, Pause, RotateCcw } from 'lucide-react';

type Phase = 'work' | 'shortBreak' | 'longBreak';

const phases: Record<Phase, { duration: number; label: string }> = {
  work: { duration: 25 * 60, label: 'Work' },
  shortBreak: { duration: 5 * 60, label: 'Short Break' },
  longBreak: { duration: 15 * 60, label: 'Long Break' },
};

export default function PomodoroTimer() {
  const [phase, setPhase] = useState<Phase>('work');
  const [timeLeft, setTimeLeft] = useState(phases.work.duration);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Play sound and move to next phase
      if (phase === 'work') {
        const nextPhase = (sessions + 1) % 4 === 0 ? 'longBreak' : 'shortBreak';
        setPhase(nextPhase);
        setTimeLeft(phases[nextPhase].duration);
        setSessions((s) => s + 1);
      } else {
        setPhase('work');
        setTimeLeft(phases.work.duration);
      }
      setIsRunning(false);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft, phase, sessions]);

  const reset = () => {
    setIsRunning(false);
    setTimeLeft(phases[phase].duration);
  };

  const selectPhase = (newPhase: Phase) => {
    setPhase(newPhase);
    setTimeLeft(phases[newPhase].duration);
    setIsRunning(false);
  };

  return (
    <div className="space-y-6 max-w-md mx-auto text-center">
      <div className="flex gap-2 justify-center">
        {(Object.keys(phases) as Phase[]).map((p) => (
          <Button
            key={p}
            variant={phase === p ? 'default' : 'outline'}
            onClick={() => selectPhase(p)}
          >
            {phases[p].label}
          </Button>
        ))}
      </div>

      <Card className="p-12">
        <CardContent className="space-y-6">
          <p className="text-muted-foreground">{phases[phase].label}</p>
          <p className="text-7xl font-mono font-bold">{formatTime(timeLeft)}</p>

          <div className="flex gap-2 justify-center">
            <Button onClick={() => setIsRunning(!isRunning)} size="lg" className="gap-2">
              {isRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              {isRunning ? 'Pause' : 'Start'}
            </Button>
            <Button onClick={reset} size="lg" variant="outline">
              <RotateCcw className="h-5 w-5" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-muted/50">
        <CardContent className="pt-4">
          <p className="text-sm text-muted-foreground">Completed Sessions: {sessions}</p>
        </CardContent>
      </Card>
    </div>
  );
}
