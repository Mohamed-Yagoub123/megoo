# Megoo

Ride-hailing with negotiated fares — **Megoo Rider**, **Megoo Driver**, **Megoo Admin**, and a **Node.js API** aligned with `EXECUTIVE_SUMMARY.md`.

## Locked launch parameters

| Topic | Decision |
|-------|-----------|
| Market | Sudan (pilot city) |
| Currency | **SDG** |
| Payments | **Stripe** only |
| Languages | **English + Arabic**, RTL when Arabic |
| Brand | Primary **#1E3A5F** (Dark Sky), text **white** on mobile shells |
| Bundle IDs | `io.megoo.rider`, `io.megoo.driver`; admin web identity **`io.megoo.admin`** |
| Admin UI | **Vite + React (TypeScript)** |

## Repo layout

| Path | Purpose |
|------|---------|
| `apps/rider` | Expo (React Native) — passenger app |
| `apps/driver` | Expo (React Native) — driver app |
| `apps/admin` | Vite + React — Megoo Admin (internal) |
| `services/api` | Express + Socket.IO — REST `/v1`, WebSocket |
| `infra/docker-compose.yml` | PostgreSQL + PostGIS, Redis |

## Prerequisites

- Node.js 20+
- Docker Desktop (optional, for Postgres + Redis)

## Commands

From repo root:

```bash
npm run compose:up      # Postgres + Redis
npm run dev:api         # API on http://localhost:3000
npm run dev:rider       # Expo — Rider (Welcome → auth or Skip → Ride / Trips / Profile)
npm run dev:driver      # Expo — Driver
npm run dev:admin       # Vite — Admin (usually http://localhost:5173)
```

**Mobile:** Rider and Driver use **English/Arabic** strings with an in-app language toggle. On native, switching Arabic/LTR triggers a short reload so **RTL** applies reliably.

**API:** `GET http://localhost:3000/health` · REST under `/v1`. Copy `services/api/.env.example` → `services/api/.env` when wiring Postgres/Redis and Stripe.

**Rider map (Google Maps):** In `apps/rider`, copy `.env.example` → `.env` and set `GOOGLE_MAPS_API_KEY` (enable **Maps SDK for Android** and **Maps SDK for iOS** in Google Cloud; restrict the key to your app ID / SHA-1). Restart Expo after changes. The map uses `app.config.js` to inject the key into native config — **a new dev build or `expo prebuild` + `expo run:android`** may be required for the key to apply; in **Expo Go** the map can still work for quick tests, but if tiles stay blank, use a **development build** with EAS. **Web** shows a short message (no `react-native-maps` on web).

## Production builds

### Megoo Rider / Driver (Expo — Android / iOS)

Cloud builds use **[EAS Build](https://docs.expo.dev/build/introduction/)** (free tier available; requires an [Expo account](https://expo.dev)).

**One-time setup (per app: `apps/rider` and `apps/driver`):**

1. Install nothing extra globally if you use `npx` (scripts below already call `eas-cli`).
2. Log in: `npx eas-cli@latest login`
3. Link the folder to an Expo project (creates `extra.eas.projectId` in `app.json`):
   ```bash
   cd apps/rider
   npx eas-cli@latest init
   ```
   Repeat for `apps/driver`.

**Android**

| Goal | Command (run inside `apps/rider` or `apps/driver`) |
|------|------------------------------------------------------|
| **Test APK** (share / sideload) | `npm run eas:android:preview` |
| **Play Store bundle (AAB)** | `npm run eas:android:production` |

EAS will prompt for **Android signing** the first time (you can let EAS manage a keystore).

**iOS** (needs Apple Developer Program + certificates; build on macOS not required — EAS builds in the cloud):

```bash
npm run eas:ios:production
```

Profiles live in each app’s **`eas.json`**: **`preview`** = internal **APK**, **`production`** = **AAB** (Android) / store-ready **iOS** build.

### Megoo Admin (web)

From repo root:

```bash
npm run build:admin
```

Output: `apps/admin/dist/` — deploy to any static host (S3, Cloudflare Pages, nginx, etc.).

### API (Node)

```bash
npm run build:api
```

Output: `services/api/dist/` — run with `node dist/index.js` after setting env vars.

## Documentation

Product vision, backlog, stack, architecture, API contracts, risks, and team plan live in **`EXECUTIVE_SUMMARY.md`**.
