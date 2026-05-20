'use client';

import { useQuery } from '@tanstack/react-query';
import { TrendingUp, Wallet, PiggyBank, ArrowUpRight } from 'lucide-react';
import { Card, Badge, Spinner } from '@/components/ui';
import { api } from '@/lib/api';
import { formatCurrency, formatCrypto } from '@/lib/utils';

const MOCK_STATS = {
  total_savings: 127.43,
  total_invested: 89.50,
  crypto_balance: 0.0538,
  crypto_asset: 'SOL',
  estimated_value: 94.25,
};

const MOCK_INVESTMENTS = [
  { id: '1', amount_usd: 2.47, crypto_asset: 'SOL', crypto_amount: 0.0015, status: 'completed' as const, created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: '2', amount_usd: 4.12, crypto_asset: 'SOL', crypto_amount: 0.0025, status: 'completed' as const, created_at: new Date(Date.now() - 172800000).toISOString() },
  { id: '3', amount_usd: 1.89, crypto_asset: 'SOL', crypto_amount: 0.0011, status: 'completed' as const, created_at: new Date(Date.now() - 259200000).toISOString() },
];

export default function DashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['user-stats', 'demo'],
    queryFn: () => api.getUserStats('demo'),
    retry: false,
  });

  const displayStats = stats?.stats || MOCK_STATS;

  return (
    <div className="max-w-lg mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner />
        </div>
      ) : (
        <>
          {/* Main Stats Cards */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <Card className="p-4 bg-gradient-to-br from-coral to-coral/80 text-white">
              <div className="flex items-center gap-2 mb-2">
                <PiggyBank className="h-5 w-5" />
                <span className="text-xs uppercase tracking-wide opacity-80">Total Saved</span>
              </div>
              <p className="text-2xl font-bold font-mono">{formatCurrency(displayStats.total_savings)}</p>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-teal to-teal/80 text-white">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-5 w-5" />
                <span className="text-xs uppercase tracking-wide opacity-80">Invested</span>
              </div>
              <p className="text-2xl font-bold font-mono">{formatCurrency(displayStats.total_invested)}</p>
            </Card>
          </div>

          {/* Crypto Portfolio */}
          <Card className="p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold">Crypto Portfolio</h2>
              <Badge variant="teal">{displayStats.crypto_asset}</Badge>
            </div>

            <div className="flex items-end gap-3 mb-4">
              <p className="text-3xl font-bold font-mono">{formatCrypto(displayStats.crypto_balance, displayStats.crypto_asset)}</p>
              <p className="text-sm text-dark/50 mb-1">≈ {formatCurrency(displayStats.estimated_value)}</p>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 h-10 bg-teal/10 text-teal rounded-lg text-sm font-medium hover:bg-teal/20 transition-colors">
                Invest More
              </button>
              <button className="flex-1 h-10 bg-coral/10 text-coral rounded-lg text-sm font-medium hover:bg-coral/20 transition-colors">
                Withdraw
              </button>
            </div>
          </Card>

          {/* Recent Investments */}
          <Card className="p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold">Recent Investments</h2>
              <button className="text-sm text-coral">See All</button>
            </div>

            <div className="space-y-3">
              {MOCK_INVESTMENTS.map((inv) => (
                <div key={inv.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-teal/10 flex items-center justify-center">
                      <ArrowUpRight className="h-5 w-5 text-teal" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{formatCurrency(inv.amount_usd)}</p>
                      <p className="text-xs text-dark/50">{inv.crypto_asset} • {inv.status}</p>
                    </div>
                  </div>
                  <p className="font-mono text-sm text-teal">+{formatCrypto(inv.crypto_amount, inv.crypto_asset)}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Monthly Savings Chart */}
          <Card className="p-4">
            <h2 className="font-semibold mb-4">This Month</h2>
            <div className="h-32 flex items-end gap-1">
              {[65, 45, 80, 55, 90, 70, 85].map((h, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-coral to-coral/50 rounded-t" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-dark/40">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}