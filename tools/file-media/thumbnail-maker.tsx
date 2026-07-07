'use client';

import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Youtube, Download, Upload, Type, Image as ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function ThumbnailMaker() {
  const [title, setTitle] = useState('Amazing Title!');
  const [subtitle, setSubtitle] = useState('Click to Watch');
  const [background, setBackground] = useState<string | null>(null);
  const [accentColor, setAccentColor] = useState('#FF0000');
  const [fontSize, setFontSize] = useState(48);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleBackgroundUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setBackground(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const generateThumbnail = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 1280;
    canvas.height = 720;

    // Background
    if (background) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        addText(ctx, canvas.width, canvas.height);
      };
      img.src = background;
    } else {
      // Gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#1e1b4b');
      gradient.addColorStop(1, '#0f172a');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      addText(ctx, canvas.width, canvas.height);
    }

    function addText(context: CanvasRenderingContext2D, w: number, h: number) {
      const lines = title.split('\n');
      let y = 280;
      const lineHeight = fontSize + 10;

      context.textAlign = 'center';
      lines.forEach((line) => {
        // Text shadow
        context.fillStyle = 'rgba(0,0,0,0.5)';
        context.font = `bold ${fontSize}px Arial Black, Arial, sans-serif`;
        context.fillText(line, w / 2 + 3, y + 3);

        // Main text
        context.fillStyle = '#FFFFFF';
        context.fillText(line, w / 2, y);

        y += lineHeight;
      });

      // Subtitle
      if (subtitle) {
        context.font = `bold 24px Arial`;
        context.fillStyle = accentColor;
        context.fillText(subtitle, w / 2, 550);
      }

      // Accent elements
      context.fillStyle = accentColor;
      context.fillRect(50, 50, 8, 150);
      context.fillRect(w - 58, h - 200, 8, 150);

      // Play button hint
      context.beginPath();
      context.arc(w / 2, h / 2 - 50, 50, 0, Math.PI * 2);
      context.fillStyle = 'rgba(255,255,255,0.2)';
      context.fill();

      context.beginPath();
      context.moveTo(w / 2 - 12, h / 2 - 70);
      context.lineTo(w / 2 - 12, h / 2 - 30);
      context.lineTo(w / 2 + 20, h / 2 - 50);
      context.fillStyle = 'rgba(255,255,255,0.8)';
      context.fill();

      toast.success('Thumbnail generated');
    }
  }, [title, subtitle, background, accentColor, fontSize]);

  const downloadThumbnail = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'thumbnail.jpg';
    link.href = canvas.toDataURL('image/jpeg', 0.9);
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Title</Label>
          <Textarea
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Amazing Video Title!"
            rows={2}
          />
        </div>

        <div className="space-y-2">
          <Label>Subtitle (optional)</Label>
          <Input
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Click to Watch"
          />
        </div>

        <div className="space-y-2">
          <Label>Font Size</Label>
          <Input
            type="number"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            min={24}
            max={80}
          />
        </div>

        <div className="space-y-2">
          <Label>Accent Color</Label>
          <div className="flex gap-2 items-center">
            <input
              type="color"
              value={accentColor}
              onChange={(e) => setAccentColor(e.target.value)}
              className="w-10 h-10 rounded cursor-pointer"
            />
            <span className="text-sm font-mono">{accentColor}</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Background Image (optional)</Label>
        <div className="flex items-center gap-4">
          <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 border-2 border-dashed rounded-lg hover:border-cyan-500">
            <Upload className="h-5 w-5" />
            <span>Upload Image</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleBackgroundUpload}
              className="hidden"
            />
          </label>
          {background && (
            <Button variant="outline" onClick={() => setBackground(null)}>
              Remove
            </Button>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <Button onClick={generateThumbnail} className="gap-2">
          <Youtube className="h-4 w-4" />
          Generate Thumbnail
        </Button>
        <Button variant="outline" onClick={downloadThumbnail}>
          <Download className="h-4 w-4 mr-2" />
          Download JPG
        </Button>
      </div>

      <Card>
        <CardContent className="pt-4">
          <canvas
            ref={canvasRef}
            className="max-w-full mx-auto border shadow-lg rounded-lg"
          />
        </CardContent>
      </Card>
    </div>
  );
}
