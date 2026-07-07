'use client';

import { useState, useRef, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Receipt, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';

export default function ReceiptGenerator() {
  const [data, setData] = useState({
    store: 'Ocean Store',
    address: '123 Main St',
    date: new Date().toISOString().split('T')[0],
    receiptNumber: 'R' + Date.now().toString().slice(-6),
    items: [{ name: 'Item 1', qty: 1, price: 10 }],
    tax: 8,
  });

  const addItem = () => {
    setData({ ...data, items: [...data.items, { name: 'New Item', qty: 1, price: 0 }] });
  };

  const updateItem = (index: number, field: string, value: any) => {
    const items = [...data.items];
    items[index] = { ...items[index], [field]: value };
    setData({ ...data, items });
  };

  const generatePdf = () => {
    const doc = new jsPDF({ unit: 'mm', format: [80, 200] });
    let y = 10;

    doc.setFontSize(12);
    doc.text(data.store, 40, y, { align: 'center' });
    y += 5;
    doc.setFontSize(8);
    doc.text(data.address, 40, y, { align: 'center' });
    y += 5;
    doc.text(`Date: ${data.date}`, 40, y, { align: 'center' });
    y += 4;
    doc.text(`Receipt #: ${data.receiptNumber}`, 40, y, { align: 'center' });
    y += 8;

    doc.setLineWidth(0.3);
    doc.line(5, y, 75, y);
    y += 5;

    let subtotal = 0;
    data.items.forEach(item => {
      const total = item.qty * item.price;
      subtotal += total;
      doc.text(`${item.name} x${item.qty}`, 5, y);
      doc.text(`$${total.toFixed(2)}`, 75, y, { align: 'right' });
      y += 5;
    });

    y += 3;
    doc.line(5, y, 75, y);
    y += 5;

    doc.text('Subtotal:', 5, y);
    doc.text(`$${subtotal.toFixed(2)}`, 75, y, { align: 'right' });
    y += 5;

    const tax = subtotal * (data.tax / 100);
    doc.text(`Tax (${data.tax}%):`, 5, y);
    doc.text(`$${tax.toFixed(2)}`, 75, y, { align: 'right' });
    y += 5;

    doc.setFontSize(10);
    doc.text('TOTAL:', 5, y);
    doc.text(`$${(subtotal + tax).toFixed(2)}`, 75, y, { align: 'right' });
    y += 10;

    doc.setFontSize(8);
    doc.text('Thank you for your purchase!', 40, y, { align: 'center' });

    doc.save('receipt.pdf');
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Store Name</Label>
          <Input value={data.store} onChange={(e) => setData({ ...data, store: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Address</Label>
          <Input value={data.address} onChange={(e) => setData({ ...data, address: e.target.value })} />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Items</Label>
        {data.items.map((item, i) => (
          <div key={i} className="grid grid-cols-3 gap-2">
            <Input value={item.name} onChange={(e) => updateItem(i, 'name', e.target.value)} />
            <Input type="number" value={item.qty} onChange={(e) => updateItem(i, 'qty', Number(e.target.value))} />
            <Input type="number" value={item.price} onChange={(e) => updateItem(i, 'price', Number(e.target.value))} />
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
        Generate Receipt
      </Button>
    </div>
  );
}
