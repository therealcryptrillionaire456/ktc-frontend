const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8765";

// Types
export interface User {
  id: string;
  email: string;
  display_name: string;
  avatar_url?: string;
  bio?: string;
  created_at?: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: User;
}

export interface Post {
  id: string;
  user_id: string;
  type: "purchase_intent" | "receipt_share" | "goal_share";
  content: string;
  metadata: Record<string, unknown>;
  created_at: string;
  likes_count?: number;
  comments_count?: number;
  is_liked?: boolean;
  is_saved?: boolean;
  user?: User;
}

export interface FeedResponse {
  posts: Post[];
  page: number;
  has_more: boolean;
}

export interface SavingsStats {
  total_saved: number;
  total_invested: number;
  receipt_count: number;
  total_spent: number;
}

// Internal token storage (in-memory, not localStorage for security)
let accessToken: string | null = null;
let refreshToken: string | null = null;

export function setTokens(access: string, refresh: string) {
  accessToken = access;
  refreshToken = refresh;
}

export function clearTokens() {
  accessToken = null;
  refreshToken = null;
}

export function getAccessToken() {
  return accessToken;
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((options.headers as Record<string, string>) || {}),
  };

  if (accessToken) {
    headers["Authorization"] = `Bearer ${accessToken}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });

  if (res.status === 401 && refreshToken) {
    // Attempt refresh
    const refreshRes = await fetch(`${API_BASE}/api/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
    if (refreshRes.ok) {
      const data = await refreshRes.json();
      accessToken = data.access_token;
      headers["Authorization"] = `Bearer ${accessToken}`;
      // Retry original request
      const retryRes = await fetch(`${API_BASE}${path}`, { ...options, headers });
      if (!retryRes.ok) {
        throw new Error(`HTTP ${retryRes.status}`);
      }
      return retryRes.json();
    } else {
      clearTokens();
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
      throw new Error("Session expired");
    }
  }

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: "Request failed" }));
    throw new Error(error.error || `HTTP ${res.status}`);
  }

  return res.json();
}

// Auth
export const api = {
  auth: {
    register: (data: { email: string; password: string; display_name?: string }) =>
      request<AuthResponse>("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    login: (data: { email: string; password: string }) =>
      request<AuthResponse>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    me: () => request<User>("/api/auth/me"),

    refresh: () =>
      request<{ access_token: string }>("/api/auth/refresh", {
        method: "POST",
        body: JSON.stringify({ refresh_token: refreshToken }),
      }),

    logout: () =>
      request<{ message: string }>("/api/auth/logout", { method: "POST" }),
  },

  feed: {
    list: (page = 1) =>
      request<FeedResponse>(`/api/feed?page=${page}&limit=20`),

    createPost: (data: {
      type: string;
      content: string;
      metadata?: Record<string, unknown>;
    }) =>
      request<{ id: string; message: string }>("/api/posts", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    likePost: (postId: string) =>
      request<{ message: string }>(`/api/posts/${postId}/like`, {
        method: "POST",
      }),

    savePost: (postId: string) =>
      request<{ message: string }>(`/api/posts/${postId}/save`, {
        method: "POST",
      }),
  },

  savings: {
    stats: () => request<SavingsStats>("/api/savings/stats"),
  },
};