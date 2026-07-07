'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText, Download } from 'lucide-react';
import { toast } from 'sonner';
import { jsPDF } from 'jspdf';

export default function TextToPdf() {
  const [text, setText] = useState('');
  const [fontSize, setFontSize] = useState(12);
  const [fontFamily, setFontFamily] = useState('helvetica');
  const [pageSize, setPageSize] = useState('a4');

  const convertToPdf = () => {
    if (!text.trim()) {
      toast.error('Please enter some text');
      return;
    }

    const sizes: Record<string, [number, number]> = {
      'a4': [210, 297],
      'letter': [215.9, 279.4],
      'legal': [215.9, 355.6],
      'a5': [148, 210],
    };

    const [width, height] = sizes[pageSize] || sizes['a4'];
    const doc = new jsPDF({
      unit: 'mm',
      format: pageSize as any,
    });

    // Set font
    doc.setFont(fontFamily);

    // Calculate margins and usable area
    const margin = 20;
    const usableWidth = width - margin * 2;
    const lineHeight = fontSize * 0.5;

    // Split text into lines that fit the page
    const lines = doc.splitTextToSize(text, usableWidth);

    let y = margin + fontSize;
    let pageIndex = 0;

    for (let i = 0; i < lines.length; i++) {
      if (y > height - margin) {
        doc.addPage();
        y = margin + fontSize;
        pageIndex++;
      }
      doc.setFontSize(fontSize);
      doc.text(lines[i], margin, y);
      y += lineHeight;
    }

    doc.save('document.pdf');
    toast.success('PDF created successfully');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label>Font Size</Label>
          <Input
            type="number"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            min={8}
            max={72}
          />
        </div>

        <div className="space-y-2">
          <Label>Font Family</Label>
          <Select value={fontFamily} onValueChange={setFontFamily}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="helvetica">Helvetica</SelectItem>
              <SelectItem value="times">Times Roman</SelectItem>
              <SelectItem value="courier">Courier</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Page Size</Label>
          <Select value={pageSize} onValueChange={setPageSize}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="a4">A4</SelectItem>
              <SelectItem value="letter">Letter</SelectItem>
              <SelectItem value="legal">Legal</SelectItem>
              <SelectItem value="a5">A5</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Text Content</Label>
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter the text you want to convert to PDF..."
          className="min-h-[400px]"
        />
      </div>

      <Button onClick={convertToPdf} className="gap-2">
        <FileText className="h-4 w-4" />
        Generate PDF
      </Button>
    </div>
  );
}
