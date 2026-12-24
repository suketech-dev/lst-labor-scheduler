# Store Labor Scheduling Tool (`lst-labor-scheduler`) — v6.0.0

Full-Stack Progressive Web App (PWA) for **Store Labor Scheduling**, supporting both **Laptop (`1280px–1440px+`)** and **Mobile (`360px–390px+`)** with **Cloud Sync** (Vercel Serverless API + Upstash Redis), **Offline-first `localStorage`**, and an optional **Google OR-Tools CP-SAT Smart Optimizer** microservice.

- **Repository**: `git@github.com:suketech-dev/lst-labor-scheduler.git` (`main`)
- **Current Version**: `v6.0.0` (`sw.js` cache: `lst-scheduler-v2-0-2`)

## Key Features

- **Daily Scheduler (Tab 1)**
  - Clickable 7-day Forecast strip (`Mon`–`Sun`) with two-way sync back to Tab 3 Forecast
  - Live KPI calculation (`VTI%`, `Target C.`, `IPLH`, `NC%`, `FA%`)
  - Balanced **2-column Shift Editor grid** on Laptop (`xl:grid-cols-2`) with collapsible cards, Undo/Redo grouped pill (`UNDO_LIMIT = 20`), and Sticky Coverage mini-bar (`safe-area-inset-bottom` aware)
  - Coverage & Gantt Timeline with aligned Peak header (`08:30–10:00`) and crisp EN labels (`FLR`, `NC`, `BRK`)
- **Weekly Roster (Tab 2)**
  - Supports **5 shift codes**: `OPEN (8h)`, `MID (8h)`, `CLOSE (8h)`, `PART (6h)`, `OFF`
  - Distinct WCAG 2.1 AA shift colors: `OPEN` `#0f766e`, `MID` `#b45309`, `CLOSE` `#3730a3`, `PART` `#64748b`
  - Automatic headcount, paid hours, overtime alert, and scenario save/load/delete
- **Forecast & NC% Budget (Tab 3)**
  - 7-day ADT/IPTs/IPLH target modeling with NC% budget progress bar and collapsible formula reference
- **Settings (Tab 4)**
  - Branch configuration, operating hours, peak blackout window, VTI tolerance, and backup/import/reset under the top `อื่นๆ` menu
- **Cloud Sync (`GET/PUT /api/state`)**
  - Upstash Redis REST API with optimistic locking (`409 Conflict`), optional `SYNC_SECRET` (`x-sync-key`), and graceful `localStorage` fallback
- **Smart Optimizer (`POST /api/optimize`)**
  - Proxies to Python FastAPI + **Google OR-Tools CP-SAT** microservice (`optimizer/`) when `OPTIMIZER_URL` is configured, or falls back to the built-in Node.js `heuristic-fallback` returning 3 options (`balanced`, `cost_save`, `floor_first`)

## Project Structure

```text
lst_labor_scheduler_webapp/
├── api/
│   ├── health.js           # GET /api/health (version, db mode, authRequired)
│   ├── state.js            # GET/PUT /api/state (Upstash Redis + optimistic lock)
│   └── optimize.js         # POST /api/optimize (OR-Tools proxy + heuristic fallback)
├── optimizer/
│   ├── Dockerfile          # Container build for FastAPI + OR-Tools service
│   ├── main.py             # FastAPI endpoints
│   ├── solver.py           # Google OR-Tools CP-SAT solver
│   ├── requirements.txt
│   └── test_solver.py
├── src/
│   ├── css/app.css         # Sage-Ivory design system & responsive safe-area styles
│   └── js/app.js           # Core scheduling logic, EN/TH shift labels, Cloud Sync, Optimizer UI
├── tests/
│   ├── core.test.js        # Formula, MID shift & UI sync assertions
│   └── api.test.js         # Serverless API tests (health, 503, 401, 400, PUT/GET, 409, optimize)
├── index.html
├── manifest.webmanifest
├── sw.js                   # Offline cache (lst-scheduler-v2-0-2, bypasses /api/*)
├── vercel.json
├── .env.example
├── .gitignore
├── CHANGELOG.md
└── package.json
```

