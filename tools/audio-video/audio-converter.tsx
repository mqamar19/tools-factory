'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Music } from 'lucide-react';

export default function AudioConverter() {
  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <Card className="bg-gradient-to-br from-pink-50 to-fuchsia-50 dark:from-pink-950/30">
        <CardContent className="pt-6 text-center">
          <Music className="h-16 w-16 mx-auto mb-4 text-pink-500" />
          <h2 className="text-xl font-large font-bold mb-2">Audio Converter</h2>
          <p className="text-muted-foreground">
            Audio conversion in browser requires recording or importing audio files.
            This demo shows the UI concept.
          </p>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <p className="text-sm text-muted-foreground text-center">
          Supported formats (concept): MP3, WAV, OGG, AAC
        </p>

        <div className="grid grid-cols-4 gap-2">
          {['MP3', 'WAV', 'OGG', 'AAC'].map((format) => (
            <Button key={format} variant="outline" className="w-full">
              Convert to {format}
            </Button>
          ))}
        </div>

        <Card className="bg-muted/50">
          <CardContent className="pt-4 text-sm">
            <p><strong>Note:</strong> Browser-based audio conversion requires:</p>
            <ul className="list-disc list-inside mt-2 text-muted-foreground">
              <li>File upload via input element</li>
              <li>Web Audio API for processing</li>
              <li>Encoder libraries (like lamejs for MP3)</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
