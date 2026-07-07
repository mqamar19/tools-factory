'use client';

import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Download, FileDown } from 'lucide-react';
import { toast } from 'sonner';

export default function ImageCompressor() {
  const [image, setImage] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedImage, setCompressedImage] = useState<string | null>(null);
  const [compressedSize, setCompressedSize] = useState(0);
  const [quality, setQuality] = useState(80);
  const [format, setFormat] = useState<'jpeg' | 'png' | 'webp'>('jpeg');
  const [fileName, setFileName] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setOriginalSize(file.size);

    const reader = new FileReader();
    reader.onload = (event) => {
      setImage(event.target?.result as string);
      setCompressedImage(null);
      setCompressedSize(0);
    };
    reader.readAsDataURL(file);
  }, []);

  const compressImage = useCallback(() => {
    if (!image) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const mimeType = `image/${format}`;
      const dataUrl = canvas.toDataURL(mimeType, quality / 100);

      // Calculate compressed size from base64
      const base64Length = dataUrl.split(',')[1].length;
      const sizeInBytes = (base64Length * 3) / 4;

      setCompressedImage(dataUrl);
      setCompressedSize(sizeInBytes);

      const reduction = Math.round((1 - sizeInBytes / originalSize) * 100);
      toast.success(`Compressed! ${reduction}% smaller`);
    };
    img.src = image;
  }, [image, quality, format, originalSize]);

  const downloadImage = () => {
    if (!compressedImage) return;
    const a = document.createElement('a');
    a.href = compressedImage;
    const extension = format === 'jpeg' ? 'jpg' : format;
    a.download = `compressed.${extension}`;
    a.click();
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="space-y-6">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />

      <Button onClick={() => fileInputRef.current?.click()}>
        <Upload className="h-4 w-4 mr-2" />
        Upload Image
      </Button>

      {image && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Quality: {quality}%</Label>
              <Input
                type="range"
                min={10}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
              />
            </div>

            <div className="space-y-2">
              <Label>Output Format</Label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as any)}
                className="w-full border rounded px-3 py-2 bg-background"
              >
                <option value="jpeg">JPEG</option>
                <option value="png">PNG</option>
                <option value="webp">WebP</option>
              </select>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={compressImage}>
              <FileDown className="h-4 w-4 mr-2" />
              Compress Image
            </Button>
            <Button variant="outline" onClick={downloadImage} disabled={!compressedImage}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium">Original</p>
                  <span className="text-sm text-muted-foreground">{formatSize(originalSize)}</span>
                </div>
                <div className="aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
                  <img src={image} alt="Original" className="max-w-full max-h-full object-contain" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium">Compressed</p>
                  {compressedImage && (
                    <span className="text-sm text-muted-foreground">
                      {formatSize(compressedSize)}
                      <span className="ml-2 text-green-500">
                        -{Math.round((1 - compressedSize / originalSize) * 100)}%
                      </span>
                    </span>
                  )}
                </div>
                <div className="aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
                  {compressedImage ? (
                    <img src={compressedImage} alt="Compressed" className="max-w-full max-h-full object-contain" />
                  ) : (
                    <span className="text-muted-foreground">Click compress to preview</span>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
