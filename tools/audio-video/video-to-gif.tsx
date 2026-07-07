'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Image } from 'lucide-react';

export default function VideoToGif() {
  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <Card className="bg-gradient-to-br from-fuchsia-50 to-pink-50 dark:from-fuchsia-950/30">
        <CardContent className="pt-6 text-center">
          <Image className="h-16 w-16 mx-auto mb-4 text-fuchsia-500" />
          <h2 className="text-xl font-large font-bold mb-2">Video to GIF</h2>
          <p className="text-muted-foreground">
            Convert short video clips to animated GIFs.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <div className="aspect-video bg-slate-900 rounded-lg flex items-center justify-center">
          <span className="text-slate-400">Video input</span>
        </div>
        <div className="aspect-video bg-gradient-to-br from-fuchsia-100 to-pink-100 dark:from-fuchsia-900/30 dark:to-pink-900/30 rounded-lg flex items-center justify-center">
          <span className="text-fuchsia-500">GIF output</span>
        </div>
      </div>

      <Card className="bg-muted/50">
        <CardContent className="pt-4 text-sm">
          <p><strong>Settings:</strong></p>
          <ul className="list-disc list-inside mt-2 text-muted-foreground">
            <li>Frame rate: 10-30 FPS</li>
            <li>Width: 480px (scaled)</li>
            <li>Quality: High/Medium/Low</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
