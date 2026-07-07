'use client';

import { useState, useRef, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { User, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function ResumeBuilder() {
  const [info, setInfo] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 234 567 890',
    summary: 'Experienced professional with a passion for innovation.',
    experience: 'Software Engineer at Tech Corp (2020-Present)',
    education: 'BS in Computer Science - University',
    skills: 'JavaScript, React, Node.js, Python',
  });

  const generatePdf = () => {
    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(24);
    doc.text(info.name, 105, y, { align: 'center' });
    y += 12;

    doc.setFontSize(10);
    doc.text(`${info.email} | ${info.phone}`, 105, y, { align: 'center' });
    y += 20;

    doc.setFontSize(14);
    doc.text('Professional Summary', 20, y);
    y += 8;
    doc.setLineWidth(0.5);
    doc.line(20, y, 190, y);
    y += 8;
    doc.setFontSize(10);
    doc.text(info.summary, 20, y, { maxWidth: 170 });
    y += 25;

    doc.setFontSize(14);
    doc.text('Experience', 20, y);
    y += 8;
    doc.line(20, y, 190, y);
    y += 8;
    doc.setFontSize(10);
    info.experience.split('\n').forEach(line => {
      doc.text(line, 20, y);
      y += 6;
    });
    y += 10;

    doc.setFontSize(14);
    doc.text('Education', 20, y);
    y += 8;
    doc.line(20, y, 190, y);
    y += 8;
    doc.setFontSize(10);
    doc.text(info.education, 20, y);
    y += 15;

    doc.setFontSize(14);
    doc.text('Skills', 20, y);
    y += 8;
    doc.line(20, y, 190, y);
    y += 8;
    doc.setFontSize(10);
    doc.text(info.skills, 20, y);

    doc.save('resume.pdf');
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Full Name</Label>
          <Input value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Email</Label>
          <Input value={info.email} onChange={(e) => setInfo({ ...info, email: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Phone</Label>
          <Input value={info.phone} onChange={(e) => setInfo({ ...info, phone: e.target.value })} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Professional Summary</Label>
        <Textarea value={info.summary} onChange={(e) => setInfo({ ...info, summary: e.target.value })} rows={3} />
      </div>

      <div className="space-y-2">
        <Label>Experience</Label>
        <Textarea value={info.experience} onChange={(e) => setInfo({ ...info, experience: e.target.value })} rows={3} />
      </div>

      <div className="space-y-2">
        <Label>Education</Label>
        <Input value={info.education} onChange={(e) => setInfo({ ...info, education: e.target.value })} />
      </div>

      <div className="space-y-2">
        <Label>Skills</Label>
        <Input value={info.skills} onChange={(e) => setInfo({ ...info, skills: e.target.value })} />
      </div>

      <Button onClick={generatePdf} className="gap-2">
        <Download className="h-4 w-4" />
        Download Resume PDF
      </Button>
    </div>
  );
}
