# MEGOO — Product definition

**Last updated:** 2026-04-30

---

## Executive summary

Megoo is a mobile ride-hailing platform combining the operational model of Uber with the price negotiation mechanics pioneered by inDrive. Passengers propose a fare for their trip; nearby drivers can accept, counter-offer, or decline — creating a market-driven price discovery mechanism that benefits both sides of the marketplace.

### Launch parameters (locked)

| Area | Decision |
|------|-----------|
| **Pilot market** | Sudan |
| **Currency** | **SDG** |
| **Payments** | **Stripe** only (cards; Connect for driver payouts — confirm Stripe account country and capabilities for your legal entity in Sudan) |
| **Languages (MVP)** | **English + Arabic** — **RTL** for Arabic from Sprint 1 |
| **Brand** | Primary: **Dark Sky** `#1E3A5F` · Text / contrast: **white** `#FFFFFF` |
| **Bundle / package IDs** | Rider: `io.megoo.rider` · Driver: `io.megoo.driver` · Admin web identity: `io.megoo.admin` |
| **Admin framework** | **Vite + React (TypeScript)** — internal tool, fast CI, no SSR requirement |

---

## 1. Vision, differentiation, and markets

### 1.1 Vision

To become the most driver-friendly ride-hailing platform in our launch markets by empowering drivers with full destination visibility and fare negotiation, while giving passengers transparent, fair pricing.

### 1.2 Core differentiators

- **Price negotiation engine** — passengers propose, drivers counter, both agree before ride starts
- **Driver destination preview** — drivers see full route before accepting (inDrive model)
- **Real-time bid board** — up to 5 live driver offers displayed to passenger simultaneously
- **90-second bid expiry** — creates urgency and keeps the marketplace liquid
- **Transparent 3% commission** — displayed to both parties, no hidden fees

### 1.3 Target markets

- **Phase 1:** Sudan — single pilot city (minimum 500 active drivers)
- **Phase 2:** 3 additional cities within 12 months post-launch
- **Primary user demographics:** urban commuters, gig economy drivers

---

## 2. Product overview

### 2.1 User roles

| Role | App | Key responsibilities |
|------|-----|----------------------|
| Passenger | Megoo Rider (iOS + Android) | Request rides, propose fares, review bids, pay |
| Driver | Megoo Driver (iOS + Android) | Go online, view/accept bids, navigate, earn |
| Admin | Megoo Admin (Web) | KYC approval, disputes, config, analytics |

### 2.2 Revenue model

- **Commission:** 3% of every completed ride fare
- **Surge multiplier:** 1.2x–2.5x during peak demand periods
- **Driver subscription:** optional monthly plan for priority matching
- **In-app advertising:** Phase 2 feature for local businesses

---

## 3. Product backlog — epics & features

The product backlog is organized into **six epics**. Each epic maps to a set of user stories with acceptance criteria, estimated story points, and sprint assignments.

### Epic 1 — Authentication & onboarding

| | |
|--|--|
| **Sprint** | 1–2 |
| **Priority** | Critical |

- Phone number registration with OTP verification (Twilio SMS)
- Social login: Google OAuth + Sign in with Apple
- Passenger profile: name, photo, home/work address
- Driver registration: personal info + vehicle info
- Driver document upload: license, vehicle registration, insurance certificate
- Document verification workflow — admin review + approve/reject with reasons
- Email notification on driver approval/rejection

### Epic 2 — Maps & ride request (Uber core)

| | |
|--|--|
| **Sprint** | 3–4 |
| **Priority** | Critical |

- Google Maps SDK integration with custom Megoo theme
- Pickup location pin (GPS auto-detect + manual override)
- Destination search with Google Places autocomplete
- Route preview with distance and estimated travel time
- System-suggested fare range based on distance + time + demand
- Real-time driver location display on passenger map
- Driver app: route navigation with Google Maps Turn-by-Turn
- Geofencing for service area enforcement

### Epic 3 — Price negotiation engine (core differentiator)

| | |
|--|--|
| **Sprint** | 5–6 |
| **Priority** | Critical |

This is the most technically complex and commercially important feature in Megoo. The negotiation flow must be real-time, low-latency, and fault-tolerant.

**Negotiation flow**

