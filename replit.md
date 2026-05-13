# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## V4U Project (active)

Building V4U / V for Unity (vforunity.com) Dutch lifestyle coaching platform. User is in BRAINSTORMING phase per `.agents/skills/brainstorming/SKILL.md` — collecting per-page/per-pillar docs BEFORE building. Visual basis = mockup v6 (V4U Platform).

### Active artifacts

- `artifacts/api-server` — Express API. V4U routes mounted at `/api/v4u-bevestigingen` (POST publiek, GET list/by-id + DELETE admin-only via `X-Admin-Token` header → timing-safe vs `V4U_ADMIN_PASSWORD`).
- `artifacts/mockup-sandbox` — canvas + V4U Platform v6 mockup at `src/components/mockups/v4u-platform/V4UPlatform.tsx`. NB: `v4u-together` mockup heeft een preexisting framer-motion `Easing` typing-error; raakt productiecode niet.
- `artifacts/v4u-bevestiging` — Dutch client confirmation form (react-vite). 27 vragen uit `docs/v4u/_klant-bevestiging/2026-05-05-foundation-en-coaching.md`. Routes: `/`, `/formulier`, `/overzicht`, `/admin`. Op `/overzicht`: primaire knop **"Verstuur naar V4U"** (POST naar API → DB). Backups: print-to-PDF, copy markdown, mailto. Admin-pagina toont alle inzendingen met expand/delete/JSON-download.
- `artifacts/v4u-platform` — **Next.js 16 (App Router)** website op `/`. Single-page Aurora-thema. Alle CTA-knoppen linken naar `/v4u-bevestiging/`. Productie draait via `next start` (Node-service, port 25880); `/` wordt static-pre-rendered voor SEO. Klaar om later API routes / server components toe te voegen.

### Database

- `bevestigingen` tabel in `lib/db/src/schema/bevestigingen.ts` — id (serial), naam, functie, email, filledQuestions, totalQuestions, answers (jsonb), submittedAt.

### Klant hand-off (links)

1. Design preview met theme-switcher — `/` (v4u-platform)
   - Default (Current): `/`
   - Studio: `/?theme=studio`
   - Twilight: `/?theme=twilight`
   - Azure: `/?theme=azure`
   - Floating widget rechtsonder ("Thema: …") laat klant tussen 4 thema's wisselen op één URL.
2. Bevestigingsformulier — `/v4u-bevestiging/`
3. Founder admin — `/v4u-bevestiging/admin` (wachtwoord = `V4U_ADMIN_PASSWORD` secret)

### Brand tokens (V4U)

- Bone `#F6F1E8`, Ink `#0E1014`, Sage `#3F5E50`, Tangerine `#E8763C`
- Type: Instrument Serif (display) · Geist (body) · JetBrains Mono (eyebrows)

### Definitief thema: Aurora

