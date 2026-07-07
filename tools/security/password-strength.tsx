'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Check, X, Eye, EyeOff, Shield, ShieldAlert, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

interface PasswordAnalysis {
  score: number;
  level: 'Very Weak' | 'Weak' | 'Fair' | 'Good' | 'Strong';
  checks: {
    label: string;
    passed: boolean;
  }[];
  timeToCrack: string;
}

function analyzePassword(password: string): PasswordAnalysis {
  const checks = [
    { label: 'Minimum 8 characters', passed: password.length >= 8 },
    { label: 'At least one lowercase letter', passed: /[a-z]/.test(password) },
    { label: 'At least one uppercase letter', passed: /[A-Z]/.test(password) },
    { label: 'At least one number', passed: /[0-9]/.test(password) },
    { label: 'At least one special character', passed: /[^a-zA-Z0-9]/.test(password) },
    { label: 'No common patterns', passed: !/(.)\1{2,}|password|123456|qwerty/i.test(password) },
    { label: 'No dictionary words', passed: !/password|admin|welcome|login/i.test(password) },
  ];

  let score = 0;
  checks.forEach((c, i) => {
    if (c.passed) score += i < 5 ? 15 : 12.5;
  });

  // Adjust based on length
  if (password.length >= 12) score += 10;
  if (password.length >= 16) score += 10;
  if (password.length >= 20) score += 5;

  score = Math.min(100, score);

  let level: PasswordAnalysis['level'];
  if (score < 20) level = 'Very Weak';
  else if (score < 40) level = 'Weak';
  else if (score < 60) level = 'Fair';
  else if (score < 80) level = 'Good';
  else level = 'Strong';

  // Simulated time to crack
  let timeToCrack = 'Instant';
  if (score >= 40) timeToCrack = 'Seconds';
  if (score >= 60) timeToCrack = 'Minutes';
  if (score >= 75) timeToCrack = 'Hours';
  if (score >= 85) timeToCrack = 'Days';
  if (score >= 90) timeToCrack = 'Months';
  if (score >= 95) timeToCrack = 'Years';
  if (score >= 99) timeToCrack = 'Centuries';

  return { score, level, checks, timeToCrack };
}

export default function PasswordStrength() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [analysis, setAnalysis] = useState<PasswordAnalysis | null>(null);

  const checkStrength = () => {
    if (!password) {
      toast.error('Please enter a password');
      return;
    }
    setAnalysis(analyzePassword(password));
    toast.success('Password analyzed');
  };

  const getStrengthColor = (score: number) => {
    if (score < 20) return 'text-red-500';
    if (score < 40) return 'text-orange-500';
    if (score < 60) return 'text-yellow-500';
    if (score < 80) return 'text-lime-500';
    return 'text-green-500';
  };

  const getStrengthBgColor = (score: number) => {
    if (score < 20) return 'bg-red-500';
    if (score < 40) return 'bg-orange-500';
    if (score < 60) return 'bg-yellow-500';
    if (score < 80) return 'bg-lime-500';
    return 'bg-green-500';
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="space-y-2">
        <label className="text-sm font-medium">Enter Password</label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password to analyze"
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <Button onClick={checkStrength}>Analyze</Button>
        </div>
      </div>

      {analysis && (
        <div className="space-y-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4 mb-4">
                {analysis.score >= 80 ? (
                  <ShieldCheck className="h-12 w-12 text-green-500" />
                ) : analysis.score >= 50 ? (
                  <Shield className={`h-12 w-12 ${getStrengthColor(analysis.score)}`} />
                ) : (
                  <ShieldAlert className={`h-12 w-12 ${getStrengthColor(analysis.score)}`} />
                )}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-medium">{analysis.level}</span>
                    <span className={`text-lg font-bold ${getStrengthColor(analysis.score)}`}>
                      {analysis.score}%
                    </span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${getStrengthBgColor(analysis.score)}`}
                      style={{ width: `${analysis.score}%` }}
                    />
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Estimated time to crack: <span className="font-medium">{analysis.timeToCrack}</span>
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {analysis.checks.map((check, i) => (
              <div
                key={i}
                className={`flex items-center gap-2 p-3 rounded-lg border ${
                  check.passed ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900' : ''
                }`}
              >
                {check.passed ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <X className="h-4 w-4 text-muted-foreground" />
                )}
                <span className="text-sm">{check.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