1. Passenger submits ride request with a proposed price (system shows suggested range)
2. Negotiation service broadcasts the offer to all drivers within configured radius via Redis pub/sub
3. Driver app receives notification showing: pickup, destination, proposed fare, passenger rating
4. Driver can Accept (instantly confirmed), Counter-offer (propose different price), or Decline (removed from broadcast)
5. Counter-offer is pushed to passenger in real-time via WebSocket
6. Passenger can Accept counter, Reject and await other bids, or Re-broadcast with updated price
7. A 90-second timer runs from first broadcast; expired requests are automatically closed
8. Up to 5 simultaneous driver offers displayed in passenger bid board
9. On mutual agreement: ride is confirmed, both parties notified, driver navigation begins

### Epic 4 — Payments & wallet

| | |
|--|--|
| **Sprint** | 7–8 |
| **Priority** | High |

- Stripe integration for card payments (with 3D Secure)
- Cash payment flow with driver confirmation
- In-app wallet: top up via card, spend on rides
- Promo code system with admin-configurable discounts
- Referral program: credit on first referred ride
- Driver earnings dashboard: daily, weekly, monthly views
- Automated weekly payout to driver bank account via Stripe Connect
- Trip receipts: itemized fare breakdown, commission display

### Epic 5 — Safety & communication

| | |
|--|--|
| **Sprint** | 9–10 |
| **Priority** | High |

- In-app chat between passenger and driver (masked, via socket rooms)
- Masked phone call via Twilio — neither party sees real number
- SOS emergency button — triggers alert to emergency contacts + platform ops
- Live trip sharing: shareable link shows real-time ride location
- Two-way star rating (1–5) with tag-based feedback
- Driver minimum rating threshold (4.0) for continued platform access
- Fraud detection hooks: unusual route deviation, rapid trip cancellations

### Epic 6 — Admin panel & analytics

| | |
|--|--|
| **Sprint** | 11–12 |
| **Priority** | Medium |

- Driver KYC approval queue with document viewer
- Trip dispute management: passenger/driver raise dispute, ops review
- Surge pricing configuration by zone, time, and demand threshold
- City zone management: define service areas and exclusion zones
- Promo management: create, activate, expire promo codes
- Revenue analytics: daily GMV, commission, active drivers, rides
- Real-time operations map: live driver positions and active trips
- User ban/suspend with reason and duration

_All six epics documented._

---

## 4. Agile development plan (Scrum)

### 4.1 Methodology overview

- **Framework:** Scrum
- **Sprint length:** 2 weeks
- **Total sprints:** 12 (6 months to MVP)
- **Tools:** Jira (backlog), GitHub (code + PR reviews), Figma (design), Confluence (docs)
- **Definition of Done:** code reviewed, tests passing, deployed to staging, QA signed off

### 4.2 Sprint plan

| Sprint | Theme | Period | Key deliverables |
|--------|-------|--------|------------------|
| 1 | Project setup & auth foundation | Weeks 1–2 | Repo, CI/CD, phone OTP, DB schema v1 |
| 2 | Onboarding & driver KYC | Weeks 3–4 | Passenger profile, driver docs upload, admin approval |
| 3 | Maps integration & ride request v1 | Weeks 5–6 | Google Maps SDK, pickup/drop pin, location stream |
| 4 | Matching engine & driver app | Weeks 7–8 | Geo-radius matching, driver app flows, WebSocket infra |
| 5 | Negotiation engine — core | Weeks 9–10 | Fare proposal UI, offer broadcast, accept/counter, bid timer |
| 6 | Negotiation — refinement | Weeks 11–12 | Bid board UI, re-broadcast, ride lifecycle events |
| 7 | Payments — Stripe + cash | Weeks 13–14 | Card payments, cash flow, wallet top-up |
| 8 | Driver earnings & promos | Weeks 15–16 | Payout automation, promo codes, referral credits |
| 9 | Safety & communication | Weeks 17–18 | SOS, in-app chat, trip sharing, rating system |
| 10 | Notifications & masked calls | Weeks 19–20 | Twilio masked calls, FCM push, SMS fallback |
| 11 | Admin panel & surge pricing | Weeks 21–22 | Admin dashboard, surge config, dispute management |
| 12 | QA, load testing & launch | Weeks 23–24 | Load testing, UAT, app store submission, go-live |

### 4.3 Agile ceremonies

