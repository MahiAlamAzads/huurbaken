# Huurbaken — Direct Buyer of Rented Properties in Germany

A complete bilingual (**Dutch & English**) web application and lead-capture backend for **Huurbaken Immobilien GmbH**, a fictional German company that purchases rented homes, apartments, and multi-family buildings directly from their owners.

> **Disclaimer**: All company details, case studies, team profiles, metrics, and sample reference numbers (`HB-2026-1042`, `HB-2026-1089`) are fictional test data created for demonstration purposes.

---

## Live Links

- **Live Website (Next.js)**: https://huurbaken-rust.vercel.app (Dutch: `/nl`, English: `/en`, Brand Assets: `/en/brand`)
- **Live Backend API (NestJS)**: https://huurbaken-api-nu.vercel.app/api/v1/health
- **GitHub Repository**: https://github.com/MahiAlamAzads/huurbaken

---

## Tech Stack

- **Frontend (`apps/web`)**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, **shadcn/ui** (`@base-ui/react`), Lucide icons
- **Typography**: **Google Sans**, **Google Sans Text**, and **Google Sans Code** via Google Fonts
- **Backend (`apps/api`)**: **NestJS 11**, Express 5, **PostgreSQL (`pg`)** with Supabase RLS schema (`apps/api/migrations/001_huurbaken_init.sql`), `helmet` security headers, IP rate-limiting, `scrypt` password hashing + HMAC-SHA256 stateless admin sessions, `class-validator` strict DTO validation, and a **Gemini 4 Hydrogen (`gemini-4-hydrogen`) + LangChain (`@langchain/google-genai`, `@langchain/core/tools`) tool-calling property agent**
- **Hosting**: Vercel (HTTPS for both Next.js frontend and NestJS serverless API)

---

## Brand Identity

All vector brand assets are located in [`/brand`](./brand) (with full guidelines in [`brand/BRAND_IDENTITY.md`](./brand/BRAND_IDENTITY.md)) and mirrored in `apps/web/public/brand/` (and live on `/nl/brand` & `/en/brand`):

### Logo Files (SVG + Favicon)
- `brand/huurbaken-logo-mark.svg` — Primary geometric gabled-building + brass beacon mark
- `brand/huurbaken-logo-full.svg` — Horizontal lockup for light backgrounds
- `brand/huurbaken-logo-full-dark.svg` — Horizontal lockup for dark backgrounds
- `brand/favicon.svg` — Favicon (also mounted at `apps/web/src/app/icon.svg`)

### Color Palette
| Role | Name | Hex |
| :--- | :--- | :--- |
| Primary Brand | Deep Pine | `#132A24` |
| Primary Hover | Deep Forest | `#1D3E35` |
| Brand Accent | Architectural Brass | `#B8864B` |
| Accent (On Dark) | Warm Ochre Brass | `#C99A5E` |
| Accent Tint | Sand Mist | `#F3ECE1` |
| Page Canvas | Warm Limestone | `#FAF8F4` |
| Surface / Card | Crisp Paper | `#FFFFFF` |
| Secondary Surface | Architectural Mist | `#F1EFE9` |
| Primary Text | Charcoal Ink | `#18201E` |
| Muted Text | Slate Stone | `#53605C` |
| Border | Hairline Travertine | `#E2DDD4` |
| Input Border | Accessible Stone | `#7A766E` |
| Success | Botanical Green | `#1E6B4B` |
| Destructive | Terracotta Crimson | `#B42318` |

### Fonts
- **Display & Headings**: `Google Sans` (500, 600, 700)
- **Body & UI**: `Google Sans Text` (400, 500, 700)
- **Reference Codes & Metrics**: `Google Sans Code` (400, 500, `tabular-nums`)

---

## Website Pages (Bilingual NL / EN)

Every page is available in both Dutch (`/nl/...`) and English (`/en/...`) with a persistent language switcher in the header that preserves the current route:

