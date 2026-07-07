'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Network } from 'lucide-react';
import { toast } from 'sonner';

export default function SubnetCalculator() {
  const [ip, setIp] = useState('192.168.1.0');
  const [cidr, setCidr] = useState('24');
  const [result, setResult] = useState<{
    networkAddress: string;
    broadcastAddress: string;
    firstHost: string;
    lastHost: string;
    subnetMask: string;
    totalHosts: number;
    usableHosts: number;
    cidrNotation: string;
  } | null>(null);

  const calculate = () => {
    if (!ip || !cidr) {
      toast.error('Please enter IP and CIDR');
      return;
    }

    const cidrNum = parseInt(cidr);
    if (isNaN(cidrNum) || cidrNum < 0 || cidrNum > 32) {
      toast.error('CIDR must be between 0 and 32');
      return;
    }

    const octets = ip.split('.').map(Number);
    if (octets.length !== 4 || octets.some(o => isNaN(o) || o < 0 || o > 255)) {
      toast.error('Invalid IP address');
      return;
    }

    // Calculate subnet mask
    const maskBinary = '1'.repeat(cidrNum) + '0'.repeat(32 - cidrNum);
    const subnetMask = [
      parseInt(maskBinary.slice(0, 8), 2),
      parseInt(maskBinary.slice(8, 16), 2),
      parseInt(maskBinary.slice(16, 24), 2),
      parseInt(maskBinary.slice(24, 32), 2),
    ].join('.');

    // Calculate network address
    const ipNum = octets.reduce((acc, oct) => (acc << 8) | oct, 0) >>> 0;
    const maskNum = parseInt(maskBinary, 2);
    const networkNum = (ipNum & maskNum) >>> 0;
    const broadcastNum = (networkNum | (~maskNum >>> 0)) >>> 0;
    const firstHostNum = networkNum + 1;
    const lastHostNum = broadcastNum - 1;

    const numToIp = (num: number) => [
      (num >>> 24) & 255,
      (num >>> 16) & 255,
      (num >>> 8) & 255,
      num & 255,
    ].join('.');

    const totalHosts = Math.pow(2, 32 - cidrNum);
    const usableHosts = cidrNum >= 31 ? totalHosts : totalHosts - 2;

    setResult({
      networkAddress: numToIp(networkNum),
      broadcastAddress: numToIp(broadcastNum),
      firstHost: cidrNum >= 31 ? numToIp(networkNum) : numToIp(firstHostNum),
      lastHost: cidrNum >= 31 ? numToIp(broadcastNum) : numToIp(lastHostNum),
      subnetMask,
      totalHosts,
      usableHosts,
      cidrNotation: `${ip}/${cidr}`,
    });
    toast.success('Calculated');
  };

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>IP Address</Label>
          <Input
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            placeholder="192.168.1.0"
          />
        </div>
        <div className="space-y-2">
          <Label>CIDR (subnet bits)</Label>
          <Input
            value={cidr}
            onChange={(e) => setCidr(e.target.value)}
            placeholder="24"
          />
        </div>
      </div>

      <Button onClick={calculate} className="w-full gap-2">
        <Network className="h-4 w-4" />
        Calculate
      </Button>

      {result && (
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Network Address', value: result.networkAddress },
            { label: 'Broadcast Address', value: result.broadcastAddress },
            { label: 'First Usable Host', value: result.firstHost },
            { label: 'Last Usable Host', value: result.lastHost },
            { label: 'Subnet Mask', value: result.subnetMask },
            { label: 'CIDR Notation', value: result.cidrNotation },
          ].map((item) => (
            <Card key={item.label}>
              <CardContent className="pt-4">
                <p className="text-sm text-muted-foreground">{item.label}</p>
                <p className="text-lg font-mono font-bold">{item.value}</p>
              </CardContent>
            </Card>
          ))}

          <Card className="col-span-2 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-950/30">
            <CardContent className="pt-4 grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Total IP Addresses</p>
                <p className="text-2xl font-bold">{result.totalHosts.toLocaleString()}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Usable Hosts</p>
                <p className="text-2xl font-bold text-cyan-600">{result.usableHosts.toLocaleString()}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
