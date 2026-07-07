'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Upload, Copy, ImageIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function ImageToBase64() {
  const [base64, setBase64] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setBase64(result);
      setImagePreview(result);
      toast.success('Image converted to Base64');
    };
    reader.readAsDataURL(file);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(base64);
    toast.success('Base64 copied to clipboard');
  };

  const copyDataUrl = () => {
    // Copy just the data URL part
    navigator.clipboard.writeText(base64);
    toast.success('Data URL copied');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <label className="cursor-pointer">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
          <div className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-dashed rounded-lg hover:border-cyan-500 hover:bg-muted/50 transition-colors">
            <Upload className="h-5 w-5" />
            <span>Upload Image</span>
          </div>
        </label>

        {fileName && (
          <span className="text-sm text-muted-foreground">{fileName}</span>
        )}
      </div>

      {imagePreview && (
        <div className="space-y-4">
          <div className="p-4 bg-muted rounded-lg inline-block">
            <img src={imagePreview} alt="Preview" className="max-h-64 max-w-full" />
          </div>

          <div className="flex gap-2">
            <Button onClick={copyDataUrl}>
              <Copy className="h-4 w-4 mr-2" />
              Copy Base64
            </Button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Base64 Data URL</label>
            <Textarea
              value={base64}
              readOnly
              className="min-h-[200px] font-mono text-xs"
            />
          </div>

          <div className="p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground">
              Size: {Math.round(base64.length / 1024)} KB encoded
            </p>
            <p className="text-sm text-muted-foreground">
              Format: {base64.split(';')[0].split(':')[1]}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
