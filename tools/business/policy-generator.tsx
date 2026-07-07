'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { FileCheck, Copy } from 'lucide-react';
import { toast } from 'sonner';

export default function PolicyGenerator() {
  const [data, setData] = useState({
    companyName: 'Your Company',
    website: 'www.yourcompany.com',
    email: 'contact@yourcompany.com',
  });
  const [policyType, setPolicyType] = useState<'privacy' | 'terms' | 'cookies'>('privacy');
  const [output, setOutput] = useState('');

  const generate = () => {
    let policy = '';

    if (policyType === 'privacy') {
      policy = `PRIVACY POLICY
Last updated: ${new Date().toLocaleDateString()}

1. INFORMATION WE COLLECT
${data.companyName} ("we", "our", or "us") collects information you provide directly to us, including but not limited to: name, email address, and any other information you choose to provide.

2. HOW WE USE YOUR INFORMATION
We use the information we collect to:
- Provide, maintain, and improve our services
- Send you technical notices and support messages
- Respond to your comments and questions

3. INFORMATION SHARING
We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.

4. DATA SECURITY
We implement appropriate security measures to protect your personal information.

5. CONTACT US
If you have questions about this Privacy Policy, please contact us at:
Email: ${data.email}
Website: ${data.website}

© ${new Date().getFullYear()} ${data.companyName}. All rights reserved.`;
    } else if (policyType === 'terms') {
      policy = `TERMS OF SERVICE
Last updated: ${new Date().toLocaleDateString()}

1. ACCEPTANCE OF TERMS
By accessing or using ${data.website}, you agree to be bound by these Terms of Service and all applicable laws and regulations.

2. USE LICENSE
Permission is granted to temporarily access the materials on ${data.companyName}'s website for personal, non-commercial use only.

3. DISCLAIMER
The materials on this website are provided on an 'as is' basis. ${data.companyName} makes no warranties, expressed or implied.

4. LIMITATIONS
${data.companyName} shall not be liable for any damages arising from the use of this website.

5. CONTACT
For questions, contact us at: ${data.email}

© ${new Date().getFullYear()} ${data.companyName}. All rights reserved.`;
    } else {
      policy = `COOKIE POLICY
Last updated: ${new Date().toLocaleDateString()}

1. WHAT ARE COOKIES
Cookies are small text files that are placed on your device when you visit our website.

2. HOW WE USE COOKIES
${data.companyName} uses cookies to:
- Remember your preferences
- Analyze site traffic
- Improve user experience

3. TYPES OF COOKIES
We use both session and persistent cookies.

4. MANAGING COOKIES
You can control and manage cookies through your browser settings.

5. CONTACT
For questions, contact us at: ${data.email}

© ${new Date().getFullYear()} ${data.companyName}. All rights reserved.`;
    }

    setOutput(policy);
    toast.success('Policy generated');
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex gap-2">
        <Button variant={policyType === 'privacy' ? 'default' : 'outline'} onClick={() => setPolicyType('privacy')}>Privacy Policy</Button>
        <Button variant={policyType === 'terms' ? 'default' : 'outline'} onClick={() => setPolicyType('terms')}>Terms of Service</Button>
        <Button variant={policyType === 'cookies' ? 'default' : 'outline'} onClick={() => setPolicyType('cookies')}>Cookie Policy</Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label>Company Name</Label>
          <Input value={data.companyName} onChange={(e) => setData({ ...data, companyName: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Website</Label>
          <Input value={data.website} onChange={(e) => setData({ ...data, website: e.target.value })} />
        </div>
        <div className="space-y-2">
          <Label>Contact Email</Label>
          <Input value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />
        </div>
      </div>

      <div className="flex gap-2">
        <Button onClick={generate} className="gap-2">
          <FileCheck className="h-4 w-4" />
          Generate Policy
        </Button>
        <Button variant="outline" onClick={() => {
          navigator.clipboard.writeText(output);
          toast.success('Copied');
        }} disabled={!output}>
          <Copy className="h-4 w-4 mr-2" />
          Copy
        </Button>
      </div>

      <Textarea value={output} readOnly className="min-h-[400px] font-mono text-sm" />
    </div>
  );
}
