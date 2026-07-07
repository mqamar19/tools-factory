'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Tag, Copy } from 'lucide-react';
import { toast } from 'sonner';

export default function MetaTag() {
  const [data, setData] = useState({
    title: 'Ocean of Tools - Free Online Tools',
    description: 'A premium collection of 100+ free, fast, and secure online tools.',
    keywords: 'tools, online tools, free tools',
    author: 'Ocean of Tools',
    image: 'https://example.com/og-image.png',
    url: 'https://oceanoftools.com',
    twitterHandle: '@oceanoftools',
  });

  const [output, setOutput] = useState('');

  const generate = () => {
    const tags = [];
    tags.push(`<!-- Primary Meta Tags -->`);
    tags.push(`<title>${data.title}</title>`);
    tags.push(`<meta name="title" content="${data.title}">`);
    tags.push(`<meta name="description" content="${data.description}">`);
    tags.push(`<meta name="keywords" content="${data.keywords}">`);
    tags.push(`<meta name="author" content="${data.author}">`);
    tags.push(``);
    tags.push(`<!-- Open Graph / Facebook -->`);
    tags.push(`<meta property="og:type" content="website">`);
    tags.push(`<meta property="og:url" content="${data.url}">`);
    tags.push(`<meta property="og:title" content="${data.title}">`);
    tags.push(`<meta property="og:description" content="${data.description}">`);
    tags.push(`<meta property="og:image" content="${data.image}">`);
    tags.push(``);
    tags.push(`<!-- Twitter -->`);
    tags.push(`<meta property="twitter:card" content="summary_large_image">`);
    tags.push(`<meta property="twitter:url" content="${data.url}">`);
    tags.push(`<meta property="twitter:title" content="${data.title}">`);
    tags.push(`<meta property="twitter:description" content="${data.description}">`);
    tags.push(`<meta property="twitter:image" content="${data.image}">`);
    tags.push(`<meta name="twitter:site" content="${data.twitterHandle}">`);

    setOutput(tags.join('\n'));
    toast.success('Meta tags generated');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Title</Label>
          <Input
            value={data.title}
            onChange={(e) => setData({ ...data, title: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Description</Label>
          <Input
            value={data.description}
            onChange={(e) => setData({ ...data, description: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Keywords</Label>
          <Input
            value={data.keywords}
            onChange={(e) => setData({ ...data, keywords: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Author</Label>
          <Input
            value={data.author}
            onChange={(e) => setData({ ...data, author: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Site URL</Label>
          <Input
            value={data.url}
            onChange={(e) => setData({ ...data, url: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>OG Image URL</Label>
          <Input
            value={data.image}
            onChange={(e) => setData({ ...data, image: e.target.value })}
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label>Twitter Handle</Label>
          <Input
            value={data.twitterHandle}
            onChange={(e) => setData({ ...data, twitterHandle: e.target.value })}
          />
        </div>
      </div>

      <div className="flex gap-2">
        <Button onClick={generate} className="gap-2">
          <Tag className="h-4 w-4" />
          Generate Meta Tags
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            navigator.clipboard.writeText(output);
            toast.success('Copied');
          }}
          disabled={!output}
        >
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </Button>
      </div>

      <Textarea
        value={output}
        readOnly
        placeholder="Generated meta tags will appear here..."
        className="min-h-[300px] font-mono text-sm"
      />
    </div>
  );
}
