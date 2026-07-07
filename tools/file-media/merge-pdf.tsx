'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Download, Files, X } from 'lucide-react';
import { toast } from 'sonner';
import { PDFDocument } from 'pdf-lib';

interface PDFFile {
  name: string;
  file: File;
  pages: number;
}

export default function MergePdf() {
  const [pdfFiles, setPdfFiles] = useState<PDFFile[]>([]);
  const [mergedPdf, setMergedPdf] = useState<Uint8Array | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const pdfFilesWithData: PDFFile[] = [];

    for (const file of files) {
      if (file.type === 'application/pdf') {
        try {
          const arrayBuffer = await file.arrayBuffer();
          const pdfDoc = await PDFDocument.load(arrayBuffer);
          pdfFilesWithData.push({
            name: file.name,
            file,
            pages: pdfDoc.getPageCount(),
          });
        } catch {
          toast.error(`Failed to read ${file.name}`);
        }
      }
    }

    setPdfFiles(prev => [...prev, ...pdfFilesWithData]);
    toast.success(`Added ${pdfFilesWithData.length} PDF(s)`);
  }, []);

  const removeFile = (index: number) => {
    setPdfFiles(prev => prev.filter((_, i) => i !== index));
  };

  const mergePdfs = async () => {
    if (pdfFiles.length < 2) {
      toast.error('Please add at least 2 PDFs to merge');
      return;
    }

    setLoading(true);
    try {
      const mergedDoc = await PDFDocument.create();

      for (const pdfFile of pdfFiles) {
        const arrayBuffer = await pdfFile.file.arrayBuffer();
        const pdfDoc = await PDFDocument.load(arrayBuffer);
        const pages = await mergedDoc.copyPages(pdfDoc, pdfDoc.getPageIndices());
        pages.forEach(page => mergedDoc.addPage(page));
      }

      setMergedPdf(await mergedDoc.save());
      toast.success('PDFs merged successfully');
    } catch (error) {
      toast.error('Failed to merge PDFs');
    }
    setLoading(false);
  };

  const downloadMerged = () => {
    if (!mergedPdf) return;
    const blob = new Blob([mergedPdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'merged.pdf';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <label className="cursor-pointer">
        <input
          type="file"
          accept="application/pdf"
          multiple
          onChange={handleFileUpload}
          className="hidden"
        />
        <div className="flex items-center justify-center gap-2 px-6 py-12 border-2 border-dashed rounded-lg hover:border-cyan-500 hover:bg-muted/50 transition-colors">
          <Upload className="h-8 w-8" />
          <span className="text-lg">Click to upload PDFs (select multiple)</span>
        </div>
      </label>

      {pdfFiles.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium">Files to merge (drag to reorder):</p>
          {pdfFiles.map((pdf, index) => (
            <Card key={index} className="group">
              <CardContent className="pt-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-red-500/10 flex items-center justify-center text-red-500 font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{pdf.name}</p>
                  <p className="text-sm text-muted-foreground">{pdf.pages} pages</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(index)}
                  className="text-destructive hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <Button onClick={mergePdfs} disabled={pdfFiles.length < 2 || loading} className="gap-2">
          <Files className="h-4 w-4" />
          {loading ? 'Merging...' : 'Merge PDFs'}
        </Button>
        <Button variant="outline" onClick={downloadMerged} disabled={!mergedPdf}>
          <Download className="h-4 w-4 mr-2" />
          Download Merged PDF
        </Button>
      </div>
    </div>
  );
}
