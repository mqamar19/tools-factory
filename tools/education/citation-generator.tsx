'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Quote, Copy } from 'lucide-react';
import { toast } from 'sonner';

export default function CitationGenerator() {
  const [style, setStyle] = useState('APA');
  const [data, setData] = useState({
    author: 'Smith, John',
    title: 'The Great Article',
    source: 'Journal of Science',
    year: '2023',
    volume: '15',
    issue: '3',
    pages: '45-67',
    url: 'https://example.com/article',
  });
  const [citation, setCitation] = useState('');

  const generate = () => {
    let cite = '';

    switch (style) {
      case 'APA':
        cite = `${data.author} (${data.year}). ${data.title}. ${data.source}, ${data.volume}(${data.issue}), ${data.pages}. ${data.url}`;
        break;
      case 'MLA':
        cite = `${data.author}. "${data.title}." ${data.source}, vol. ${data.volume}, no. ${data.issue}, ${data.year}, pp. ${data.pages}, ${data.url}.`;
        break;
      case 'Chicago':
        cite = `${data.author}. "${data.title}." ${data.source} ${data.volume}, no. ${data.issue} (${data.year}): ${data.pages}. ${data.url}.`;
        break;
    }

    setCitation(cite);
    toast.success('Citation generated');
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="flex gap-2">
        <Button variant={style === 'APA' ? 'default' : 'outline'} onClick={() => setStyle('APA')}>APA</Button>
        <Button variant={style === 'MLA' ? 'default' : 'outline'} onClick={() => setStyle('MLA')}>MLA</Button>
        <Button variant={style === 'Chicago' ? 'default' : 'outline'} onClick={() => setStyle('Chicago')}>Chicago</Button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Author</Label>
          <Input value={data.author} onChange={(e) => setData({ ...data, author: e.target.value })} placeholder="Last, First" />
        </div>
        <div className="space-y-2">
          <Label>Year</Label>
          <Input value={data.year} onChange={(e) => setData({ ...data, year: e.target.value })} />
        </div>
        <div className="col-span-2 space-y-2">
          <Label>Title</Label>
          <Input value={data.title} onChange={(e) => setData({ ...data, title: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Source/Journal</Label>
          <Input value={data.source} onChange={(e) => setData({ ...data, source: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Volume</Label>
          <Input value={data.volume} onChange={(e) => setData({ ...data, volume: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Issue</Label>
          <Input value={data.issue} onChange={(e) => setData({ ...data, issue: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Pages</Label>
          <Input value={data.pages} onChange={(e) => setData({ ...data, pages: e.target.value })} />
        </div>
        <div className="col-span-2 space-y-2">
          <Label>URL</Label>
          <Input value={data.url} onChange={(e) => setData({ ...data, url: e.target.value })} />
        </div>
      </div>

      <Button onClick={generate} className="gap-2 w-full">
        <Quote className="h-4 w-4" />
        Generate Citation
      </Button>

      {citation && (
        <Card>
          <CardContent className="pt-4">
            <div className="flex justify-between items-start">
              <p className="font-mono text-sm">{citation}</p>
              <Button variant="ghost" size="sm" onClick={() => {
                navigator.clipboard.writeText(citation);
                toast.success('Copied');
              }}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
