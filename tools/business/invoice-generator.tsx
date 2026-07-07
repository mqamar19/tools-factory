'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function InvoiceGenerator() {
  const [data, setData] = useState({
    invoiceNumber: '001',
    date: new Date().toISOString().split('T')[0],
    from: 'Your Company\nYour Address',
    to: 'Client Name\nClient Address',
    items: [{ description: 'Item 1', quantity: 1, price: 100 }],
    tax: 10,
  });

  const addItem = () => {
    setData({ ...data, items: [...data.items, { description: 'New Item', quantity: 1, price: 0 }] });
  };

  const updateItem = (index: number, field: string, value: any) => {
    const items = [...data.items];
    items[index] = { ...items[index], [field]: value };
    setData({ ...data, items });
  };

  const generatePdf = () => {
    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(20);
    doc.text('INVOICE', 105, y, { align: 'center' });
    y += 20;

    doc.setFontSize(10);
    doc.text(`Invoice #: ${data.invoiceNumber}`, 20, y);
    doc.text(`Date: ${data.date}`, 150, y);
    y += 20;

    doc.text('From:', 20, y);
    y += 5;
    data.from.split('\n').forEach(line => {
      doc.text(line, 20, y);
      y += 5;
    });
    y += 10;

    doc.text('To:', 20, y);
    y += 5;
    data.to.split('\n').forEach(line => {
      doc.text(line, 20, y);
      y += 5;
    });
    y += 15;

    doc.setLineWidth(0.5);
    doc.line(20, y, 190, y);
    y += 10;

    let subtotal = 0;
    data.items.forEach(item => {
      const total = item.quantity * item.price;
      subtotal += total;
      doc.text(item.description, 20, y);
      doc.text(String(item.quantity), 100, y);
      doc.text(`$${item.price.toFixed(2)}`, 130, y);
      doc.text(`$${total.toFixed(2)}`, 170, y);
      y += 8;
    });

    const taxAmount = subtotal * (data.tax / 100);
    const total = subtotal + taxAmount;

    y += 10;
    doc.line(20, y, 190, y);
    y += 10;
    doc.text(`Subtotal: $${subtotal.toFixed(2)}`, 130, y);
    y += 8;
    doc.text(`Tax (${data.tax}%): $${taxAmount.toFixed(2)}`, 130, y);
    y += 8;
    doc.setFontSize(12);
    doc.text(`Total: $${total.toFixed(2)}`, 130, y);

    doc.save(`invoice-${data.invoiceNumber}.pdf`);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Invoice Number</Label>
          <Input value={data.invoiceNumber} onChange={(e) => setData({ ...data, invoiceNumber: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Date</Label>
          <Input type="date" value={data.date} onChange={(e) => setData({ ...data, date: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>From</Label>
          <textarea className="w-full border rounded p-2 h-20" value={data.from} onChange={(e) => setData({ ...data, from: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>To</Label>
          <textarea className="w-full border rounded p-2 h-20" value={data.to} onChange={(e) => setData({ ...data, to: e.target.value })} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Items</Label>
        {data.items.map((item, i) => (
          <div key={i} className="grid grid-cols-4 gap-2">
            <Input value={item.description} onChange={(e) => updateItem(i, 'description', e.target.value)} />
            <Input type="number" value={item.quantity} onChange={(e) => updateItem(i, 'quantity', Number(e.target.value))} />
            <Input type="number" value={item.price} onChange={(e) => updateItem(i, 'price', Number(e.target.value))} />
            <span className="p-2">= ${(item.quantity * item.price).toFixed(2)}</span>
          </div>
        ))}
        <Button variant="outline" onClick={addItem}>Add Item</Button>
      </div>

      <div className="space-y-2">
        <Label>Tax (%)</Label>
        <Input value={data.tax} onChange={(e) => setData({ ...data, tax: Number(e.target.value) })} />
      </div>

      <Button onClick={generatePdf} className="gap-2">
        <Download className="h-4 w-4" />
        Generate PDF Invoice
      </Button>
    </div>
  );
}