Klant heeft **Aurora** gekozen als definitief V4U-thema. Andere thema-varianten (Azure, Cosmos, Nocturne) en de ThemeSwitcher zijn verwijderd uit productie. Productie-bestand: `artifacts/v4u-platform/app/V4UAurora.tsx` (`'use client'`, prefix `v4urau-`, self-contained CSS via `useEffect`). Lichte ijsblauwe gradient (cream → ice blue → sky blue) met aurora-radial-washes (lavender, cobalt, cyan). Cobalt accent (#2E5BE6) + soft sky tint (#A8C0FF). `BEVESTIGING_URL = '/v4u-bevestiging/'` constant + alle CTA's zijn `<a href={BEVESTIGING_URL}>`.

**Filosofie-sectie (mei 2026)**: `PhilosophySection` is een **horizontale scroll-snap carousel** met 3 panelen (V/4/Unity). Container = `overflow-x: auto` + `scroll-snap-type: x mandatory`, panelen = `flex: 0 0 100%` + `scroll-snap-align: center`. IntersectionObserver met `root = scroller` en `threshold [0.55, 0.75, 0.95]` updatet `active` op basis van welk paneel gecentreerd staat. Wheel-handler op de scroller converteert verticale `deltaY` → `scrollLeft` (mouse-only users kunnen tussen tabs scrollen); aan de horizontale rand laat hij page-scroll door zodat je niet vastzit. Tabs + progress-dots roepen `scrollToPanel(i)` aan → `scrollTo({left: i*clientWidth, behavior:'smooth'})`. Scrollbar verborgen via `::-webkit-scrollbar { display:none }`. Iframe-proof want de scroll gebeurt binnen de container, niet op de page. Geen aurora-blobs over de tekst — schone `c.bone` achtergrond. Big italic cobalt letter (V/4/Unity, 120-220px) per paneel naast meaning-eyebrow + body in Instrument Serif (22-32px). Sleutelwoord per body krijgt italic cobalt accent ("Eerlijkheid"/"fundament"/"Samen"). NB: eerdere pogingen met scroll-pinning (sticky + observer + wheel-jacking) en met auto-cycle (ScrollReveal-pattern) zijn verworpen — horizontale carousel is wat klant wilde.

**Navbar (mei 2026)**: editorial two-row → donkere mono-marquee bovenaan (utility + status meta), hoofdrij met gecentreerde V4U-wordmark + 3/3 symmetrische links + "Word lid" CTA absolute-anchored rechts. CSS-prefix `v4urau-ed-`. Alle links behalve "Lifestyle Coaching" hebben `data-soon="true"` met CSS-tooltip via `::before content: attr(data-tip)`; klik doet `preventDefault()`. Mobiel <880px: utility-strip hide, grid → flex (logo links / CTA rechts), links onder de hamburger-drempel verborgen (geen drawer voorlopig). Mockup-referentie: `artifacts/mockup-sandbox/src/components/mockups/v4u-nav/EditorialTwoRow.tsx`.

Op de canvas staan oude thema-varianten nog onder `artifacts/mockup-sandbox/src/components/mockups/v4u-platform/V4U*.tsx` puur voor historische referentie.

### Next.js 16 migratie (mei 2026)

V4U Platform artifact is gemigreerd van React+Vite naar **Next.js 16 (App Router, Turbopack, React 19)** ter voorbereiding op live-gang. Reden: SEO (server-rendered HTML) + ruimte voor toekomstige server-functionaliteit (API routes, auth, persoonlijke pagina's).

**Structuur** (`artifacts/v4u-platform/`):
- `app/layout.tsx` — root layout met SEO `metadata` export (title template, description, OpenGraph, Twitter card, robots, `lang="nl"`).
- `app/page.tsx` — server component die `<V4UAurora />` rendert.
- `app/V4UAurora.tsx` — client component (`'use client'`) met de hele landing page.
- `app/globals.css` — minimale reset.
- `next.config.mjs` — `allowedDevOrigins` top-level voor Replit dev-domeinen.
- `tsconfig.json` — Next.js standaard met `paths: { @/* }`.

**Build/serve** (`artifact.toml`):
- Dev: `next dev --hostname 0.0.0.0 --port $PORT`.
- Productie build: `next build` (pre-rendert `/` als static).
- Productie run: `next start --hostname 0.0.0.0 --port $PORT` (Node-service, port 25880).

**Verwijderd**: vite.config, src/, alle Radix/wouter/tanstack/tailwind/shadcn deps. Aurora gebruikt enkel `framer-motion` + `lucide-react` + Google Fonts via `@import` in injected style.

### V4U docs

- `docs/v4u/README.md` — index
- `docs/v4u/00-foundation.md` — fundament-decisions
- `docs/v4u/_klant-bevestiging/` — confirmation forms (markdown source for the bevestiging artifact)

### Open TBDs (waiting on client confirmation form before building further)

T1 tier-prijzen+namen · T2 cashback-mechaniek · T3 coaching-trajecten · T4 launch-data · T5 KBO-vorm · T6 KBO-traiteur · T7 archetype-namen · T8 Shopify · T9 cashback-handmatig · T10 Stripe/Mollie · T11 ankerplek-locatie

### Designrichtlijn voor nieuwe pagina's

Voor toekomstige sub-pagina's (pijler-detail, manifest, founder, etc.) is **EditorialMagazine** als designtaal gekozen. Referentie: `artifacts/mockup-sandbox/src/components/mockups/v4u-hero/EditorialMagazine.tsx`. Kenmerken: massive Instrument Serif headlines (clamp 72→184px), asymmetrische 12-col grid, dropcap, magazine-masthead eyebrow ("Editie 01 — …"), italic pull-quote-thesis i.p.v. generieke subtitle, dunne horizontale rule + footnote-rij, ingehouden CTA-paar (1 outlined + 1 italic text-link met arrow), generous whitespace (140px+ vertical padding), cobalt italic accent op één sleutelwoord per kop. Aurora-gradient blijft consistent met de homepage. De huidige homepage-hero (V4UAurora.tsx) blijft ongewijzigd.

### Werkvolgorde pijlers (na coaching)

Cashback → Webshop → Netwerk → Events → Tools

### Hard-gate

Pijler-content-docs (B/C-fasen) pas schrijven nadat de klant het bevestigingsformulier ingevuld heeft teruggestuurd.
