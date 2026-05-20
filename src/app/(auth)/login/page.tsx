'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input, Card } from '@/components/ui';
import { Wallet, Mail, Lock, User } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock auth - in production, call auth API
    router.push('/feed');
  };

  return (
    <div className="text-center">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-coral">KTC</span>
        </h1>
        <p className="text-dark/60">Instagram&apos;s Crypto Twin</p>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-6">{isLogin ? 'Welcome back' : 'Create account'}</h2>

        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          {!isLogin && (
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-dark/40" />
              <Input
                type="text"
                placeholder="Username"
                className="pl-10"
                required
              />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-dark/40" />
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10"
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-dark/40" />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-10"
              required
            />
          </div>

          <Button type="submit" className="w-full h-12">
            {isLogin ? 'Sign In' : 'Sign Up'}
          </Button>
        </form>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-dark/40">or</span>
          </div>
        </div>

        <Button variant="outline" className="w-full h-12 mb-3">
          <Wallet className="h-5 w-5 mr-2" />
          Connect Wallet
        </Button>

        <p className="text-sm text-dark/60">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-coral font-medium hover:underline"
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </Card>
    </div>
  );
}