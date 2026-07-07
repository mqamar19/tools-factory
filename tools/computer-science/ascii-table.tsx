'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, Search } from 'lucide-react';

const asciiData = Array.from({ length: 128 }, (_, i) => ({
  decimal: i,
  hex: i.toString(16).toUpperCase().padStart(2, '0'),
  binary: i.toString(2).padStart(8, '0'),
  char: i >= 32 && i < 127 ? String.fromCharCode(i) : i === 32 ? 'SPC' : i === 13 ? 'CR' : i === 10 ? 'LF' : 'N/A',
  description: i === 0 ? 'NULL' :
    i === 1 ? 'SOH' : i === 2 ? 'STX' : i === 3 ? 'ETX' :
    i === 4 ? 'EOT' : i === 5 ? 'ENQ' : i === 6 ? 'ACK' :
    i === 7 ? 'BEL' : i === 8 ? 'BS' : i === 9 ? 'TAB' :
    i === 10 ? 'LF' : i === 11 ? 'VT' : i === 12 ? 'FF' :
    i === 13 ? 'CR' : i === 14 ? 'SO' : i === 15 ? 'SI' :
    i === 16 ? 'DLE' : i === 17 ? 'DC1' : i === 18 ? 'DC2' :
    i === 19 ? 'DC3' : i === 20 ? 'DC4' : i === 21 ? 'NAK' :
    i === 22 ? 'SYN' : i === 23 ? 'ETB' : i === 24 ? 'CAN' :
    i === 25 ? 'EM' : i === 26 ? 'SUB' : i === 27 ? 'ESC' :
    i === 28 ? 'FS' : i === 29 ? 'GS' : i === 30 ? 'RS' :
    i === 31 ? 'US' : i === 127 ? 'DEL' : String.fromCharCode(i),
}));

export default function AsciiTable() {
  const [filter, setFilter] = useState('');

  const filteredData = filter
    ? asciiData.filter(row =>
        row.char.toLowerCase().includes(filter.toLowerCase()) ||
        row.decimal.toString().includes(filter) ||
        row.hex.toLowerCase().includes(filter.toLowerCase())
      )
    : asciiData;

  return (
    <div className="space-y-6">
      <div className="flex gap-2 items-center">
        <Input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search by character, decimal, or hex..."
          className="max-w-md"
        />
        <Button variant="outline" onClick={() => setFilter('')}>
          Clear
        </Button>
      </div>

      <Card>
        <CardContent className="pt-4">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="px-3 py-2 text-left">Dec</th>
                  <th className="px-3 py-2 text-left">Hex</th>
                  <th className="px-3 py-2 text-left">Binary</th>
                  <th className="px-3 py-2 text-left">Char</th>
                  <th className="px-3 py-2 text-left">Description</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((row) => (
                  <tr
                    key={row.decimal}
                    className="border-b hover:bg-muted/50 cursor-pointer"
                    onClick={() => {
                      navigator.clipboard.writeText(row.char === 'SPC' ? ' ' : row.char);
                    }}
                  >
                    <td className="px-3 py-2 font-mono">{row.decimal}</td>
                    <td className="px-3 py-2 font-mono">{row.hex}</td>
                    <td className="px-3 py-2 font-mono text-xs">{row.binary}</td>
                    <td className="px-3 py-2 font-mono font-bold">{row.char}</td>
                    <td className="px-3 py-2">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <p className="text-sm text-muted-foreground text-center">
        Click any row to copy the character. Control characters (0-31, 127) are non-printable.
      </p>
    </div>
  );
}
