'use client';

import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, Download, Crop } from 'lucide-react';
import { toast } from 'sonner';

export default function ImageCropper() {
  const [image, setImage] = useState<string | null>(null);
  const [cropArea, setCropArea] = useState({ x: 0, y: 0, width: 200, height: 200 });
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragType, setDragType] = useState<'move' | 'resize' | null>(null);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const offsetRef = useRef({ x: 0, y: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setImageSize({ width: img.width, height: img.height });
        setImage(event.target?.result as string);
        setCropArea({ x: 0, y: 0, width: Math.min(200, img.width), height: Math.min(200, img.height) });
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const cropImage = useCallback(() => {
    if (!image) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const container = containerRef.current;
    if (!container) return;

    const scaleX = imageSize.width / container.clientWidth;
    const scaleY = imageSize.height / container.clientHeight;

    canvas.width = cropArea.width * scaleX;
    canvas.height = cropArea.height * scaleY;

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(
        img,
        cropArea.x * scaleX,
        cropArea.y * scaleY,
        cropArea.width * scaleX,
        cropArea.height * scaleY,
        0,
        0,
        canvas.width,
        canvas.height
      );
      setCroppedImage(canvas.toDataURL('image/png'));
      toast.success('Image cropped successfully');
    };
    img.src = image;
  }, [image, cropArea, imageSize]);

  const downloadImage = () => {
    if (!croppedImage) return;
    const a = document.createElement('a');
    a.href = croppedImage;
    a.download = 'cropped-image.png';
    a.click();
  };

  const handleMouseDown = (e: React.MouseEvent, type: 'move' | 'resize') => {
    e.preventDefault();
    setIsDragging(true);
    setDragType(type);
    setDragStart({ x: e.clientX, y: e.clientY });
    offsetRef.current = { x: cropArea.x, y: cropArea.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !dragType) return;

    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;

    if (dragType === 'move') {
      const newX = Math.max(0, Math.min(imageSize.width - cropArea.width, offsetRef.current.x + dx));
      const newY = Math.max(0, Math.min(imageSize.height - cropArea.height, offsetRef.current.y + dy));
      setCropArea({ ...cropArea, x: newX, y: newY });
    } else if (dragType === 'resize') {
      const newWidth = Math.max(50, Math.min(imageSize.width - cropArea.x, cropArea.width + dx));
      const newHeight = Math.max(50, Math.min(imageSize.height - cropArea.y, cropArea.height + dy));
      setCropArea({ ...cropArea, width: newWidth, height: newHeight });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setDragType(null);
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
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>X Position</Label>
              <Input
                type="number"
                value={Math.round(cropArea.x)}
                onChange={(e) => setCropArea({ ...cropArea, x: Number(e.target.value) })}
                min={0}
              />
            </div>
            <div className="space-y-2">
              <Label>Y Position</Label>
              <Input
                type="number"
                value={Math.round(cropArea.y)}
                onChange={(e) => setCropArea({ ...cropArea, y: Number(e.target.value) })}
                min={0}
              />
            </div>
            <div className="space-y-2">
              <Label>Width</Label>
              <Input
                type="number"
                value={Math.round(cropArea.width)}
                onChange={(e) => setCropArea({ ...cropArea, width: Number(e.target.value) })}
                min={1}
              />
            </div>
            <div className="space-y-2">
              <Label>Height</Label>
              <Input
                type="number"
                value={Math.round(cropArea.height)}
                onChange={(e) => setCropArea({ ...cropArea, height: Number(e.target.value) })}
                min={1}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={cropImage} className="gap-2">
              <Crop className="h-4 w-4" />
              Crop Image
            </Button>
            <Button variant="outline" onClick={downloadImage} disabled={!croppedImage}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>

          <div
            ref={containerRef}
            className="relative inline-block bg-muted rounded-lg overflow-hidden"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <img src={image} alt="To crop" className="max-w-full" />
            <div
              className="absolute border-2 border-cyan-500 bg-cyan-500/20 cursor-move"
              style={{
                left: cropArea.x,
                top: cropArea.y,
                width: cropArea.width,
                height: cropArea.height,
              }}
              onMouseDown={(e) => handleMouseDown(e, 'move')}
            >
              {/* Resize handle */}
              <div
                className="absolute bottom-0 right-0 w-4 h-4 bg-cyan-500 cursor-se-resize"
                onMouseDown={(e) => {
                  e.stopPropagation();
                  handleMouseDown(e, 'resize');
                }}
              />
            </div>
          </div>

          {croppedImage && (
            <div className="space-y-2">
              <p className="text-sm font-medium">Cropped Result:</p>
              <img src={croppedImage} alt="Cropped" className="border rounded-lg max-w-md" />
            </div>
          )}
        </>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