| Ceremony | Frequency | Duration | Attendees |
|----------|-----------|----------|-----------|
| Sprint planning | Every 2 weeks (Monday) | 2–3 hours | Full team |
| Daily standup | Every day | 15 min | Dev team |
| Sprint review | Every 2 weeks (Friday) | 1 hour | Team + stakeholders |
| Retrospective | Every 2 weeks (Friday) | 45 min | Dev team |
| Backlog refinement | Weekly (mid-sprint) | 1 hour | PO + Tech Lead + SM |

---

## 5. Technology stack

### 5.1 Mobile applications

| Technology | Purpose | Rationale |
|------------|---------|-----------|
| React Native (Expo) | iOS + Android apps | Single codebase, fast delivery, OTA updates |
| Google Maps SDK | Live map, routing | Best-in-class geo accuracy, Places API |
| Socket.io client | Real-time events | Driver position, bids, ride status |
| Zustand / Redux | State management | Predictable state for complex ride flows |
| i18next + expo-localization | English + Arabic, RTL | Sprint 1 requirement; device locale + in-app toggle |

### 5.2 Backend services

| Technology | Purpose | Rationale |
|------------|---------|-----------|
| Node.js + Express | REST API core | Non-blocking I/O ideal for real-time apps |
| Socket.io server | WebSocket layer | Rooms, namespaces, auto-reconnect |
| Redis (pub/sub) | Driver locations, bid queue | Sub-millisecond latency for geo events |
| PostgreSQL + PostGIS | Primary database | Geo queries: find drivers within N km |
| AWS ECS (Docker) | Containerised hosting | Auto-scaling, managed deployments |

### 5.3 Third-party integrations

| Service | Used for | Fallback |
|---------|----------|----------|
| Stripe | Card charging, payouts (SDG); Connect for drivers | Cash payment flow |
| Twilio | OTP SMS, masked calls | Email OTP |
| Firebase Cloud Messaging | Push notifications | In-app polling |
| Google Maps Platform | Maps, routing, geocoding | OpenStreetMap (Phase 2) |
| AWS S3 | Driver document storage | Cloudflare R2 |
| Sentry | Error monitoring | CloudWatch logs |

### 5.4 Admin web application

| Technology | Purpose | Rationale |
|------------|---------|-----------|
| Vite + React (TypeScript) | Megoo Admin (internal) | Fast dev/build, SPA sufficient for KYC/disputes/analytics; English + Arabic with `dir=rtl` |

---

## 6. System architecture

### 6.1 Service inventory

| Service | Responsibility | Protocol | Database |
|---------|----------------|----------|----------|
| API Gateway | Auth, rate limiting, routing | HTTPS 443 | Redis (sessions) |
| Auth service | OTP, JWT issuing, refresh tokens | REST | PostgreSQL |
| Ride service | Request lifecycle, status machine | REST + Events | PostgreSQL |
| Negotiation service | Bid engine, offer/counter logic | REST + Events | Redis + PG |
| Location service | Driver position ingest, geo queries | WebSocket | Redis (geo) |
| Matching service | Geo-radius driver discovery | Internal gRPC | PostGIS |
| Payment service | Stripe webhooks, wallet, payouts | REST | PostgreSQL |
| Notification service | FCM push, SMS, email | Queue consumer | Redis queue |
| Chat service | In-ride messaging | WebSocket | Redis rooms |
| Admin service | KYC, disputes, surge config | REST (internal) | PostgreSQL |

### 6.2 Core database tables

| Table | Key columns |
|-------|-------------|
| users | id, phone, email, role (passenger\|driver\|admin), rating_avg, status, created_at |
| drivers | id, user_id, vehicle_make, vehicle_model, plate, license_url, kyc_status, is_online |
| rides | id, passenger_id, driver_id, pickup_lat/lng, dropoff_lat/lng, status, final_fare, distance_km, duration_min |
| bids | id, ride_id, driver_id, proposed_price, status (pending\|accepted\|rejected\|expired), created_at |
| payments | id, ride_id, amount, commission, method (card\|cash\|wallet), status, stripe_charge_id |
| wallets | id, user_id, balance, currency, updated_at |
| ratings | id, ride_id, rater_id, ratee_id, score (1–5), tags[], comment |
| promo_codes | id, code, discount_type, discount_value, max_uses, used_count, expires_at |

---

## 7. API contracts

### 7.1 REST endpoints

