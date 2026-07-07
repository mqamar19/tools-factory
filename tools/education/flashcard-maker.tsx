'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Layers, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function FlashcardMaker() {
  const [cards, setCards] = useState([{ front: 'Question 1', back: 'Answer 1' }]);
  const [preview, setPreview] = useState(0);

  const addCard = () => {
    setCards([...cards, { front: 'New Question', back: 'New Answer' }]);
    setPreview(cards.length);
  };

  const updateCard = (index: number, side: 'front' | 'back', value: string) => {
    const updated = [...cards];
    updated[index] = { ...updated[index], [side]: value };
    setCards(updated);
  };

  const removeCard = (index: number) => {
    setCards(cards.filter((_, i) => i !== index));
    setPreview(Math.max(0, preview - 1));
  };

  const downloadPdf = () => {
    const doc = new jsPDF({ unit: 'mm' });
    let y = 10;

    cards.forEach((card, i) => {
      if (y > 270) {
        doc.addPage();
        y = 10;
      }

      // Front card
      doc.setDrawColor(200);
      doc.rect(10, y, 90, 50);
      doc.setFontSize(12);
      doc.text(`Card ${i + 1} - Front:`, 15, y + 10);
      doc.setFontSize(10);
      const frontLines = doc.splitTextToSize(card.front, 80);
      doc.text(frontLines, 15, y + 20);

      // Back card
      doc.rect(105, y, 90, 50);
      doc.setFontSize(12);
      doc.text(`Card ${i + 1} - Back:`, 110, y + 10);
      doc.setFontSize(10);
      const backLines = doc.splitTextToSize(card.back, 80);
      doc.text(backLines, 110, y + 20);

      y += 55;
    });

    doc.save('flashcards.pdf');
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        <Button onClick={addCard}>Add Card</Button>
        <Button variant="outline" onClick={downloadPdf} className="gap-2">
          <Download className="h-4 w-4" />
          Download PDF
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          {cards.map((card, i) => (
            <Card key={i}>
              <CardContent className="pt-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Card {i + 1}</span>
                  <Button variant="ghost" size="sm" onClick={() => removeCard(i)} disabled={cards.length === 1}>Remove</Button>
                </div>
                <div className="space-y-2">
                  <Label>Front</Label>
                  <Textarea value={card.front} onChange={(e) => updateCard(i, 'front', e.target.value)} rows={2} />
                </div>
                <div className="space-y-2">
                  <Label>Back</Label>
                  <Textarea value={card.back} onChange={(e) => updateCard(i, 'back', e.target.value)} rows={2} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-2">
          <Label>Preview</Label>
          <Card className="aspect-[3/2] flex items-center justify-center">
            <CardContent className="text-center p-6">
              <p className="text-lg">{cards[preview]?.front || 'No card'}</p>
              <hr className="my-4" />
              <p className="text-muted-foreground">{cards[preview]?.back || 'No answer'}</p>
            </CardContent>
          </Card>
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setPreview(Math.max(0, preview - 1))} disabled={preview === 0}>Previous</Button>
            <span>{preview + 1} / {cards.length}</span>
            <Button variant="outline" onClick={() => setPreview(Math.min(cards.length - 1, preview + 1))} disabled={preview === cards.length - 1}>Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
