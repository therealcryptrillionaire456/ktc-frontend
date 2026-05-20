# KTC Frontend — Keep the Change

**Instagram's Crypto Twin** — A social shopping platform where grocery savings automatically invest into cryptocurrency.

## Quick Start

```bash
cd ktc-frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State**: Zustand + React Query
- **Icons**: Lucide React

## Design System

**Colors:**
- Coral: `#FF6B6B`
- Yellow: `#FFD166`
- Teal: `#06D6A0`
- Blue: `#118AB2`
- Dark: `#212529`
- Light: `#F8F9FA`

**Fonts:** Inter (UI), Space Mono (numbers/crypto)

## Project Structure

```
ktc-frontend/src/
├── app/
│   ├── (auth)/           # Auth pages: login, register, onboarding
│   ├── (main)/           # Protected main app
│   │   ├── feed/         # Social feed
│   │   ├── explore/      # Discover content
│   │   ├── scan/         # Receipt scanner
│   │   ├── dashboard/    # Savings stats
│   │   ├── notifications/# Notifications
│   │   └── profile/      # User profile
│   ├── layout.tsx        # Root layout
│   └── providers.tsx     # React Query provider
├── components/
│   └── ui/               # Reusable UI components
├── lib/
│   ├── api.ts            # Backend API client
│   └── utils.ts          # Utilities (cn, formatCurrency, etc.)
└── store/
    └── index.ts          # Zustand stores (auth, feed, savings)
```

## Routes

| Path | Description |
|------|-------------|
| `/` | Redirects to `/feed` |
| `/login` | Sign in / Sign up |
| `/register` | Account creation |
| `/onboarding` | 3-step onboarding wizard |
| `/feed` | Social shopping feed with stories |
| `/explore` | Discover trending content |
| `/scan` | Receipt scanner |
| `/dashboard` | Savings stats and portfolio |
| `/notifications` | Activity notifications |
| `/profile` | User profile with posts grid |

## Backend Integration

The frontend connects to the KTC backend API at `http://localhost:8765`:

```bash
# Start backend (from repo root)
cd simp/organs/ktc
python start_ktc.py
```

**API Endpoints:**
- `GET /health` — System health
- `POST /api/receipts/process` — Process receipt
- `POST /api/prices/compare` — Compare prices
- `POST /api/investments/create` — Create investment
- `GET /api/users/{id}/stats` — User statistics

## Features

### Implemented
- [x] Design system with KTC color palette
- [x] Bottom tab navigation (mobile) / Top nav (desktop)
- [x] Social feed with stories carousel
- [x] Post cards with likes, comments, saves
- [x] Receipt scanner with mock processing
- [x] Savings dashboard with stats
- [x] User profile with posts grid
- [x] Explore page with trending/suggested
- [x] Onboarding wizard
- [x] Login/Register pages
- [x] Notification page

### Todo
- [ ] Real receipt OCR integration
- [ ] Wallet connection (Phantom/MetaMask)
- [ ] Real-time updates via WebSocket
- [ ] Backend auth integration
- [ ] Social interactions (follow, comment)
- [ ] Push notifications

## Development

```bash
# Lint
npm run lint

# Build for production
npm run build

# Start production server
npm run start
```

## Architecture Notes

- Server Components for layout/metadata
- Client Components for interactivity (marked with 'use client')
- React Query for server state management
- Zustand for client state (auth, feed, savings)
- API calls to backend use fetch with typed responses