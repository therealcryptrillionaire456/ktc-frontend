import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Keep the Change — Instagram\'s Crypto Twin',
  description: 'Save money on groceries, invest the change into crypto',
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-coral/20 via-yellow/10 to-teal/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}