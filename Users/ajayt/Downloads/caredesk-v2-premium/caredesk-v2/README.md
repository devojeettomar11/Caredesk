# CareDesk v2 — Premium Complaint Management Frontend

## Design System
- **Aesthetic**: "Luminous Dark" — deep space navy with aurora glow effects
- **Fonts**: Instrument Serif (display) + Plus Jakarta Sans (body)
- **Colors**: Indigo/Violet primary, Cyan secondary, status-coded pills
- **Effects**: Glassmorphism cards, aurora background orbs, smooth micro-interactions

## Quick Start
```bash
npm install
npm start   # → http://localhost:3000
```

## Change API URL
Edit `src/services/api.js` → `BASE_URL`

## Pages
| Route | Auth | Description |
|-------|------|-------------|
| `/` | Public | 2-step complaint submission |
| `/login` | Public | Handler sign-in / register |
| `/dashboard` | ✅ | Stats + activity + alerts |
| `/complaints` | ✅ | Table/Card view + filters + timeline |

## Features
- **2-step complaint form** with department selector grid + priority picker
- **Collapsible sidebar** navigation with handler profile
- **Dashboard** with status bar chart, department breakdown, urgent alerts panel
- **Complaints table** with filter chips, search, table/cards toggle
- **Pickup flow** — one-click self-assign for open complaints
- **Update modal** — status picker grid + resolution notes
- **Timeline modal** — full audit log with action icons + status transitions
