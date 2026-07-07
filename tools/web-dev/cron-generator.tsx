'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Clock, Copy } from 'lucide-react';
import { toast } from 'sonner';

type CronFields = {
  minute: string;
  hour: string;
  dayOfMonth: string;
  month: string;
  dayOfWeek: string;
};

export default function CronGenerator() {
  const [fields, setFields] = useState({
    minute: '*',
    hour: '*',
    dayOfMonth: '*',
    month: '*',
    dayOfWeek: '*',
  });
  const [expression, setExpression] = useState('* * * * *'); const [description, setDescription] = useState('');

  const updateField = (field: string, value: string) => {
    const newFields = { ...fields, [field]: value };
    setFields(newFields);
    const cron = `${newFields.minute} ${newFields.hour} ${newFields.dayOfMonth} ${newFields.month} ${newFields.dayOfWeek}`;
    setExpression(cron);
    setDescription(describeCron(newFields));
  };

  const describeCron = (fields: CronFields) => {
    const { minute, hour, dayOfMonth, month, dayOfWeek } = fields;

    if (minute === '*' && hour === '*' && dayOfMonth === '*' && month === '*' && dayOfWeek === '*') {
      return 'Every minute';
    }

    let parts: string[] = [];

    if (hour === '*' && minute !== '*') {
      parts.push(`At minute ${minute}`);
    } else if (hour !== '*' && minute !== '*') {
      parts.push(`At ${hour.padStart(2, '0')}:${minute.padStart(2, '0')}`);
    }

    if (dayOfWeek !== '*') {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      parts.push(`on ${days[parseInt(dayOfWeek)]}`);
    }

    if (dayOfMonth !== '*') {
      parts.push(`on day ${dayOfMonth} of the month`);
    }

    return parts.length > 0 ? parts.join(', ') : 'Custom schedule';
  };

  const presets = {
    'Every minute': { minute: '*', hour: '*', dayOfMonth: '*', month: '*', dayOfWeek: '*' },
    'Hourly': { minute: '0', hour: '*', dayOfMonth: '*', month: '*', dayOfWeek: '*' },
    'Daily at midnight': { minute: '0', hour: '0', dayOfMonth: '*', month: '*', dayOfWeek: '*' },
    'Weekly': { minute: '0', hour: '0', dayOfMonth: '*', month: '*', dayOfWeek: '0' },
    'Monthly': { minute: '0', hour: '0', dayOfMonth: '1', month: '*', dayOfWeek: '*' },
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="space-y-2">
        <Label>Quick Presets</Label>
        <div className="flex flex-wrap gap-2">
          {Object.entries(presets).map(([name, values]) => (
            <Button
              key={name}
              variant="outline"
              size="sm"
              onClick={() => {
                setFields(values);
                setExpression(`${values.minute} ${values.hour} ${values.dayOfMonth} ${values.month} ${values.dayOfWeek}`);
                setDescription(describeCron(values));
              }}
            >
              {name}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {[
          { key: 'minute', label: 'Min' },
          { key: 'hour', label: 'Hour' },
          { key: 'dayOfMonth', label: 'DOM' },
          { key: 'month', label: 'Month' },
          { key: 'dayOfWeek', label: 'DOW' },
        ].map(({ key, label }) => (
          <div key={key} className="space-y-1">
            <Label className="text-xs">{label}</Label>
            <Input
              value={fields[key as keyof typeof fields]}
              onChange={(e) => updateField(key, e.target.value)}
              className="text-center font-mono"
            />
          </div>
        ))}
      </div>

      <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30">
        <CardContent className="pt-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Cron Expression</p>
              <p className="text-lg font-mono font-bold">{expression}</p>
              <p className="text-sm">{description}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                navigator.clipboard.writeText(expression);
                toast.success('Copied');
              }}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-muted/50">
        <CardContent className="pt-4 text-sm space-y-2">
          <p className="font-medium">Format: minute hour day-of-month month day-of-week</p>
          <div className="text-muted-foreground">
            <p>* = any value</p>
            <p>, = value list separator</p>
            <p>- = range</p>
            <p>/ = step values</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
