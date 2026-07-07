'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Download, FileDown, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { PDFDocument } from 'pdf-lib';

export default function PdfCompressor() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedPdf, setCompressedPdf] = useState<Uint8Array | null>(null);
  const [compressedSize, setCompressedSize] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPdfFile(file);
    setOriginalSize(file.size);
    setCompressedPdf(null);
    setCompressedSize(0);
    toast.success('PDF loaded');
  }, []);

  const compressPdf = async () => {
    if (!pdfFile) return;

    setLoading(true);
    try {
      const arrayBuffer = await pdfFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);

      // Save with minimal options (removes some metadata)
      const compressedBytes = await pdfDoc.save({
        useObjectStreams: true,
        addDefaultPage: false,
      });

      setCompressedPdf(compressedBytes);
      setCompressedSize(compressedBytes.length);
      toast.success('PDF optimized');
    } catch (error) {
      toast.error('Failed to compress PDF');
    }
    setLoading(false);
  };

  const downloadCompressed = () => {
    if (!compressedPdf) return;
    const blob = new Blob([compressedPdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'compressed.pdf';
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const reduction = originalSize > 0 && compressedSize > 0
    ? Math.round((1 - compressedSize / originalSize) * 100)
    : 0;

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
                <div className="flex-1">
                  <p className="font-medium">{pdfFile.name}</p>
                  <p className="text-sm text-muted-foreground">Original: {formatSize(originalSize)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-2">
            <Button onClick={compressPdf} disabled={loading} className="gap-2">
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <FileDown className="h-4 w-4" />
              )}
              {loading ? 'Compressing...' : 'Compress PDF'}
            </Button>
            <Button variant="outline" onClick={downloadCompressed} disabled={!compressedPdf}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>

          {compressedPdf && (
            <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900">
              <CardContent className="pt-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded bg-green-500/20 flex items-center justify-center">
                    <span className="text-green-600 dark:text-green-400 font-bold">{reduction}%</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-green-700 dark:text-green-300">Optimized!</p>
                    <p className="text-sm text-muted-foreground">
                      Compressed: {formatSize(compressedSize)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <p className="text-sm text-muted-foreground text-center">
            Note: Actual compression depends on the PDF structure. Already optimized PDFs may not reduce much.
          </p>
        </>
      )}
    </div>
  );
}
