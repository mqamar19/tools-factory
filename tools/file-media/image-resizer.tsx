'use client';

import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Download, Image as ImageIcon, Maximize2 } from 'lucide-react';
import { toast } from 'sonner';

export default function ImageResizer() {
  const [image, setImage] = useState<string | null>(null);
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [maintainRatio, setMaintainRatio] = useState(true);
  const [originalSize, setOriginalSize] = useState({ width: 0, height: 0 });
  const [resizedImage, setResizedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setOriginalSize({ width: img.width, height: img.height });
        setWidth(img.width);
        setHeight(img.height);
        setImage(event.target?.result as string);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  }, []);

  const resizeImage = useCallback(() => {
    if (!image) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = width;
    canvas.height = height;

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, width, height);
      setResizedImage(canvas.toDataURL('image/png'));
      toast.success('Image resized successfully');
    };
    img.src = image;
  }, [image, width, height]);

  const downloadImage = () => {
    if (!resizedImage) return;
    const a = document.createElement('a');
    a.href = resizedImage;
    a.download = 'resized-image.png';
    a.click();
  };

  const handleWidthChange = (newWidth: number) => {
    setWidth(newWidth);
    if (maintainRatio && originalSize.width > 0) {
      setHeight(Math.round((newWidth / originalSize.width) * originalSize.height));
    }
  };

  const handleHeightChange = (newHeight: number) => {
    setHeight(newHeight);
    if (maintainRatio && originalSize.height > 0) {
      setWidth(Math.round((newHeight / originalSize.height) * originalSize.width));
    }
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

      <div
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed rounded-xl p-12 text-center cursor-pointer hover:border-cyan-500 hover:bg-muted/50 transition-colors"
      >
        <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
        <p className="text-lg font-medium">Click to upload an image</p>
        <p className="text-sm text-muted-foreground">Supports JPG, PNG, WebP, GIF</p>
      </div>

      {image && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Width (px)</Label>
              <Input
                type="number"
                value={width}
                onChange={(e) => handleWidthChange(Number(e.target.value))}
                min={1}
                max={10000}
              />
            </div>
            <div className="space-y-2">
              <Label>Height (px)</Label>
              <Input
                type="number"
                value={height}
                onChange={(e) => handleHeightChange(Number(e.target.value))}
                min={1}
                max={10000}
              />
            </div>
            <div className="space-y-2 pt-8">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={maintainRatio}
                  onChange={(e) => setMaintainRatio(e.target.checked)}
                  className="rounded"
                />
                <span className="text-sm font-medium">Maintain aspect ratio</span>
              </label>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            Original size: {originalSize.width} x {originalSize.height}px
          </p>

          <div className="flex gap-2">
            <Button onClick={resizeImage} className="gap-2">
              <Maximize2 className="h-4 w-4" />
              Resize Image
            </Button>
            <Button variant="outline" onClick={downloadImage} disabled={!resizedImage}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="pt-4">
                <p className="text-sm font-medium mb-2">Original</p>
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                  <img src={image} alt="Original" className="max-w-full max-h-full mx-auto object-contain" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-4">
                <p className="text-sm font-medium mb-2">Resized</p>
                <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                  {resizedImage ? (
                    <img src={resizedImage} alt="Resized" className="max-w-full max-h-full mx-auto object-contain" />
                  ) : (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      Click resize to preview
                    </div>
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
