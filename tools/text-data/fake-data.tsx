'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Copy, Database } from 'lucide-react';
import { toast } from 'sonner';

const firstNames = ['James', 'John', 'Robert', 'Michael', 'William', 'Mary', 'Patricia', 'Jennifer', 'Linda', 'Barbara'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego'];
const streets = ['Main St', 'Oak Ave', 'Maple Dr', 'Cedar Ln', 'Elm St', 'Park Ave', 'Lake Dr', 'Hill Rd'];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomEmail(first: string, last: string): string {
  const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'example.com'];
  return `${first.toLowerCase()}.${last.toLowerCase()}${Math.floor(Math.random() * 100)}@${randomItem(domains)}`;
}

function randomPhone(): string {
  return `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;
}

function randomDate(start: Date, end: Date): string {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString().split('T')[0];
}

function randomId(): number {
  return Math.floor(Math.random() * 10000);
}

function randomAge(): number {
  return Math.floor(Math.random() * 60) + 18;
}

function randomCompany(): string {
  const companies = ['Axiom Solutions', 'BrightWave Inc', 'CloudPeak Ltd', 'DynamicFlow Corp', 'EcoNova LLC', 'FutureTech Partners', 'GoldenPath Holdings', 'HorizonMedia Group'];
  return randomItem(companies);
}

function randomJob(): string {
  const jobs = ['Software Engineer', 'Product Manager', 'Data Analyst', 'UX Designer', 'Marketing Director', 'Sales Representative', 'Project Manager', 'Business Analyst'];
  return randomItem(jobs);
}

interface DataRow {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  birthDate: string;
  age: number;
  company: string;
  jobTitle: string;
  salary: number;
}

function generateData(count: number): DataRow[] {
  const data: DataRow[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = randomItem(firstNames);
    const lastName = randomItem(lastNames);

    data.push({
      id: randomId(),
      firstName,
      lastName,
      email: randomEmail(firstName, lastName),
      phone: randomPhone(),
      address: `${Math.floor(Math.random() * 9000) + 1000} ${randomItem(streets)}`,
      city: randomItem(cities),
      birthDate: randomDate(new Date(1960, 0, 1), new Date(2005, 0, 1)),
      age: randomAge(),
      company: randomCompany(),
      jobTitle: randomJob(),
      salary: Math.floor(Math.random() * 150000) + 30000,
    });
  }

  return data;
}

export default function FakeData() {
  const [count, setCount] = useState(10);
  const [format, setFormat] = useState<'json' | 'csv' | 'sql'>('json');
  const [output, setOutput] = useState('');

  const generate = () => {
    const data = generateData(count);

    if (format === 'json') {
      setOutput(JSON.stringify(data, null, 2));
    } else if (format === 'csv') {
      const headers = Object.keys(data[0]).join(',');
      const rows = data.map(row => Object.values(row).join(',')).join('\n');
      setOutput(`${headers}\n${rows}`);
    } else {
      const sql = data.map(row =>
        `INSERT INTO users (id, first_name, last_name, email, phone, address, city, birth_date, age, company, job_title, salary) VALUES (${row.id}, '${row.firstName}', '${row.lastName}', '${row.email}', '${row.phone}', '${row.address}', '${row.city}', '${row.birthDate}', ${row.age}, '${row.company}', '${row.jobTitle}', ${row.salary});`
      ).join('\n');
      setOutput(sql);
    }

    toast.success(`Generated ${count} records`);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label>Number of Records</Label>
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
          <Label>Output Format</Label>
          <Select value={format} onValueChange={(v: any) => setFormat(v)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="json">JSON</SelectItem>
              <SelectItem value="csv">CSV</SelectItem>
              <SelectItem value="sql">SQL Insert</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex gap-2">
        <Button onClick={generate} className="gap-2">
          <Database className="h-4 w-4" />
          Generate Data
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
        placeholder="Generated fake data will appear here..."
        className="min-h-[400px] font-mono text-sm"
      />
    </div>
  );
}
