'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export default function TimestampConverter() {
  const [timestamp, setTimestamp] = useState(Math.floor(Date.now() / 1000).toString());
  const [dateString, setDateString] = useState(new Date().toISOString());
  const [result, setResult] = useState<{
    date: string;
    readable: string;
    local: string;
  } | null>(null);

  const fromTimestamp = () => {
    const ts = parseInt(timestamp);
    if (isNaN(ts)) {
      toast.error('Invalid timestamp');
      return;
    }

    const date = new Date(ts * 1000);
    setResult({
      date: date.toISOString(),
      readable: date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      local: date.toLocaleString(),
    });
    toast.success('Converted');
  };

  const toTimestamp = () => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      toast.error('Invalid date');
      return;
    }

    setTimestamp(Math.floor(date.getTime() / 1000).toString());
    fromTimestamp();
  };

  const setCurrentTime = () => {
    const now = Date.now();
    setTimestamp(Math.floor(now / 1000).toString());
    setDateString(new Date(now).toISOString());
    fromTimestamp();
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <Button onClick={setCurrentTime} variant="outline" className="w-full">
        <Clock className="h-4 w-4 mr-2" />
        Set to Current Time
      </Button>

      <div className="grid grid-cols-1 gap-4">
        <Card>
          <CardContent className="pt-4">
            <Label>Unix Timestamp (seconds)</Label>
            <div className="flex gap-2 mt-2">
              <Input
                value={timestamp}
                onChange={(e) => setTimestamp(e.target.value)}
                className="font-mono"
              />
              <Button onClick={fromTimestamp}>
                <ArrowRight className="h-4 w-4 rotate-90" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-4">
            <Label>ISO Date String</Label>
            <div className="flex gap-2 mt-2">
              <Input
                type="datetime-local"
                value={dateString}
                onChange={(e) => setDateString(e.target.value)}
                className="font-mono"
              />
              <Button onClick={toTimestamp}>
                <ArrowRight className="h-4 w-4 rotate-270" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {result && (
        <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30">
          <CardContent className="pt-4 space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">ISO 8601</p>
              <p className="font-mono">{result.date}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Readable</p>
              <p className="font-medium">{result.readable}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Local</p>
              <p className="font-mono">{result.local}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
