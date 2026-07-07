'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Download, Scissors } from 'lucide-react';
import { toast } from 'sonner';
import { PDFDocument } from 'pdf-lib';

export default function SplitPdf() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [pageRange, setPageRange] = useState('');
  const [extractedPdf, setExtractedPdf] = useState<Uint8Array | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPdfFile(file);
    setExtractedPdf(null);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      setPageCount(pdfDoc.getPageCount());
      toast.success('PDF loaded');
    } catch {
      toast.error('Failed to load PDF');
    }
  }, []);

  const splitPdf = async () => {
    if (!pdfFile) return;

    setLoading(true);
    try {
      const arrayBuffer = await pdfFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const newDoc = await PDFDocument.create();

      // Parse page range (e.g., "1-3,5,7-9")
      const pages: number[] = [];
      const parts = pageRange.split(',');

      for (const part of parts) {
        const trimmed = part.trim();
        if (trimmed.includes('-')) {
          const [start, end] = trimmed.split('-').map(n => parseInt(n.trim()) - 1);
          for (let i = start; i <= end && i < pageCount; i++) {
            if (i >= 0) pages.push(i);
          }
        } else {
          const pageNum = parseInt(trimmed) - 1;
          if (pageNum >= 0 && pageNum < pageCount) {
            pages.push(pageNum);
          }
        }
      }

      if (pages.length === 0) {
        throw new Error('No valid pages specified');
      }

      const copiedPages = await newDoc.copyPages(pdfDoc, pages);
      copiedPages.forEach(page => newDoc.addPage(page));

      setExtractedPdf(await newDoc.save());
      toast.success(`Extracted ${pages.length} page(s)`);
    } catch (error) {
      toast.error('Failed to split PDF: ' + (error as Error).message);
    }
    setLoading(false);
  };

  const downloadExtracted = () => {
    if (!extractedPdf) return;
    const blob = new Blob([extractedPdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'extracted-pages.pdf';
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

          <div className="space-y-2">
            <Label>Pages to Extract</Label>
            <Input
              value={pageRange}
              onChange={(e) => setPageRange(e.target.value)}
              placeholder="e.g., 1-3,5,7-9"
            />
            <p className="text-sm text-muted-foreground">
              Enter page numbers or ranges separated by commas. Example: 1-3,5,7-9 extracts pages 1,2,3,5,7,8,9
            </p>
          </div>

          <div className="flex gap-2">
            <Button onClick={splitPdf} disabled={loading || !pageRange} className="gap-2">
              <Scissors className="h-4 w-4" />
              {loading ? 'Processing...' : 'Extract Pages'}
            </Button>
            <Button variant="outline" onClick={downloadExtracted} disabled={!extractedPdf}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
