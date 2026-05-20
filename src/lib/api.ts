const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8765';

export interface ReceiptItem {
  name: string;
  brand?: string;
  quantity: number;
  price: number;
  unit_price: number;
}

export interface ReceiptResult {
  status: 'success' | 'error';
  receipt_id: string;
  items: ReceiptItem[];
  total: number;
  item_count: number;
  message: string;
}

export interface PriceComparison {
  item_name: string;
  current_price: number;
  cheaper_price: number;
  store: string;
  savings: number;
  distance_miles: number;
}

export interface PriceComparisonResult {
  status: 'success' | 'error';
  comparisons: PriceComparison[];
  total_potential_savings: number;
  comparison_count: number;
}

export interface InvestmentResult {
  status: string;
  investment_id: string;
  amount_usd: number;
  crypto_asset: string;
  queue_paths?: string[];
  review_required?: boolean;
}

export interface UserStats {
  status: 'success' | 'error';
  user_id: string;
  stats: {
    total_receipts: number;
    total_savings: number;
    total_invested: number;
    crypto_balance: number;
    crypto_asset: string;
    estimated_value: number;
    last_investment: string;
  };
}

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  return res.json();
}

export const api = {
  health: () => fetchAPI<{ status: string; timestamp: string }>('/health'),

  processReceipt: (data: { user_id: string; store_name: string; receipt_image?: string }) =>
    fetchAPI<ReceiptResult>('/api/receipts/process', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  comparePrices: (data: { user_id: string; items: { name: string; price: number }[]; location?: { zipcode: string } }) =>
    fetchAPI<PriceComparisonResult>('/api/prices/compare', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  createInvestment: (data: { user_id: string; amount: number; receipt_id?: string; asset?: string }) =>
    fetchAPI<{ status: string; message: string; routing: InvestmentResult }>('/api/investments/create', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getUserStats: (userId: string) =>
    fetchAPI<UserStats>(`/api/users/${userId}/stats`),

  getAgentHealth: () =>
    fetchAPI<{ status: string; agent_id: string; capabilities: string[] }>('/api/agent/health'),
};