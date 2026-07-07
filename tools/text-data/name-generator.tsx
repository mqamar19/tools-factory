'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Copy, RefreshCw, User } from 'lucide-react';
import { toast } from 'sonner';

const firstNames = {
  male: ['James', 'John', 'Robert', 'Michael', 'William', 'David', 'Richard', 'Joseph', 'Thomas', 'Charles', 'Daniel', 'Matthew', 'Anthony', 'Mark', 'Steven', 'Paul', 'Andrew', 'Joshua', 'Kenneth', 'Kevin'],
  female: ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Barbara', 'Elizabeth', 'Susan', 'Jessica', 'Sarah', 'Karen', 'Nancy', 'Lisa', 'Betty', 'Margaret', 'Sandra', 'Ashley', 'Dorothy', 'Kimberly', 'Emily', 'Donna'],
  all: [] as string[]
};

const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];

firstNames.all = [...firstNames.male, ...firstNames.female];

export default function NameGenerator() {
  const [count, setCount] = useState(10);
  const [gender, setGender] = useState<'male' | 'female' | 'all'>('all');
  const [includeMiddle, setIncludeMiddle] = useState(false);
  const [output, setOutput] = useState('');

  const generateNames = () => {
    const names: string[] = [];

    for (let i = 0; i < count; i++) {
      const firstNameList = gender === 'all' ? firstNames.all : firstNames[gender];
      const firstName = firstNameList[Math.floor(Math.random() * firstNameList.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];

      if (includeMiddle) {
        const middleName = firstNames.all[Math.floor(Math.random() * firstNames.all.length)];
        names.push(`${firstName} ${middleName} ${lastName}`);
      } else {
        names.push(`${firstName} ${lastName}`);
      }
    }

    setOutput(names.join('\n'));
    toast.success(`Generated ${count} names`);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label>Number of Names</Label>
          <Select value={count.toString()} onValueChange={(v) => setCount(Number(v))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 20, 50, 100].map(n => (
                <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Gender</Label>
          <Select value={gender} onValueChange={(v: any) => setGender(v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 pt-8">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeMiddle}
              onChange={(e) => setIncludeMiddle(e.target.checked)}
              className="rounded"
            />
            <span className="text-sm font-medium">Include Middle Name</span>
          </label>
        </div>
      </div>

      <div className="flex gap-2">
        <Button onClick={generateNames} className="gap-2">
          <User className="h-4 w-4" />
          Generate Names
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            navigator.clipboard.writeText(output);
            toast.success('Copied to clipboard');
          }}
          disabled={!output}
        >
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </Button>
      </div>

      <Textarea
        value={output}
        readOnly
        placeholder="Generated names will appear here..."
        className="min-h-[300px]"
      />
    </div>
  );
}