## Core Formulas (Little Walk Rattanathibet)

- `VTI% = (C. Hrs. − Target C.) ÷ Target C. × 100`
- `IPLH (Actual) = (ADT × IPTs) ÷ (C. Hrs. + NC Hrs.)`
- `Target C. = round₀.₅((ADT × IPTs) ÷ IPLH target)`
- `NC% = NC Hrs. ÷ (C. Hrs. + NC Hrs.) × 100`
- `FA% = max(0, (1 − |Actual ADT − Forecast ADT| ÷ Actual ADT) × 100)`

## Environment Variables (Vercel)

See `.env.example` for reference:

| Variable | Required | Description |
| --- | --- | --- |
| `UPSTASH_REDIS_REST_URL` | Optional | Upstash Redis REST URL (also supports `KV_REST_API_URL`) |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Upstash Redis REST Token (also supports `KV_REST_API_TOKEN`) |
| `SYNC_SECRET` | Optional | Shared key checked via `x-sync-key` header |
| `OPTIMIZER_URL` | Optional | Deployed FastAPI OR-Tools microservice URL (defaults to `heuristic-fallback`) |
| `OPTIMIZER_SECRET` | Optional | Shared secret header for optimizer microservice |

## Vercel Setup (Upstash Redis)

1. Open your Vercel project (`lst-labor-scheduler`) → **Storage** → **Create Database** → **Upstash Redis**.
2. Confirm `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are populated in **Settings → Environment Variables**.
3. *(Optional)* Add `SYNC_SECRET` and **Redeploy**.
4. In the app, click the **Local / Cloud** pill in the top-right corner and enter matching `Store ID` and `Sync Key` across Laptop and Mobile.

## Commands

```bash
npm test      # Run tests/core.test.js and tests/api.test.js
npm run dev   # Run local Vercel dev server with /api/*
npm run deploy
```

## Updating From a Release Zip

```bash
ZIP=$(ls -t ~/Downloads/lst_labor_scheduler_webapp*.zip | head -n 1)
rm -rf /tmp/lst-upd && unzip -oq "$ZIP" -d /tmp/lst-upd
cp -R /tmp/lst-upd/lst_labor_scheduler_webapp/. ~/Downloads/lst_labor_scheduler_webapp/
rm -rf /tmp/lst-upd
cd ~/Downloads/lst_labor_scheduler_webapp
npm test
git add -A && git commit -m "chore: update to latest release"
git push origin main
```

## Recent Releases

- **v6.0.0**: Added `MID (8h)` shift (`#b45309`) across Daily/Weekly/Gantt and standardized shift & timeline labels to EN (`OPEN`, `MID`, `CLOSE`, `PART`, `OFF`, `FLR`, `NC`, `BRK`).
- **v1.2.5**: Laptop proportion polish — 2-column Shift Editor grid (`xl:grid-cols-2`), aligned footer width, Sage-Ivory Weekly/Forecast headers, consistent `.easy-input` radius.
- **v1.2.4**: Restored modular `index.html`, added `.gitignore`, removed `optimizer/__pycache__/`.
- **v1.2.3**: Mobile/tablet safe-area & sticky bar clearance, `max-w-[1440px]` alignment, balanced 5th KPI (`col-span-2 lg:col-span-1`), circular mobile Cloud Sync button.
- **v1.2.2**: Grouped Undo/Redo pill with divider and Lucide `undo-2`/`redo-2` icons.
- **v1.2.1**: Aligned Gantt Peak header cells and shortened timeline tooltip.
- **v1.2.0**: Added Google OR-Tools CP-SAT microservice & `/api/optimize` heuristic fallback.
- **v1.1.0**: Added Cloud Sync (`/api/health`, `/api/state`) with Upstash Redis.
