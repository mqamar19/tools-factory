'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Video } from 'lucide-react';

export default function VideoConverter() {
  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <Card className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30">
        <CardContent className="pt-6 text-center">
          <Video className="h-16 w-16 mx-auto mb-4 text-orange-500" />
          <h2 className="text-xl font-large font-bold mb-2">Video Converter</h2>
          <p className="text-muted-foreground">
            Video conversion requires server-side processing or heavy client libraries (FFmpeg WASM).
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-5 gap-2">
        {['MP4', 'WebM', 'AVI', 'MOV', 'GIF'].map((format) => (
          <div key={format} className="p-3 bg-muted rounded text-center text-sm font-medium">
            {format}
          </div>
        ))}
      </div>

      <Card className="bg-muted/50">
        <CardContent className="pt-4 text-sm">
          <p><strong>For production video tools:</strong></p>
          <ul className="list-disc list-inside mt-2 text-muted-foreground">
            <li>Use FFmpeg compiled to WebAssembly</li>
            <li>Or integrate with cloud transcoding APIs</li>
            <li>Handle large file sizes carefully</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
