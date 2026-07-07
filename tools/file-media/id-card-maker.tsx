'use client';

import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { CreditCard, Download, Upload } from 'lucide-react';
import { toast } from 'sonner';

export default function IdCardMaker() {
  const [name, setName] = useState('John Doe');
  const [title, setTitle] = useState('Software Engineer');
  const [company, setCompany] = useState('Tech Corp');
  const [employeeId, setEmployeeId] = useState('EMP-12345');
  const [photo, setPhoto] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handlePhotoUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setPhoto(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const generateIdCard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 400;
    canvas.height = 250;

    // Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Header
    ctx.fillStyle = '#0EA5E9';
    ctx.fillRect(0, 0, canvas.width, 60);

    // Company name
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(company || 'Company Name', canvas.width / 2, 38);

    // Photo area
    if (photo) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 20, 80, 100, 120);
        finishCard(ctx, canvas.width, canvas.height);
      };
      img.src = photo;
    } else {
      // Placeholder photo
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(20, 80, 100, 120);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '14px Arial';
      ctx.fillText('PHOTO', 70, 145);
      finishCard(ctx, canvas.width, canvas.height);
    }

    function finishCard(context: CanvasRenderingContext2D, w: number, h: number) {
      // Name
      context.fillStyle = '#0F172A';
      context.font = 'bold 22px Arial';
      context.textAlign = 'left';
      context.fillText(name || 'Employee Name', 140, 100);

      // Title
      context.fillStyle = '#64748B';
      context.font = '16px Arial';
      context.fillText(title || 'Job Title', 140, 125);

      // Employee ID
      context.fillStyle = '#0EA5E9';
      context.font = 'bold 14px Arial';
      context.fillText(`ID: ${employeeId || 'N/A'}`, 140, 160);

      // Border
      context.strokeStyle = '#0EA5E9';
      context.lineWidth = 3;
      context.strokeRect(2, 2, w - 4, h - 4);

      toast.success('ID Card generated');
    }
  }, [name, title, company, employeeId, photo]);

  const downloadIdCard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'id-card.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Full Name</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
          />
        </div>

        <div className="space-y-2">
          <Label>Job Title</Label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Software Engineer"
          />
        </div>

        <div className="space-y-2">
          <Label>Company</Label>
          <Input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Tech Corp"
          />
        </div>

        <div className="space-y-2">
          <Label>Employee ID</Label>
          <Input
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            placeholder="EMP-12345"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Photo</Label>
        <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 border-2 border-dashed rounded-lg hover:border-cyan-500">
          <Upload className="h-5 w-5" />
          <span>Upload Photo</span>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
        </label>
        {photo && (
          <img src={photo} alt="Preview" className="w-20 h-20 object-cover rounded-lg mt-2" />
        )}
      </div>

      <div className="flex gap-2">
        <Button onClick={generateIdCard} className="gap-2">
          <CreditCard className="h-4 w-4" />
          Generate ID Card
        </Button>
        <Button variant="outline" onClick={downloadIdCard}>
          <Download className="h-4 w-4 mr-2" />
          Download PNG
        </Button>
      </div>

      <Card className="inline-block">
        <CardContent className="pt-4 p-4">
          <canvas
            ref={canvasRef}
            className="border shadow-lg"
          />
        </CardContent>
      </Card>
    </div>
  );
}
