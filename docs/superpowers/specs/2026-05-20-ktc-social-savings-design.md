# KTC Social Savings App — Phase 1 Design Spec

**Date:** 2026-05-20
**Status:** Draft
**Scope:** Phase 1 — Auth + Real Feed

---

## 1. Concept & Vision

KTC is a social savings companion that turns financial discipline into a shared experience. It combines the viral mechanics of social feeds with smart receipt analysis and subtle gamification — helping users save by seeing what their friends are buying and getting real insights from receipt scans. The feel is **clean sci-fi minimalism**: Apple-inspired elegance with quiet tech confidence. Not flashy, not gamified-to-death — just quietly intelligent, like a smart friend who notices patterns you miss.

---

## 2. Visual Direction

### Aesthetic
Clean sci-fi minimalism. Dark mode primary. Glass-morphism surfaces, crisp typography, micro-animations that feel purposeful.

### Color Palette
| Role | Hex | Use |
|------|-----|-----|
| Background | `#0A0A0F` | Main dark bg |
| Surface | `#14141F` | Cards, panels |
| Surface-raised | `#1E1E2E` | Elevated cards |
| Border | `#2A2A3E` | Subtle dividers |
| Text primary | `#F0F0F5` | Main text |
| Text secondary | `#8888A0` | Muted text |
| Teal (positive) | `#06D6A0` | Savings, success, gains |
| Coral (alert) | `#FF6B6B` | Warnings, overspending |
| Yellow (secondary) | `#FFD166` | Highlights, badges |
| Purple (accent) | `#A78BFA` | Streaks, achievements |

### Typography
- **UI**: Inter (Google Fonts) — clean, modern, highly legible
- **Numbers/data**: Space Mono (Google Fonts) — monospace for financial figures, feels "systematic"
- **Scale**: 12px base, 1.25 ratio (12, 15, 19, 24, 30, 37)

### Motion
- Entrance: `opacity 0→1, translateY 8px→0`, 300ms ease-out, staggered 50ms
- Hover: scale 1.01, 150ms ease
- Loading: skeleton shimmer — subtle, not distracting
- No flashy animations. Every motion serves comprehension.

### Dark Mode Only (Phase 1)
No light mode in Phase 1. Dark is the brand.

---

## 3. Auth System

### Flow: Email + Wallet Hybrid
- **Primary identity**: Ethereum/Phantom wallet address (stored as `wallet_address`)
- **Recovery**: Email + password (bcrypt hashed, never stored plaintext)
- **Session**: JWT access token (15min) + httpOnly refresh cookie (7 days)
- **Registration**: email + password + optional wallet connect
- **Login**: email + password OR wallet signature verification

### JWT Structure
```json
{
  "sub": "user_uuid",
  "email": "user@example.com",
  "wallet_address": "0x...",
  "exp": 1718000000
}
```

### Route Protection
- `(auth)/*` — public (login, register, onboarding)
- `(main)/*` — requires valid JWT (middleware redirect to `/login`)
- Middleware: Next.js `middleware.ts` at project root

### Privacy Settings (Onboarding)
- Share purchases: opt-in toggle (default: off)
- Share savings goals: opt-in toggle (default: on)
- Profile visibility: public / friends only / private

---

## 4. Backend Architecture

### Stack
- **Runtime**: Python 3.10+, FastAPI
- **Port**: 8765 (configurable via `KTC_PORT`)
- **Database**: SQLite (`ktc.db`) — simple, portable, no setup
- **ORM**: SQLAlchemy with Alembic migrations
- **Auth**: python-jose (JWT), passlib (bcrypt)
- **SIMP Integration**: connects to SIMP broker at `http://localhost:5555`

### Start Command
```bash
cd "/Users/kaseymarcelle/Downloads/kashclaw (claude rebuild)"
python simp/organs/ktc/start_ktc.py
```

### API Routes
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Login, returns JWT |
| POST | `/api/auth/refresh` | Cookie | Refresh access token |
| GET | `/api/auth/me` | JWT | Current user profile |
| GET | `/api/feed` | JWT | Paginated social feed |
| POST | `/api/posts` | JWT | Create a post |
| POST | `/api/receipts/scan` | JWT | Submit receipt for OCR |
| GET | `/api/receipts` | JWT | User's receipt history |
| GET | `/api/savings/stats` | JWT | User's savings dashboard |
| PUT | `/api/settings/privacy` | JWT | Update privacy toggles |
| GET | `/api/users/{id}` | JWT | Public user profile |

