'use client';

import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Download, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export default function JpgPng() {
  const [image, setImage] = useState<string | null>(null);
  const [convertedImage, setConvertedImage] = useState<string | null>(null);
  const [format, setFormat] = useState<'png' | 'jpeg'>('png');
  const [originalFormat, setOriginalFormat] = useState('');
  const fileName = useRef('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    fileName.current = file.name;
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    setOriginalFormat(ext);

    const reader = new FileReader();
    reader.onload = (event) => {
      setImage(event.target?.result as string);
      setConvertedImage(null);
    };
    reader.readAsDataURL(file);
  }, []);

  const convertImage = useCallback(() => {
    if (!image) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      // Fill white background for JPEG (no transparency)
      if (format === 'jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.drawImage(img, 0, 0);
      const mimeType = `image/${format}`;
      setConvertedImage(canvas.toDataURL(mimeType, 0.95));
      toast.success(`Converted to ${format.toUpperCase()}`);
    };
    img.src = image;
  }, [image, format]);

  const downloadImage = () => {
    if (!convertedImage) return;
    const a = document.createElement('a');
    a.href = convertedImage;
    a.download = fileName.current.replace(/\.[^.]+$/, `.${format === 'jpeg' ? 'jpg' : 'png'}`);
    a.click();
  };

  const infer = format === 'jpeg' ? 'png' : 'jpeg';

  return (
    <div className="space-y-6">
      <input
        type="file"
        accept="image/jpeg,image/png"
        onChange={handleImageUpload}
        className="hidden"
        id="image-upload"
      />

      <div className="flex flex-wrap gap-4 items-center">
        <label htmlFor="image-upload" className="cursor-pointer">
          <div className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-dashed rounded-lg hover:border-cyan-500 hover:bg-muted/50 transition-colors">
            <Upload className="h-5 w-5" />
            <span>Upload {infer.toUpperCase()} Image</span>
          </div>
        </label>

        {image && (
          <div className="flex gap-2 items-center">
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as any)}
              className="border rounded px-3 py-2 bg-background"
            >
              <option value="png">Convert to PNG</option>
              <option value="jpeg">Convert to JPG</option>
            </select>

            <Button onClick={convertImage} className="gap-2">
              <ArrowRight className="h-4 w-4" />
              Convert
            </Button>
          </div>
        )}
      </div>

      {image && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="pt-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-medium">Original ({originalFormat.toUpperCase()})</p>
              </div>
              <div className="aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
                <img src={image} alt="Original" className="max-w-full max-h-full object-contain" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-medium">Converted ({format.toUpperCase()})</p>
                {convertedImage && (
                  <Button variant="outline" size="sm" onClick={downloadImage}>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                )}
              </div>
              <div className="aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
                {convertedImage ? (
                  <img src={convertedImage} alt="Converted" className="max-w-full max-h-full object-contain" />
                ) : (
                  <span className="text-muted-foreground">Click convert</span>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