- `/nl` & `/en` — Home page (hero, metrics, 2-step property offer form, acquisition categories, 4-step process, direct-vs-broker comparison table, German regional coverage, illustrative stories, FAQ)
- `/nl/what-we-buy` & `/en/what-we-buy` — Acquisition profile & criteria table
- `/nl/process` & `/en/process` — Step-by-step sale timeline, German tenant protection (§ 566 BGB), document checklist
- `/nl/assistant` & `/en/assistant` — **AI House Finder & Property Advisor** (Gemini AI + LangChain tool calling, plus floating widget on all pages)
- `/nl/about` & `/en/about` — Company story, Düsseldorf headquarters, leadership desk profiles
- `/nl/contact` & `/en/contact` — Full property valuation form + live NestJS inquiry status lookup
- `/nl/brand` & `/en/brand` — Visual brand identity, color codes, Google Sans specimen, and downloadable SVGs
- `/nl/admin` & `/en/admin` — **Advanced Acquisition Admin Portal** (HMAC-authenticated dashboard with analytics, funnel visualization, Table + Kanban lead pipeline, slide-over deal underwriting drawer, live Gemini 4 Hydrogen AI underwriting briefs, CSV export, and live AI property catalog CRUD)

---

## NestJS API Endpoints

Base prefix: `/api/v1`

- `GET /api/v1/health` — Service health check
- `POST /api/v1/inquiries` — Validates and records a property owner inquiry, assigns a regional German acquisition desk, and returns a unique reference code (`HB-2026-XXXX`)
- `GET /api/v1/inquiries/:referenceCode` — Retrieves public review status for a reference code (pre-seeded test codes: `HB-2026-1042`, `HB-2026-1089`)
- `GET /api/v1/inquiries/stats` — Non-PII summary statistics
- `POST /api/v1/agent/chat` — Gemini AI (`gemini-4-hydrogen`) + LangChain tool-calling agent (`search_houses`, `get_house_details`, `estimate_property_offer`, `create_owner_inquiry`, `check_inquiry_status`)
- `GET /api/v1/agent/properties` — Filterable catalog of German rented homes & buildings (test data)
- `GET /api/v1/agent/status` — AI agent engine, model, and bound tools status
- `POST /api/v1/admin/login` — Scrypt + HMAC-SHA256 bearer token login (configured via `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `ADMIN_SECRET`)
- `GET /api/v1/admin/analytics` — Executive KPIs, pipeline funnel, regional desk breakdown, catalog metrics, and live agent telemetry
- `GET|PATCH|DELETE /api/v1/admin/inquiries` (+ `/export/csv` and `/:referenceCode/ai-brief`) — Full lead pipeline management & Gemini 4 Hydrogen underwriting memo generation
- `GET|POST|PATCH|DELETE /api/v1/admin/properties` — Live German property catalog CRUD synced directly with the AI House Finder

> **Production Environment Variables (`apps/api`)**: Set `DATABASE_URL`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `ADMIN_SECRET`, and `ALLOWED_ORIGINS` in Vercel Secrets / `.env`. SQL schema migration is located at `apps/api/migrations/001_huurbaken_init.sql`.

---

## Local Development

```bash
# Install dependencies
npm --prefix apps/api install
npm --prefix apps/web install

# Start NestJS API (http://localhost:4000/api/v1)
npm run dev:api

# Start Next.js Frontend (http://localhost:3000)
npm run dev:web

# Build & test everything
npm run build
npm run test:api
npm run lint:web
```

---

## Photo Attribution

Architectural photographs sourced under Creative Commons (CC-BY) via Openverse / Flickr:
- `residential-brick.jpg` — *Vestersøhus* by seier+seier (CC-BY)
- `boulevard-berlin.jpg` — *Karl-Marx-Allee (Berlin)* by dalbera (CC-BY)
- `hero-berlin.jpg` — *Quartier de Schützenstrasse (Berlin)* by dalbera (CC-BY)
- `berlin-housing.jpg` — *Onkel Toms Hütte (Berlin)* by seier+seier (CC-BY)
