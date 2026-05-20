'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { Button, Card, Input } from '@/components/ui';

const STEPS = [
  { id: 1, title: 'Account' },
  { id: 2, title: 'Wallet' },
  { id: 3, title: 'Scan' },
];

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6">
        <h1 className="text-3xl font-bold text-center mb-2">
          <span className="text-coral">KTC</span>
        </h1>
        <p className="text-center text-dark/60 text-sm">Instagram&apos;s Crypto Twin</p>
      </div>

      {/* Progress */}
      <div className="px-6 mb-6">
        <div className="flex items-center gap-2">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex-1 flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                step >= s.id ? 'bg-coral text-white' : 'bg-gray-100 text-dark/40'
              }`}>
                {s.id}
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 ${step > s.id ? 'bg-coral' : 'bg-gray-100'}`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs text-dark/40">
          <span>Account</span>
          <span>Wallet</span>
          <span>Scan</span>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 px-6 pb-6">
        <Card className="p-6 h-full">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Create your account</h2>
              <Input type="text" placeholder="Username" />
              <Input type="email" placeholder="Email" />
              <Input type="password" placeholder="Password" />
              <Button className="w-full" onClick={() => setStep(2)}>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Connect wallet</h2>
              <p className="text-sm text-dark/60">Link a crypto wallet to invest your savings</p>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">Phantom</Button>
                <Button variant="outline" className="w-full justify-start">MetaMask</Button>
                <Button variant="outline" className="w-full justify-start">Coinbase</Button>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="ghost" onClick={() => setStep(1)}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <Button className="flex-1" onClick={() => setStep(3)}>
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Scan your first receipt</h2>
              <p className="text-sm text-dark/60">Take a photo of any grocery receipt to get started</p>
              <div className="aspect-square bg-coral/10 rounded-xl flex items-center justify-center">
                <span className="text-6xl">📷</span>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" onClick={() => setStep(2)}>
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <Button className="flex-1" onClick={() => router.push('/feed')}>
                  Start Saving
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}