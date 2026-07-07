'use client';

import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Upload, Download, Merge, X, FileText } from 'lucide-react';
import { toast } from 'sonner';

interface TextFile {
  name: string;
  content: string;
}

export default function MergeText() {
  const [files, setFiles] = useState<TextFile[]>([]);
  const [separator, setSeparator] = useState('\n\n---\n\n');
  const [merged, setMerged] = useState('');

  const handleFileUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = Array.from(e.target.files || []);
    const textFiles: TextFile[] = [];

    for (const file of uploadedFiles) {
      if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
        const content = await file.text();
        textFiles.push({ name: file.name, content });
      } else {
        toast.error(`${file.name} is not a text file`);
      }
    }

    setFiles(prev => [...prev, ...textFiles]);
    toast.success(`Added ${textFiles.length} file(s)`);
  }, []);

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const mergeFiles = () => {
    if (files.length < 2) {
      toast.error('Please add at least 2 files to merge');
      return;
    }
    const mergedContent = files.map(f => f.content).join(separator);
    setMerged(mergedContent);
    toast.success('Files merged successfully');
  };

  const downloadMerged = () => {
    const blob = new Blob([merged], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'merged.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <label className="cursor-pointer">
        <input
          type="file"
          accept=".txt,text/plain"
          multiple
          onChange={handleFileUpload}
          className="hidden"
        />
        <div className="flex items-center justify-center gap-2 px-6 py-12 border-2 border-dashed rounded-lg hover:border-cyan-500 hover:bg-muted/50 transition-colors">
          <Upload className="h-8 w-8" />
          <span className="text-lg">Click to upload text files</span>
        </div>
      </label>

      {files.length > 0 && (
        <>
          <div className="space-y-2">
            <p className="text-sm font-medium">Files to merge:</p>
            {files.map((file, index) => (
              <Card key={index} className="group">
                <CardContent className="pt-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-cyan-500/10 flex items-center justify-center text-cyan-500">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{file.name}</p>
                    <p className="text-sm text-muted-foreground">{file.content.length} characters</p>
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

          <div className="space-y-2">
            <label className="text-sm font-medium">Separator</label>
            <select
              value={separator}
              onChange={(e) => setSeparator(e.target.value)}
              className="border rounded px-3 py-2 bg-background w-full"
            >
              <option value="\n\n---\n\n">--- (separator)</option>
              <option value="\n\n\n">Double newline</option>
              <option value="\n">Single newline</option>
              <option value="">None</option>
            </select>
          </div>

          <div className="flex gap-2">
            <Button onClick={mergeFiles} disabled={files.length < 2} className="gap-2">
              <Merge className="h-4 w-4" />
              Merge Files
            </Button>
            <Button variant="outline" onClick={downloadMerged} disabled={!merged}>
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        </>
      )}

      {merged && (
        <div className="space-y-2">
          <label className="text-sm font-medium">Merged Content</label>
          <Textarea value={merged} readOnly className="min-h-[300px] font-mono text-sm" />
        </div>
      )}
    </div>
  );
}