### Database Schema (Phase 1)
```sql
users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE,
  password_hash TEXT,
  wallet_address TEXT UNIQUE,
  display_name TEXT,
  avatar_url TEXT,
  privacy_share_purchases INTEGER DEFAULT 0,
  privacy_share_goals INTEGER DEFAULT 1,
  privacy_profile TEXT DEFAULT 'friends',
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

posts (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users,
  type TEXT, -- 'purchase_intent' | 'receipt_share' | 'goal_share'
  content TEXT,
  metadata JSON, -- extra: amount, item_name, goal_target, etc.
  created_at TIMESTAMP
)

receipts (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users,
  image_url TEXT,
  items JSON, -- parsed line items
  total_amount REAL,
  merchant TEXT,
  scanned_at TIMESTAMP,
  ocr_provider TEXT -- 'tesseract' | 'openai'
)

savings_records (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users,
  amount REAL,
  receipt_id TEXT REFERENCES receipts,
  created_at TIMESTAMP
)
```

---

## 5. Frontend Architecture

### Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS 3.4 + custom design tokens
- **State**: Zustand (auth store, feed store, UI store) + React Query
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation

### Key Files to Implement/Modify
```
src/
├── middleware.ts              # NEW: JWT auth protection
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx    # MOD: real auth API call
│   │   └── register/page.tsx # MOD: real registration
│   └── (main)/
│       ├── feed/page.tsx     # MOD: real API feed data
│       └── dashboard/page.tsx # MOD: real savings stats
├── lib/
│   ├── api.ts                # MOD: add auth endpoints
│   └── utils.ts              # MOD: add Zod schemas
└── store/
    └── index.ts              # MOD: add JWT token management
```

### Tailwind Config Updates
```ts
colors: {
  background: '#0A0A0F',
  surface: '#14141F',
  'surface-raised': '#1E1E2E',
  border: '#2A2A3E',
  'text-primary': '#F0F0F5',
  'text-secondary': '#8888A0',
  teal: '#06D6A0',
  coral: '#FF6B6B',
  yellow: '#FFD166',
  purple: '#A78BFA',
}
```

### API Client Updates (src/lib/api.ts)
Add these endpoints:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `GET /api/auth/me`
- `GET /api/feed`
- `POST /api/posts`

### Auth Store Updates (src/store/index.ts)
```ts
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email, password) => Promise<void>;
  register: (data) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
}
```

---

## 6. Feed UI — Real Data

### Feed Post Types (from API)
1. **purchase_intent** — "I'm thinking of buying a Nintendo Switch, thoughts?"
2. **receipt_share** — "[Name] spent $47.23 at Target" (anonymized unless opted in)
3. **goal_share** — "I'm saving for a vacation. $800/$2000 so far!"

### Post Card Component Updates
- Remove `MOCK_POSTS` entirely
- Use React Query: `useQuery(['feed', page], () => api.getFeed(page))`
- Infinite scroll pagination with `useInfiniteQuery`
- Skeleton loading state per post card
- Pull-to-refresh on mobile

### Feed-Specific Gamification (Phase 1)
Achievement posts render as highlighted cards with purple left border:
- "streak_achieved" — 7/30/90 day savings streak
- "goal_milestone" — 25%/50%/75%/100% of savings goal
- "friend_leaderboard" — weekly top saver highlight

These are special post types rendered with `Badge` component, not full posts.

---

## 7. Error Handling

### API Failures
- Network error → Toast: "Connection error. Retrying..." + auto-retry 3x
- 401 → attempt token refresh → if fails, redirect to `/login`
- 403 → Toast: "You don't have access to this"
- 404 → graceful empty state (not crash)
- 500 → Toast: "Something went wrong. Try again."

### Form Validation
All forms use **Zod schemas** for client + server validation:
- `loginSchema`: email (valid format), password (min 8 chars)
- `registerSchema`: email, password (min 8, 1 upper, 1 number), display_name (2-30 chars)
- `postSchema`: content (1-500 chars), type (enum)

---

## 8. Phase 1 Implementation Order

1. **Start backend** — verify it runs, test health endpoint
2. **Auth backend** — implement `/api/auth/*` routes with JWT
3. **Next.js middleware** — protect `(main)/*` routes
4. **Login/register pages** — real API calls + Zod validation
5. **Auth store** — JWT storage, auto-refresh, logout
6. **Feed page** — real API, infinite scroll, skeletons
7. **Dashboard** — real savings stats from API
8. **Error boundaries** — wrap main routes in error boundaries
9. **Toast notifications** — global error/success toaster

**Out of scope for Phase 1:** Receipt OCR, wallet connect, SIMP broker, real-time SSE

---

## 9. Success Criteria

Phase 1 is complete when:
- [ ] User can register with email + password
- [ ] User can login and see their name in the nav
- [ ] User sees real feed data (not mock posts)
- [ ] Protected routes redirect to `/login` when unauthenticated
- [ ] Token auto-refreshes before expiry
- [ ] Logout clears state and redirects to `/login`
- [ ] All forms validate with Zod
- [ ] All API errors show toast notifications (not silent failures)
- [ ] No `MOCK_POSTS` or hardcoded auth in frontend