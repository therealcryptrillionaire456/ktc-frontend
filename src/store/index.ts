import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api, setTokens, clearTokens, type User } from "@/lib/api";

// Types
export interface User {
  id: string;
  username: string;
  display_name?: string;
  email: string;
  avatar?: string;
  bio?: string;
  wallet_address?: string;
  total_savings: number;
  total_invested: number;
  followers_count: number;
  following_count: number;
}

export interface Post {
  id: string;
  user: User;
  images: string[];
  caption: string;
  original_price: number;
  saved_price: number;
  savings: number;
  crypto_earned: number;
  store_name: string;
  location?: string;
  likes: number;
  comments: number;
  saves: number;
  is_liked: boolean;
  is_saved: boolean;
  created_at: string;
}

export interface SavingsTransaction {
  id: string;
  amount_usd: number;
  crypto_asset: string;
  crypto_amount: number;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
}

// Auth Store
interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    email: string;
    password: string;
    display_name?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  loadUser: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const res = await api.auth.login({ email, password });
          setTokens(res.access_token, res.refresh_token);
          set({
            user: res.user,
            token: res.access_token,
            refreshToken: res.refresh_token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (err) {
          const msg = err instanceof Error ? err.message : "Login failed";
          set({ error: msg, isLoading: false });
          throw err;
        }
      },

      register: async ({ email, password, display_name }) => {
        set({ isLoading: true, error: null });
        try {
          const res = await api.auth.register({ email, password, display_name });
          setTokens(res.access_token, res.refresh_token);
          set({
            user: res.user,
            token: res.access_token,
            refreshToken: res.refresh_token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (err) {
          const msg = err instanceof Error ? err.message : "Registration failed";
          set({ error: msg, isLoading: false });
          throw err;
        }
      },

      logout: async () => {
        try {
          await api.auth.logout();
        } catch {
          // Ignore logout errors — clear local state anyway
        }
        clearTokens();
        set({ user: null, token: null, refreshToken: null, isAuthenticated: false });
      },

      loadUser: async () => {
        const { refreshToken } = get();
        if (!refreshToken) return;
        try {
          const user = await api.auth.me();
          set({ user, isAuthenticated: true });
        } catch {
          clearTokens();
          set({ user: null, isAuthenticated: false });
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "ktc-auth",
      partialize: (state) => ({
        refreshToken: state.refreshToken,
        user: state.user,
      }),
    }
  )
);

// Feed Store
interface FeedState {
  posts: Post[];
  isLoading: boolean;
  hasMore: boolean;
  setPosts: (posts: Post[]) => void;
  addPost: (post: Post) => void;
  likePost: (postId: string) => void;
  savePost: (postId: string) => void;
  setLoading: (loading: boolean) => void;
  setHasMore: (hasMore: boolean) => void;
}

export const useFeedStore = create<FeedState>()((set) => ({
  posts: [],
  isLoading: false,
  hasMore: true,
  setPosts: (posts) => set({ posts }),
  addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
  likePost: (postId) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId
          ? { ...p, is_liked: !p.is_liked, likes: p.is_liked ? p.likes - 1 : p.likes + 1 }
          : p
      ),
    })),
  savePost: (postId) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId ? { ...p, is_saved: !p.is_saved, saves: p.is_saved ? p.saves - 1 : p.saves + 1 } : p
      ),
    })),
  setLoading: (isLoading) => set({ isLoading }),
  setHasMore: (hasMore) => set({ hasMore }),
}));

// Savings Store
interface SavingsState {
  totalSavings: number;
  totalInvested: number;
  cryptoBalance: number;
  cryptoAsset: string;
  transactions: SavingsTransaction[];
  recentInvestments: SavingsTransaction[];
  setTotalSavings: (amount: number) => void;
  setTotalInvested: (amount: number) => void;
  addInvestment: (tx: SavingsTransaction) => void;
  loadFromStats: (stats: { total_savings: number; total_invested: number; crypto_balance: number; crypto_asset: string }) => void;
}

export const useSavingsStore = create<SavingsState>()((set) => ({
  totalSavings: 0,
  totalInvested: 0,
  cryptoBalance: 0,
  cryptoAsset: 'SOL',
  transactions: [],
  recentInvestments: [],
  setTotalSavings: (totalSavings) => set({ totalSavings }),
  setTotalInvested: (totalInvested) => set({ totalInvested }),
  addInvestment: (tx) =>
    set((state) => ({
      transactions: [tx, ...state.transactions],
      recentInvestments: [tx, ...state.recentInvestments].slice(0, 10),
    })),
  loadFromStats: (stats) =>
    set({
      totalSavings: stats.total_savings,
      totalInvested: stats.total_invested,
      cryptoBalance: stats.crypto_balance,
      cryptoAsset: stats.crypto_asset,
    }),
}));