All endpoints require `Authorization: Bearer <JWT>` unless marked **(public)**.

**Base URL:** `https://api.megoo.app/v1`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/otp/send` | Send OTP to phone number **(public)** |
| POST | `/auth/otp/verify` | Verify OTP — returns JWT access + refresh token **(public)** |
| POST | `/rides` | Create ride request with pickup, dropoff, proposed fare |
| GET | `/rides/:id` | Get ride details, status, and matched driver info |
| PATCH | `/rides/:id/status` | Update ride status — driver only (`en_route`, `arrived`, `in_progress`, `completed`) |
| POST | `/rides/:id/bids` | Driver submits a bid or counter-offer for a ride request |
| GET | `/rides/:id/bids` | Passenger retrieves all active bids for their ride request |
| POST | `/rides/:id/bids/:bidId/accept` | Passenger accepts a specific driver bid — confirms ride |
| GET | `/drivers/nearby` | Get list of online drivers within radius of lat/lng |
| POST | `/payments/initiate` | Initiate payment for a completed ride |
| GET | `/wallet/balance` | Get authenticated user wallet balance |
| POST | `/ratings` | Submit star rating + tags after ride completion |
| POST | `/rides/:id/sos` | Trigger SOS alert — notifies emergency contacts + ops |

### 7.2 WebSocket events

| Event name | Direction | Payload summary |
|------------|-----------|-----------------|
| `driver:location` | Driver → Server | `{ driverId, lat, lng, heading, speed }` |
| `ride:bid_received` | Server → Passenger | `{ bidId, driverId, price, eta, driverRating }` |
| `ride:bid_broadcast` | Server → Drivers | `{ rideId, pickup, dropoff, proposedPrice, distance }` |
| `ride:status_update` | Server → Both | `{ rideId, status, timestamp }` |
| `chat:message` | Bidirectional | `{ rideId, senderId, text, ts }` |
| `ride:sos_triggered` | Server → Admin | `{ rideId, userId, lat, lng, timestamp }` |
| `bid:expired` | Server → Passenger | `{ rideId, reason: "no_driver_accepted" }` |

---

## 8. Team structure & roles

| Role | Headcount | Responsibilities |
|------|-----------|------------------|
| Tech Lead (You) | 1 | Architecture, code reviews, vendor contracts, milestone go/no-go |
| Product Owner | 1 | Backlog ownership, priorities, stakeholder liaison, sprint goals |
| Scrum Master | 1 | Ceremonies, blocker removal, velocity tracking, burndown |
| Backend Engineers | 2–3 | Node.js APIs, WebSocket, PostgreSQL, Redis, payment integrations |
| Mobile Engineers | 2 | React Native: passenger app + driver app, maps, real-time UX |
| DevOps / Cloud | 1 | AWS setup, Docker, CI/CD pipeline, monitoring and alerting |
| UX Designer | 1 | Figma designs and prototypes, design system, works 1 sprint ahead |
| QA Engineer | 1 | Test plans, automated API tests (Jest), manual mobile testing, UAT |

---

## 9. Risk register

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Real-time latency issues in bid broadcast | Medium | High | Redis pub/sub + load test at Sprint 5 |
| Driver supply insufficient at launch | High | High | Pre-launch driver onboarding campaign, incentive bonus |
| Payment gateway failure | Low | High | Cash fallback always enabled, Stripe webhook retries |
| KYC processing bottleneck | Medium | Medium | Automated document checks + manual review queue |
| Map SDK cost overrun | Medium | Medium | Set billing alerts, cache geocoding results aggressively |
| App store rejection | Low | Medium | Early TestFlight/Play beta submission in Sprint 10 |

---

## 10. Immediate next steps

1. Finalize tech stack decisions and lock vendor contracts (Stripe, Twilio, Google Maps)
2. Set up GitHub organization, Jira project, and Confluence workspace
3. Hire or assign: 2 backend engineers, 2 mobile engineers, 1 UX designer
4. UX: begin wireframes for passenger onboarding and ride request flow
5. DevOps: provision AWS environment (VPC, RDS, ElastiCache, ECS cluster)
6. Sprint 1 planning session: break down epics into stories with story points
7. Establish Definition of Done and branching strategy (GitFlow)

---

## Next (to be added)

_Further sections (legal, compliance, operations runbooks, etc.) or refinements will be appended as provided._
