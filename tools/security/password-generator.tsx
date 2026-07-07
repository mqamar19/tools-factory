'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Copy, RefreshCw, Key, Shield } from 'lucide-react';
import { toast } from 'sonner';

export default function PasswordGenerator() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });

  const generatePassword = () => {
    let chars = '';
    if (options.uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (options.lowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (options.numbers) chars += '0123456789';
    if (options.symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (!chars) {
      toast.error('Please select at least one character type');
      return;
    }

    let newPassword = '';
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);

    for (let i = 0; i < length; i++) {
      newPassword += chars.charAt(array[i] % chars.length);
    }

    setPassword(newPassword);
    toast.success('Password generated');
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    toast.success('Password copied to clipboard');
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <Input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Click generate to create a password"
            className="text-2xl font-mono h-14 px-6"
          />
        </div>

        <div className="flex gap-2">
          <Button onClick={generatePassword} className="flex-1 gap-2 h-12">
            <RefreshCw className="h-5 w-5" />
            Generate
          </Button>
          <Button onClick={copyPassword} disabled={!password} className="h-12 px-6">
            <Copy className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Length: {length} characters</Label>
        </div>
        <Input
          type="range"
          min={8}
          max={64}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="flex items-center space-x-2 p-4 border rounded-lg">
          <Switch
            checked={options.uppercase}
            onCheckedChange={(checked) => setOptions({ ...options, uppercase: checked })}
          />
          <Label>ABC</Label>
        </div>
        <div className="flex items-center space-x-2 p-4 border rounded-lg">
          <Switch
            checked={options.lowercase}
            onCheckedChange={(checked) => setOptions({ ...options, lowercase: checked })}
          />
          <Label>abc</Label>
        </div>
        <div className="flex items-center space-x-2 p-4 border rounded-lg">
          <Switch
            checked={options.numbers}
            onCheckedChange={(checked) => setOptions({ ...options, numbers: checked })}
          />
          <Label>123</Label>
        </div>
        <div className="flex items-center space-x-2 p-4 border rounded-lg">
          <Switch
            checked={options.symbols}
            onCheckedChange={(checked) => setOptions({ ...options, symbols: checked })}
          />
          <Label>!@#</Label>
        </div>
      </div>

      {password && (
        <div className="p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            {getStrength(password) >= 80 ? <Shield className="h-5 w-5 text-green-500" /> :
             getStrength(password) >= 50 ? <Shield className="h-5 w-5 text-yellow-500" /> :
             <Shield className="h-5 w-5 text-red-500" />}
            <span className="font-medium">Strength: {getStrengthText(password)}</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full ${getStrength(password) >= 80 ? 'bg-green-500' :
                          getStrength(password) >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
              style={{ width: `${getStrength(password)}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function getStrength(password: string): number {
  let score = 0;
  if (password.length >= 12) score += 20;
  if (password.length >= 16) score += 10;
  if (/[a-z]/.test(password)) score += 15;
  if (/[A-Z]/.test(password)) score += 15;
  if (/[0-9]/.test(password)) score += 15;
  if (/[^a-zA-Z0-9]/.test(password)) score += 25;
  return Math.min(100, score);
}

function getStrengthText(password: string): string {
  const strength = getStrength(password);
  if (strength >= 80) return 'Strong';
  if (strength >= 50) return 'Medium';
  return 'Weak';
}
