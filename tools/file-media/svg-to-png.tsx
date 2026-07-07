'use client';

import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, Download, FileCode } from 'lucide-react';
import { toast } from 'sonner';

export default function SvgToPng() {
  const [svgInput, setSvgInput] = useState('');
  const [svgFile, setSvgFile] = useState<string | null>(null);
  const [width, setWidth] = useState(800);
  const [height, setHeight] = useState(600);
  const [pngDataUrl, setPngDataUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setSvgFile(event.target?.result as string);
      setSvgInput(''); // Clear manual input
      toast.success('SVG file loaded');
    };
    reader.readAsText(file);
  }, []);

  const convertToPng = useCallback(() => {
    const svgContent = svgFile || svgInput;
    if (!svgContent) {
      toast.error('Please provide SVG content');
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    const svgBlob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, 0, 0, width, height);
      setPngDataUrl(canvas.toDataURL('image/png'));
      URL.revokeObjectURL(url);
      toast.success('SVG converted to PNG');
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      toast.error('Failed to convert SVG');
    };

    img.src = url;
  }, [svgFile, svgInput, width, height]);

  const handleDownload = () => {
    if (!pngDataUrl) return;
    const link = document.createElement('a');
    link.href = pngDataUrl;
    link.download = 'converted-image.png';
    link.click();
  };

  const activeSvg = svgFile || svgInput;

  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <label className="cursor-pointer">
          <input
            type="file"
            accept=".svg"
            onChange={handleFileUpload}
            className="hidden"
          />
          <div className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-dashed rounded-lg hover:border-cyan-500 hover:bg-muted/50 transition-colors">
            <Upload className="h-5 w-5" />
            <span>Upload SVG</span>
          </div>
        </label>

        <div className="flex-1 flex items-center text-muted-foreground">or paste SVG code below</div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label>Width (px)</Label>
          <Input
            type="number"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            min={1}
          />
        </div>
        <div className="space-y-2">
          <Label>Height (px)</Label>
          <Input
            type="number"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            min={1}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">SVG Code</label>
        <Textarea
          value={svgInput}
          onChange={(e) => {
            setSvgInput(e.target.value);
            setSvgFile(null); // Clear file when editing manually
          }}
          placeholder='<svg width="100" height="100">...</svg>'
          className="min-h-[200px] font-mono text-sm"
        />
      </div>

      <div className="flex gap-2">
        <Button onClick={convertToPng} disabled={!activeSvg} className="gap-2">
          <FileCode className="h-4 w-4" />
          Convert to PNG
        </Button>
        <Button variant="outline" onClick={handleDownload} disabled={!pngDataUrl}>
          <Download className="h-4 w-4 mr-2" />
          Download PNG
        </Button>
      </div>

      {pngDataUrl && (
        <div className="space-y-2">
          <label className="text-sm font-medium">Preview</label>
          <div className="p-4 bg-muted rounded-lg inline-block">
            <img src={pngDataUrl} alt="Converted PNG" className="max-h-64" />
          </div>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
