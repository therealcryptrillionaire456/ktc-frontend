'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, Upload, ArrowRight, Loader2 } from 'lucide-react';
import { Button, Card, Spinner } from '@/components/ui';
import { api } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

export default function ScanPage() {
  const router = useRouter();
  const [step, setStep] = useState<'idle' | 'scanning' | 'review' | 'success'>('idle');
  const [storeName, setStoreName] = useState('');
  const [result, setResult] = useState<{ receipt_id: string; total: number; savings: number; items: Array<{ name: string; price: number }> } | null>(null);

  const handleScan = async () => {
    setStep('scanning');

    // Simulate scanning delay
    await new Promise((r) => setTimeout(r, 2000));

    // Mock receipt data
    const mockResult = {
      receipt_id: `rec_${Date.now()}`,
      items: [
        { name: 'Organic Whole Milk', price: 5.99 },
        { name: 'Sourdough Bread', price: 4.49 },
        { name: 'Free Range Eggs (12)', price: 6.99 },
        { name: 'Avocados (3)', price: 3.99 },
        { name: 'Bananas', price: 2.34 },
      ],
      total: 23.80,
      savings: 2.47,
    };

    setResult(mockResult);
    setStep('review');
  };

  const handlePostToFeed = () => {
    setStep('success');
    setTimeout(() => router.push('/feed'), 1500);
  };

  return (
    <div className="max-w-lg mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6 text-center">Scan Your Receipt</h1>

      {step === 'idle' && (
        <Card className="p-6">
          <div className="text-center mb-6">
            <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-coral/10 flex items-center justify-center">
              <Camera className="h-12 w-12 text-coral" />
            </div>
            <h2 className="text-lg font-semibold mb-2">Ready to save?</h2>
            <p className="text-sm text-dark/60">
              Take a photo of your grocery receipt and we&apos;ll calculate your savings and invest the change!
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Store name (e.g., Whole Foods)"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="flex-1 h-12 px-4 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-coral/50"
              />
            </div>

            <Button onClick={handleScan} className="w-full h-12" disabled={!storeName.trim()}>
              <Camera className="h-5 w-5 mr-2" />
              Open Camera
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-dark/40">or</span>
              </div>
            </div>

            <Button variant="outline" className="w-full h-12">
              <Upload className="h-5 w-5 mr-2" />
              Upload Photo
            </Button>
          </div>
        </Card>
      )}

      {step === 'scanning' && (
        <Card className="p-12">
          <div className="text-center">
            <Spinner className="h-12 w-12 mx-auto mb-4" />
            <h2 className="text-lg font-semibold mb-2">Scanning Receipt...</h2>
            <p className="text-sm text-dark/60">
              Extracting items and calculating savings
            </p>
          </div>
        </Card>
      )}

      {step === 'review' && result && (
        <Card className="p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-teal/10 flex items-center justify-center">
              <span className="text-3xl">✓</span>
            </div>
            <h2 className="text-lg font-semibold text-teal">Receipt Scanned!</h2>
            <p className="text-sm text-dark/60">{storeName}</p>
          </div>

          <div className="bg-light rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center mb-3 pb-3 border-b border-gray-200">
              <span className="font-semibold">Total Savings</span>
              <span className="text-xl font-bold text-teal">{formatCurrency(result.savings)}</span>
            </div>

            <div className="space-y-2">
              {result.items.map((item, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-dark/70">{item.name}</span>
                  <span className="font-mono">{formatCurrency(item.price)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
              <span className="font-semibold">Total</span>
              <span className="font-mono font-semibold">{formatCurrency(result.total)}</span>
            </div>
          </div>

          <div className="bg-teal/5 rounded-xl p-4 mb-6">
            <p className="text-sm text-center">
              <span className="text-teal font-semibold">{formatCurrency(result.savings)}</span>
              <span className="text-dark/60"> will be invested into crypto</span>
            </p>
          </div>

          <div className="space-y-3">
            <Button onClick={handlePostToFeed} className="w-full h-12">
              Post to Feed
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            <Button variant="ghost" className="w-full">
              Save for Later
            </Button>
          </div>
        </Card>
      )}

      {step === 'success' && (
        <Card className="p-12">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-teal/10 flex items-center justify-center">
              <span className="text-3xl text-teal">🎉</span>
            </div>
            <h2 className="text-lg font-semibold text-teal mb-2">Posted!</h2>
            <p className="text-sm text-dark/60">Your savings are now live on the feed</p>
          </div>
        </Card>
      )}
    </div>
  );
}