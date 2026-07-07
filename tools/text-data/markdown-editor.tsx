'use client';

import { useState, useMemo } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Copy, Download, FileOutput } from 'lucide-react';
import { toast } from 'sonner';

// Simple markdown parser
function parseMarkdown(md: string): string {
  let html = md;

  // Headers
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

  // Bold and italic
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/__(.+?)__/g, '<strong>$1</strong>');
  html = html.replace(/_(.+?)_/g, '<em>$1</em>');

  // Code
  html = html.replace(/`(.+?)`/g, '<code class="bg-muted px-1 rounded">$1</code>');

  // Links
  html = html.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-cyan-500 hover:underline">$1</a>');

  // Lists
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/^(\s*)- (.+)$/gm, '<li class="ml-4">$2</li>');

  // Blockquotes
  html = html.replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-muted-foreground/30 pl-4 italic">$1</blockquote>');

  // Line breaks
  html = html.replace(/\n\n/g, '</p><p class="mb-4">');
  html = html.replace(/\n/g, '<br>');

  return `<div class="prose dark:prose-invert max-w-none"><p>${html}</p></div>`;
}

export default function MarkdownEditor() {
  const [markdown, setMarkdown] = useState(`# Welcome to Markdown Editor

This is a **bold** text and this is *italic* text.

## Features

- Live preview
- Export to HTML
- Copy to clipboard

> This is a blockquote

[Visit Ocean of Tools](https://oceanoftools.com)
`);

  const html = useMemo(() => parseMarkdown(markdown), [markdown]);

  const downloadHtml = () => {
    const fullHtml = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Markdown Export</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 800px; margin: 0 auto; padding: 2rem; }
    h1, h2, h3 { margin-top: 1.5em; }
    code { background: #f1f5f9; padding: 0.2em 0.4em; border-radius: 4px; }
    blockquote { border-left: 4px solid #94a3b8; padding-left: 1rem; font-style: italic; }
    a { color: #06b6d4; }
  </style>
</head>
<body>${html}</body>
</html>`;
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'markdown.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button onClick={downloadHtml} variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Download HTML
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            navigator.clipboard.writeText(markdown);
            toast.success('Markdown copied');
          }}
        >
          <Copy className="h-4 w-4 mr-2" />
          Copy Markdown
        </Button>
      </div>

      <Tabs defaultValue="split" className="w-full">
        <TabsList className="grid w-full max-w-xs grid-cols-3">
          <TabsTrigger value="edit">Edit</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="split">Split</TabsTrigger>
        </TabsList>

        <TabsContent value="edit" className="mt-4">
          <Textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="min-h-[500px] font-mono text-sm"
          />
        </TabsContent>

        <TabsContent value="preview" className="mt-4">
          <div
            className="min-h-[500px] p-4 border rounded-lg bg-white dark:bg-slate-900 overflow-auto"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </TabsContent>

        <TabsContent value="split" className="mt-4">
          <div className="grid grid-cols-2 gap-4">
            <Textarea
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              className="min-h-[500px] font-mono text-sm"
            />
            <div
              className="min-h-[500px] p-4 border rounded-lg bg-white dark:bg-slate-900 overflow-auto"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
