'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, Wallet, Users, CheckCircle2 } from 'lucide-react';
import { Button, Card, Input } from '@/components/ui';

const STEPS = [
  { id: 1, title: 'Create Account', icon: Users },
  { id: 2, title: 'Connect Wallet', icon: Wallet },
  { id: 3, title: 'First Scan', icon: Camera },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      router.push('/feed');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Progress */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          {STEPS.map((s) => (
            <div key={s.id} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= s.id ? 'bg-coral text-white' : 'bg-gray-100 text-dark/40'
                }`}
              >
                <s.icon className="h-5 w-5" />
              </div>
              {s.id < 3 && (
                <div className={`w-16 h-0.5 mx-2 ${step > s.id ? 'bg-coral' : 'bg-gray-100'}`} />
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-dark/60">
          Step {step} of 3: {STEPS[step - 1].title}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <Card className="w-full max-w-sm p-6">
          {step === 1 && (
            <>
              <h2 className="text-xl font-bold mb-2 text-center">Welcome to KTC!</h2>
              <p className="text-sm text-dark/60 text-center mb-6">
                Join the social shopping revolution. Save on groceries, invest the change.
              </p>
              <div className="space-y-4">
                <Input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                  type="text"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
                <Input type="password" placeholder="Create password" />
                <Button onClick={handleNext} className="w-full">
                  Continue
                </Button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-yellow/20 flex items-center justify-center">
                  <Wallet className="h-8 w-8 text-yellow" />
                </div>
                <h2 className="text-xl font-bold mb-2">Connect Your Wallet</h2>
                <p className="text-sm text-dark/60">
                  Link your crypto wallet to start investing your savings automatically.
                </p>
              </div>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start pl-4">
                  <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center mr-3">P</span>
                  Phantom Wallet
                </Button>
                <Button variant="outline" className="w-full justify-start pl-4">
                  <span className="w-6 h-6 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center mr-3">M</span>
                  MetaMask
                </Button>
                <Button variant="outline" className="w-full justify-start pl-4">
                  <span className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center mr-3">C</span>
                  Coinbase Wallet
                </Button>
              </div>
              <p className="text-xs text-center text-dark/40 mt-4">
                You can skip this and add a wallet later
              </p>
              <Button variant="ghost" className="w-full mt-2" onClick={handleNext}>
                Skip for now
              </Button>
            </>
          )}

          {step === 3 && (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-teal/20 flex items-center justify-center">
                  <Camera className="h-8 w-8 text-teal" />
                </div>
                <h2 className="text-xl font-bold mb-2">Scan Your First Receipt</h2>
                <p className="text-sm text-dark/60">
                  Take a photo of any grocery receipt and we&apos;ll calculate your savings and invest the change!
                </p>
              </div>
              <Button onClick={handleNext} className="w-full">
                <Camera className="h-5 w-5 mr-2" />
                Open Scanner
              </Button>
            </>
          )}
        </Card>
      </div>

      {/* Skip */}
      {step < 3 && (
        <div className="p-6 text-center">
          <button onClick={() => router.push('/feed')} className="text-sm text-dark/40 hover:text-dark">
            Skip onboarding
          </button>
        </div>
      )}
    </div>
  );
}