'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Youtube, Download } from 'lucide-react';
import { toast } from 'sonner';

export default function YtThumbnail() {
  const [url, setUrl] = useState('');
  const [videoId, setVideoId] = useState<string | null>(null);
  const [thumbnails, setThumbnails] = useState<{
    maxres: string;
    hq: string;
    mq: string;
    sd: string;
  } | null>(null);

  const extractVideoId = (url: string): string | null => {
    // Handle various YouTube URL formats
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /youtube\.com\/v\/([^&\n?#]+)/,
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return match[1];
      }
    }
    return null;
  };

  const fetchThumbnails = () => {
    if (!url.trim()) {
      toast.error('Please enter a YouTube URL');
      return;
    }

    const id = extractVideoId(url);
    if (!id) {
      toast.error('Invalid YouTube URL');
      return;
    }

    setVideoId(id);
    setThumbnails({
      maxres: `https://img.youtube.com/vi/${id}/maxresdefault.jpg`,
      hq: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
      mq: `https://img.youtube.com/vi/${id}/mqdefault.jpg`,
      sd: `https://img.youtube.com/vi/${id}/sddefault.jpg`,
    });
    toast.success('Thumbnails loaded');
  };

  const downloadImage = async (url: string, quality: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = `youtube-thumbnail-${videoId}-${quality}.jpg`;
      a.click();
      URL.revokeObjectURL(blobUrl);
      toast.success('Download started');
    } catch {
      toast.error('Failed to download');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex gap-2">
        <Input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste YouTube URL (e.g., https://www.youtube.com/watch?v=...)"
          className="flex-1"
        />
        <Button onClick={fetchThumbnails} className="gap-2">
          <Youtube className="h-4 w-4" />
          Get Thumbnails
        </Button>
      </div>

      {thumbnails && (
        <div className="space-y-4">
          {[
            { name: 'Maximum Resolution', url: thumbnails.maxres, size: '1280x720' },
            { name: 'High Quality', url: thumbnails.hq, size: '480x360' },
            { name: 'Medium Quality', url: thumbnails.mq, size: '320x180' },
            { name: 'Standard', url: thumbnails.sd, size: '640x480' },
          ].map((thumb) => (
            <Card key={thumb.name}>
              <CardContent className="pt-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium">{thumb.name}</p>
                    <p className="text-sm text-muted-foreground">{thumb.size}</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => downloadImage(thumb.url, thumb.name.toLowerCase().replace(' ', '-'))}>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
                <div className="bg-muted rounded-lg overflow-hidden">
                  <img
                    src={thumb.url}
                    alt={thumb.name}
                    className="w-full max-h-64 object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/api/placeholder.svg';
                      (e.target as HTMLImageElement).alt = 'Not available';
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
