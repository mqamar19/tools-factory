'use client';

import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, Award } from 'lucide-react';
import { toast } from 'sonner';

export default function CertificateMaker() {
  const [name, setName] = useState('');
  const [course, setCourse] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [issuer, setIssuer] = useState('Ocean of Tools Academy');
  const [template, setTemplate] = useState('classic');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateCertificate = useCallback(() => {
    if (!name.trim()) {
      toast.error('Please enter recipient name');
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 1200;
    canvas.height = 850;

    // Background
    const templates = {
      classic: {
        bg: '#FFFEF7',
        border: '#D4AF37',
        text: '#2C2C2C',
        accent: '#D4AF37',
      },
      modern: {
        bg: '#FFFFFF',
        border: '#1E40AF',
        text: '#1E293B',
        accent: '#3B82F6',
      },
      elegant: {
        bg: '#FAFAFA',
        border: '#059669',
        text: '#1F2937',
        accent: '#059669',
      },
    };

    const t = templates[template as keyof typeof templates] || templates.classic;

    // Draw background
    ctx.fillStyle = t.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw border
    ctx.strokeStyle = t.border;
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    // Inner border
    ctx.lineWidth = 2;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

    // Decorative corners
    ctx.fillStyle = t.accent;
    ctx.font = 'bold 60px Georgia';
    ctx.fillText('★', 60, 80);
    ctx.fillText('★', canvas.width - 90, 80);
    ctx.fillText('★', 60, canvas.height - 40);
    ctx.fillText('★', canvas.width - 90, canvas.height - 40);

    // Title
    ctx.fillStyle = t.accent;
    ctx.font = 'bold 60px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText('CERTIFICATE', canvas.width / 2, 150);

    // Subtitle
    ctx.font = '24px Arial';
    ctx.fillStyle = t.text;
    ctx.fillText('OF ACHIEVEMENT', canvas.width / 2, 185);

    // Body text
    ctx.font = '20px Arial';
    ctx.fillText('This certificate is proudly presented to', canvas.width / 2, 260);

    // Name
    ctx.font = 'bold 48px Georgia';
    ctx.fillStyle = t.accent;
    ctx.fillText(name.toUpperCase(), canvas.width / 2, 340);

    // Underline
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 250, 360);
    ctx.lineTo(canvas.width / 2 + 250, 360);
    ctx.strokeStyle = t.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Course text
    ctx.font = '20px Arial';
    ctx.fillStyle = t.text;
    ctx.fillText('for successfully completing', canvas.width / 2, 420);

    // Course title
    ctx.font = 'bold 32px Georgia';
    ctx.fillStyle = t.accent;
    ctx.fillText(course || 'The Course', canvas.width / 2, 480);

    // Date
    ctx.font = '18px Arial';
    ctx.fillStyle = t.text;
    ctx.fillText(date ? `Awarded on ${new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}` : '', canvas.width / 2, 560);

    // Issuer
    ctx.font = '24px Georgia';
    ctx.fillText(issuer || 'Ocean of Tools Academy', canvas.width / 2, 650);

    // Signature line
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2 - 100, 700);
    ctx.lineTo(canvas.width / 2 + 100, 700);
    ctx.strokeStyle = t.text;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.font = '16px Arial';
    ctx.fillText('Certificate ID: ' + Math.random().toString(36).substr(2, 9).toUpperCase(), canvas.width / 2, 780);

    toast.success('Certificate generated');
  }, [name, course, date, issuer, template]);

  const downloadCertificate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'certificate.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Recipient Name</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
          />
        </div>

        <div className="space-y-2">
          <Label>Course/Certificate Title</Label>
          <Input
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            placeholder="Web Development Mastery"
          />
        </div>

        <div className="space-y-2">
          <Label>Date</Label>
          <Input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Issuing Organization</Label>
          <Input
            value={issuer}
            onChange={(e) => setIssuer(e.target.value)}
            placeholder="Ocean of Tools Academy"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Template Style</Label>
        <Select value={template} onValueChange={setTemplate}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="classic">Classic Gold</SelectItem>
            <SelectItem value="modern">Modern Blue</SelectItem>
            <SelectItem value="elegant">Elegant Green</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2">
        <Button onClick={generateCertificate} className="gap-2">
          <Award className="h-4 w-4" />
          Generate Certificate
        </Button>
        <Button variant="outline" onClick={downloadCertificate}>
          <Download className="h-4 w-4 mr-2" />
          Download PNG
        </Button>
      </div>

      <div className="border rounded-lg p-4 bg-muted/30">
        <canvas
          ref={canvasRef}
          className="max-w-full mx-auto border shadow-lg"
        />
      </div>
    </div>
  );
}
