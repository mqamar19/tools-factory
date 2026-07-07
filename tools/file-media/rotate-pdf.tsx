'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Download, RotateCw, ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';
import { PDFDocument, degrees } from 'pdf-lib';

export default function RotatePdf() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [rotation, setRotation] = useState<string>('90');
  const [rotatedPdf, setRotatedPdf] = useState<Uint8Array | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPdfFile(file);
    setRotatedPdf(null);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      setPageCount(pdfDoc.getPageCount());
      toast.success('PDF loaded');
    } catch {
      toast.error('Failed to load PDF');
    }
  }, []);

  const rotatePdf = async () => {
    if (!pdfFile) return;

    setLoading(true);
    try {
      const arrayBuffer = await pdfFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const rotationAngle = parseFloat(rotation);

      const pages = pdfDoc.getPages();
      pages.forEach(page => {
        const currentRotation = page.getRotation().angle;
        page.setRotation(degrees(currentRotation + rotationAngle));
      });

      setRotatedPdf(await pdfDoc.save());
      toast.success('PDF rotated successfully');
    } catch (error) {
      toast.error('Failed to rotate PDF');
    }
    setLoading(false);
  };

  const downloadRotated = () => {
    if (!rotatedPdf) return;
    const blob = new Blob([rotatedPdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rotated.pdf';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <label className="cursor-pointer">
        <input
          type="file"
          accept="application/pdf"
          onChange={handleFileUpload}
          className="hidden"
        />
        <div className="flex items-center justify-center gap-2 px-6 py-12 border-2 border-dashed rounded-lg hover:border-cyan-500 hover:bg-muted/50 transition-colors">
          <Upload className="h-8 w-8" />
          <span className="text-lg">Click to upload a PDF</span>
        </div>
      </label>

      {pdfFile && (
        <>
          <Card>
            <CardContent className="pt-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded bg-red-500/10 flex items-center justify-center">
                  <span className="text-red-500 font-bold text-xl">PDF</span>
                </div>
                <div>
                  <p className="font-medium">{pdfFile.name}</p>
                  <p className="text-sm text-muted-foreground">{pageCount} pages</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Rotate all pages:</span>
            <Select value={rotation} onValueChange={setRotation}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="90">Clockwise 90</SelectItem>
                <SelectItem value="-90">Counter-clockwise 90</SelectItem>
                <SelectItem value="180">180 (upside down)</SelectItem>
                <SelectItem value="270">Clockwise 270</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2">
            <Button onClick={rotatePdf} disabled={loading} className="gap-2">
              {loading ? (
                <ChevronLeft className="h-4 w-4 animate-spin" />
              ) : (
                <RotateCw className="h-4 w-4" />
              )}
              {loading ? 'Rotating...' : 'Rotate PDF'}
            </Button>
            <Button variant="outline" onClick={downloadRotated} disabled={!rotatedPdf}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
