'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Code } from 'lucide-react';

export default function HtmlEditor() {
  const [html, setHtml] = useState('<div style="padding: 20px; background: linear-gradient(to right, #06b6d4, #3b82f6); color: white; border-radius: 8px;">\n  <h1>Hello World!</h1>\n  <p>Edit the HTML and CSS to see live changes.</p>\n</div>');
  const [css, setCss] = useState('h1 {\n  margin: 0 0 10px 0;\n}\n\np {\n  margin: 0;\n}');

  const previewSrc = `
<!DOCTYPE html>
<html>
<head>
  <style>${css}</style>
</head>
<body style="margin: 0; padding: 20px; background: #f1f5f9; min-height: 100vh;">
${html}
</body>
</html>
`;

  return (
    <div className="space-y-6">
      <Tabs defaultValue="split" className="w-full">
        <TabsList className="grid w-full max-w-xs grid-cols-3">
          <TabsTrigger value="html">HTML</TabsTrigger>
          <TabsTrigger value="css">CSS</TabsTrigger>
          <TabsTrigger value="split">Split</TabsTrigger>
        </TabsList>

        <TabsContent value="html" className="mt-4">
          <textarea
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            className="w-full min-h-[400px] p-4 border rounded-lg font-mono text-sm bg-muted resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </TabsContent>

        <TabsContent value="css" className="mt-4">
          <textarea
            value={css}
            onChange={(e) => setCss(e.target.value)}
            className="w-full min-h-[400px] p-4 border rounded-lg font-mono text-sm bg-muted resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </TabsContent>

        <TabsContent value="split" className="mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">HTML</label>
              <textarea
                value={html}
                onChange={(e) => setHtml(e.target.value)}
                className="w-full min-h-[300px] p-4 border rounded-lg font-mono text-sm bg-muted resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <label className="text-sm font-medium mb-2 mt-2 block">CSS</label>
              <textarea
                value={css}
                onChange={(e) => setCss(e.target.value)}
                className="w-full min-h-[150px] p-4 border rounded-lg font-mono text-sm bg-muted resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Preview</label>
              <iframe
                srcDoc={previewSrc}
                className="w-full min-h-[480px] border rounded-lg bg-white"
                sandbox="allow-scripts"
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
