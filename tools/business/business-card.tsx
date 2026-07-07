'use client';

import { useState, useRef, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { CreditCard, Download } from 'lucide-react';

export default function BusinessCard() {
  const [info, setInfo] = useState({
    name: 'John Doe',
    title: 'Software Engineer',
    company: 'Tech Corp',
    email: 'john@techcorp.com',
    phone: '+1 234 567 890',
    website: 'www.techcorp.com',
  });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateCard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 350;
    canvas.height = 200;

    // Background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#06b6d4');
    gradient.addColorStop(1, '#3b82f6');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Name
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px Arial';
    ctx.fillText(info.name, 20, 40);

    // Title
    ctx.font = '14px Arial';
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fillText(info.title, 20, 60);

    // Company
    ctx.font = 'bold 18px Arial';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(info.company, 20, 90);

    // Contact info
    ctx.font = '12px Arial';
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fillText(info.email, 20, 130);
    ctx.fillText(info.phone, 20, 150);
    ctx.fillText(info.website, 20, 170);
  }, [info]);

  const downloadCard = () => {
    generateCard();
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'business-card.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Name</Label>
          <Input value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Title</Label>
          <Input value={info.title} onChange={(e) => setInfo({ ...info, title: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Company</Label>
          <Input value={info.company} onChange={(e) => setInfo({ ...info, company: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Email</Label>
          <Input value={info.email} onChange={(e) => setInfo({ ...info, email: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Phone</Label>
          <Input value={info.phone} onChange={(e) => setInfo({ ...info, phone: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Website</Label>
          <Input value={info.website} onChange={(e) => setInfo({ ...info, website: e.target.value })} />
        </div>
      </div>

      <Button onClick={generateCard} className="gap-2">
        <CreditCard className="h-4 w-4" />
        Preview
      </Button>

      <Card>
        <CardContent className="pt-4 flex justify-center">
          <canvas ref={canvasRef} className="border rounded shadow" />
        </CardContent>
      </Card>

      <Button onClick={downloadCard} variant="outline" className="gap-2 w-full">
        <Download className="h-4 w-4" />
        Download PNG
      </Button>
    </div>
  );
}
