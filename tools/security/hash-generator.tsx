'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Copy, Hash } from 'lucide-react';
import { toast } from 'sonner';

// Simple hash implementations (not cryptographically secure, but good for demo)
async function sha256(message: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function sha1(message: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-1', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Simple MD5 implementation (for demo purposes)
function md5(string: string): string {
  function rotateLeft(x: number, n: number) {
    return (x << n) | (x >>> (32 - n));
  }

  function addUnsigned(x: number, y: number) {
    return (x + y) & 0xFFFFFFFF;
  }

  function F(x: number, y: number, z: number) { return (x & y) | (~x & z); }
  function G(x: number, y: number, z: number) { return (x & z) | (y & ~z); }
  function H(x: number, y: number, z: number) { return x ^ y ^ z; }
  function I(x: number, y: number, z: number) { return y ^ (x | ~z); }

  function FF(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = addUnsigned(a, addUnsigned(addUnsigned(F(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }

  function GG(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = addUnsigned(a, addUnsigned(addUnsigned(G(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }

  function HH(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = addUnsigned(a, addUnsigned(addUnsigned(H(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }

  function II(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = addUnsigned(a, addUnsigned(addUnsigned(I(b, c, d), x), ac));
    return addUnsigned(rotateLeft(a, s), b);
  }

  // Convert to bytes
  const utf8: number[] = [];
  for (let i = 0; i < string.length; i++) {
    let c = string.charCodeAt(i);
    if (c < 128) {
      utf8.push(c);
    } else if (c < 2048) {
      utf8.push(192 | (c >> 6), 128 | (c & 63));
    } else {
      utf8.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
    }
  }

  // Pad message
  const bitLen = utf8.length * 8;
  utf8.push(128);
  while ((utf8.length % 64) !== 56) utf8.push(0);

  // Append length
  for (let i = 0; i < 8; i++) {
    utf8.push((bitLen >>> (i * 8)) & 0xFF);
  }

  // Initialize
  let a = 0x67452301, b = 0xEFCDAB89, c = 0x98BADCFE, d = 0x10325476;

  // Process blocks
  const x: number[] = [];
  for (let offset = 0; offset < utf8.length; offset += 64) {
    x.length = 0;
    for (let j = 0; j < 16; j++) {
      x.push(
        (utf8[offset + j * 4]) |
        (utf8[offset + j * 4 + 1] << 8) |
        (utf8[offset + j * 4 + 2] << 16) |
        (utf8[offset + j * 4 + 3] << 24)
      );
    }

    let AA = a, BB = b, CC = c, DD = d;

    // Round 1
    a = FF(a, b, c, d, x[0], 7, 0xD76AA478);
    d = FF(d, a, b, c, x[1], 12, 0xE8C7B756);
    c = FF(c, d, a, b, x[2], 17, 0x242070DB);
    b = FF(b, c, d, a, x[3], 22, 0xC1BDCEEE);
    a = FF(a, b, c, d, x[4], 7, 0xF57C0FAF);
    d = FF(d, a, b, c, x[5], 12, 0x4787C62A);
    c = FF(c, d, a, b, x[6], 17, 0xA8304613);
    b = FF(b, c, d, a, x[7], 22, 0xFD469501);
    a = FF(a, b, c, d, x[8], 7, 0x698098D8);
    d = FF(d, a, b, c, x[9], 12, 0x8B44F7AF);
    c = FF(c, d, a, b, x[10], 17, 0xFFFF5BB1);
    b = FF(b, c, d, a, x[11], 22, 0x895CD7BE);
    a = FF(a, b, c, d, x[12], 7, 0x6B901122);
    d = FF(d, a, b, c, x[13], 12, 0xFD987193);
    c = FF(c, d, a, b, x[14], 17, 0xA679438E);
    b = FF(b, c, d, a, x[15], 22, 0x49B40821);

    // Round 2
    a = GG(a, b, c, d, x[1], 5, 0xF61E2562);
    d = GG(d, a, b, c, x[6], 9, 0xC040B340);
    c = GG(c, d, a, b, x[11], 14, 0x265E5A51);
    b = GG(b, c, d, a, x[0], 20, 0xE9B6C7AA);
    a = GG(a, b, c, d, x[5], 5, 0xD62F105D);
    d = GG(d, a, b, c, x[10], 9, 0x02441453);
    c = GG(c, d, a, b, x[15], 14, 0xD8A1E681);
    b = GG(b, c, d, a, x[4], 20, 0xE7D3FBC8);
    a = GG(a, b, c, d, x[9], 5, 0x21E1CDE6);
    d = GG(d, a, b, c, x[14], 9, 0xC33707D6);
    c = GG(c, d, a, b, x[3], 14, 0xF4D50D87);
    b = GG(b, c, d, a, x[8], 20, 0x455A14ED);
    a = GG(a, b, c, d, x[13], 5, 0xA9E3E905);
    d = GG(d, a, b, c, x[2], 9, 0xFCEFA3F8);
    c = GG(c, d, a, b, x[7], 14, 0x676F02D9);
    b = GG(b, c, d, a, x[12], 20, 0x8D2A4C8A);

    // Round 3
    a = HH(a, b, c, d, x[5], 4, 0xFFFA3942);
    d = HH(d, a, b, c, x[8], 11, 0x8771F681);
    c = HH(c, d, a, b, x[11], 16, 0x6D9D6122);
    b = HH(b, c, d, a, x[14], 23, 0xFDE5380C);
    a = HH(a, b, c, d, x[1], 4, 0xA4BEEA44);
    d = HH(d, a, b, c, x[4], 11, 0x4BDECFA9);
    c = HH(c, d, a, b, x[7], 16, 0xF6BB4B60);
    b = HH(b, c, d, a, x[10], 23, 0xBEBFBC70);
    a = HH(a, b, c, d, x[13], 4, 0x289B7EC6);
    d = HH(d, a, b, c, x[0], 11, 0xEAA127FA);
    c = HH(c, d, a, b, x[3], 16, 0xD4EF3085);
    b = HH(b, c, d, a, x[6], 23, 0x04881D05);
    a = HH(a, b, c, d, x[9], 4, 0xD9D4D039);
    d = HH(d, a, b, c, x[12], 11, 0xE6DB99E5);
    c = HH(c, d, a, b, x[15], 16, 0x1FA27CF8);
    b = HH(b, c, d, a, x[2], 23, 0xC4AC5665);

    // Round 4
    a = II(a, b, c, d, x[0], 6, 0xF4292244);
    d = II(d, a, b, c, x[7], 10, 0x432AFF97);
    c = II(c, d, a, b, x[14], 15, 0xAB9423A7);
    b = II(b, c, d, a, x[5], 21, 0xFC93A039);
    a = II(a, b, c, d, x[12], 6, 0x655B59C3);
    d = II(d, a, b, c, x[3], 10, 0x8F0CCC92);
    c = II(c, d, a, b, x[10], 15, 0xFFEFF47D);
    b = II(b, c, d, a, x[1], 21, 0x85845DD1);
    a = II(a, b, c, d, x[8], 6, 0x6FA87E4F);
    d = II(d, a, b, c, x[15], 10, 0xFE2CE6E0);
    c = II(c, d, a, b, x[6], 15, 0xA3014314);
    b = II(b, c, d, a, x[13], 21, 0x4E0811A1);
    a = II(a, b, c, d, x[4], 6, 0xF7537E82);
    d = II(d, a, b, c, x[11], 10, 0xBD3AF235);
    c = II(c, d, a, b, x[2], 15, 0x2AD7D2BB);
    b = II(b, c, d, a, x[9], 21, 0xEB86D391);

    a = addUnsigned(a, AA);
    b = addUnsigned(b, BB);
    c = addUnsigned(c, CC);
    d = addUnsigned(d, DD);
  }

  return [
    a, b, c, d
  ].map(n => (n >>> 0).toString(16).padStart(8, '0')).join('');
}

export default function HashGenerator() {
  const [input, setInput] = useState('');
  const [hashes, setHashes] = useState({
    md5: '',
    sha1: '',
    sha256: '',
  });

  const generateHashes = async () => {
    if (!input) return;

    const [md5Hash, sha1Hash, sha256Hash] = await Promise.all([
      Promise.resolve(md5(input)),
      sha1(input),
      sha256(input),
    ]);

    setHashes({
      md5: md5Hash,
      sha1: sha1Hash,
      sha256: sha256Hash,
    });
    toast.success('Hashes generated');
  };

  const copyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
    toast.success('Hash copied');
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium">Input Text</label>
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to hash..."
          className="min-h-[120px]"
        />
      </div>

      <Button onClick={generateHashes} className="gap-2">
        <Hash className="h-4 w-4" />
        Generate Hashes
      </Button>

      {hashes.sha256 && (
        <div className="space-y-4">
          {[
            { name: 'SHA-256', value: hashes.sha256 },
            { name: 'SHA-1', value: hashes.sha1 },
            { name: 'MD5', value: hashes.md5 },
          ].map((hash) => (
            <Card key={hash.name} className="group">
              <CardContent className="pt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{hash.name}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyHash(hash.value)}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <p className="font-mono text-sm break-all p-2 bg-muted rounded">
                  {hash.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
