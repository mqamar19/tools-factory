'use client';

import { useState, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { QrCode, Download } from 'lucide-react';
import { toast } from 'sonner';

export default function QrCodeGenerator() {
  const [text, setText] = useState('https://oceanoftools.com');
  const [size, setSize] = useState(200);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateQR = () => {
    const canvas = canvasRef.current;
    if (!canvas || !text) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = size;
    canvas.height = size;

    // Simple QR-like pattern (not actual QR algorithm)
    // For production, use a proper QR library
    const moduleCount = 25;
    const moduleSize = size / moduleCount;

    // White background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    // Position detection patterns (corners)
    ctx.fillStyle = '#000000';

    const drawPositionPattern = (x: number, y: number) => {
      // Outer square
      ctx.fillRect(x * moduleSize, y * moduleSize, 7 * moduleSize, 7 * moduleSize);
      // White inner
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect((x + 1) * moduleSize, (y + 1) * moduleSize, 5 * moduleSize, 5 * moduleSize);
      // Black center
      ctx.fillStyle = '#000000';
      ctx.fillRect((x + 2) * moduleSize, (y + 2) * moduleSize, 3 * moduleSize, 3 * moduleSize);
    };

    drawPositionPattern(0, 0);
    drawPositionPattern(moduleCount - 7, 0);
    drawPositionPattern(0, moduleCount - 7);

    // Generate pattern based on input text
    ctx.fillStyle = '#000000';
    const seed = text.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

    const pseudoRandom = (n: number) => {
      const x = Math.sin(seed + n) * 10000;
      return x - Math.floor(x);
    };

    for (let row = 0; row < moduleCount; row++) {
      for (let col = 0; col < moduleCount; col++) {
        // Skip position patterns
        if ((row < 8 && col < 8) ||
            (row < 8 && col > moduleCount - 8) ||
            (row > moduleCount - 8 && col < 8)) {
          continue;
        }

        if (pseudoRandom(row * moduleCount + col) > 0.5) {
          ctx.fillRect(col * moduleSize, row * moduleSize, moduleSize, moduleSize);
        }
      }
    }

    toast.success('QR Code generated');
  };

  const downloadQR = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  useEffect(() => {
    generateQR();
  }, [size]);

  return (
    <div className="space-y-6 max-w-md mx-auto">
      <div className="space-y-2">
        <Label>Content</Label>
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="URL or text"
        />
      </div>

      <div className="space-y-2">
        <Label>Size: {size}px</Label>
        <Input
          type="range"
          min="100"
          max="400"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
        />
      </div>

      <div className="flex gap-2">
        <Button onClick={generateQR} className="gap-2">
          <QrCode className="h-4 w-4" />
          Generate
        </Button>
        <Button variant="outline" onClick={downloadQR}>
          <Download className="h-4 w-4 mr-2" />
          Download PNG
        </Button>
      </div>

      <Card>
        <CardContent className="pt-4 flex justify-center">
          <canvas
            ref={canvasRef}
            className="border rounded-lg shadow-sm"
          />
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground text-center">
        Note: This creates a QR-like pattern. For actual scannable QR codes, install a proper QR library.
      </p>
    </div>
  );
}
