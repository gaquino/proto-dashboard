# Proto — Merchant Dashboard

## Project Structure

```
Proto/
├── merchant-dashboard/          # React 19 frontend (Vite + Tailwind v4)
├── merchant-dashboard-api/      # Python FastAPI backend (Motor + MongoDB)
└── PRD.md                       # Product Requirements Document (keep updated)
```

## Quick Start

```bash
# MongoDB (Docker)
docker run -d -p 27017:27017 --name mongo mongo:7.0

# Backend
cd merchant-dashboard-api
source .venv/bin/activate
python -m app.seed              # Seed MongoDB
uvicorn app.main:app --reload   # http://localhost:8000

# Frontend
cd merchant-dashboard
npm install
npm run dev                     # http://localhost:5174
```

## Deployment (Heroku)

```bash
# Add remotes (after fresh clone)
git remote add heroku-api https://git.heroku.com/proto-dashboard-api.git
git remote add heroku-frontend https://git.heroku.com/proto-merchant-dashboard.git

# Deploy
git subtree push --prefix merchant-dashboard-api heroku-api master
git subtree push --prefix merchant-dashboard heroku-frontend master
```

- **Frontend**: https://proto-merchant-dashboard-d18df1d38944.herokuapp.com
- **Backend**: https://proto-dashboard-api-87ff28a05e8b.herokuapp.com

## Design Rules

- **Brand color**: Emerald/green (`emerald-500`, `emerald-600`, `emerald-700`). Never amber/orange for primary actions.
- **AI features**: Purple (`purple`, `purple-light`) for AI chat, bot icons, and insight cards.
- **Header**: `bg-emerald-700` with white text. Title: "Clover Insights".
- **Fonts**: DM Sans (body), Fraunces (display headings). Both via Google Fonts.
- **Gray palette**: Warm stone tones (overridden in `@theme`), not cold blue-grays.
- **Surface**: `#F2EFEB` (warm stone). Cards: white with `shadow-sm`.

## UX Principles

- **Billing uses bank account on file** — never credit card for app subscriptions.
- **Plan recommendation**: No live preview during questions. Build anticipation, reveal at the end.
- **Mobile modals**: Chat panel is collapsible on small screens (`hidden lg:flex` pattern). Form and chat toggle, never overlap.
- **Preview mode**: Dashboard tabs show greyed-out content until setup tasks are complete.
- **Smart Insights**: Live on Overview tab (not Operations). Each card shortcuts to AI Assistant.
- **Sunday is closed** in business hours.
- **Default tab**: Overview.
- **KPI bar**: 5 cards only — Gross Sales, Net Sales, Total Orders, Avg Order, Disputes.

## Tech Notes

- TypeScript strict mode — always run `npx tsc --noEmit` from `merchant-dashboard/` before deploying.
- Backend chat service: specific keyword matchers must come BEFORE generic ones (e.g., "online ordering" before "sales").
- Frontend API client: `src/api.ts` reads `VITE_API_URL` env var (build-time).
- Zustand store has `setupComplete` flag that controls preview mode globally.
- All task completion state is currently client-side only (localStorage/session — will persist to backend in Phase 4).
