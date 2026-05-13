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
- `artifacts/v4u-platform` — V6 platform mockup als echte website (`/`). Alle 9 CTA-knoppen linken naar `/v4u-bevestiging/` zodat de klant via één hand-off het formulier opent.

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

### Theme exploration (canvas + productie)

Klant heeft Azure gekozen als richting. V4U Platform bestaat nu in 4 blauw-varianten (Azure = default, plus 3 nieuwe blauwere richtingen geïnspireerd op cosmic/neon-referentiebeeld):
- `V4UAzure.tsx` — **DEFAULT**. Helder & kalm met blauwe accenten: cream + midnight navy + cobalt blue, Instrument Serif, pill-knoppen. Prefix `v4ua-`.
- `V4UCosmos.tsx` — Diepe cosmische nacht: deep indigo bg (#0A0E2E) + electric cyan (#4FC3FF) + violet (#7B4FFF) glow + neon-oranje accent. Fixed cosmic-bg radial gradients + twinkling starfield overlay. Prefix `v4uco-`.
- `V4UAurora.tsx` — Lichte ijsblauwe gradient (cream → ice blue → sky blue) met aurora-radial-washes (lavender, cobalt, cyan). Cobalt accent (#2E5BE6) + soft sky tint (#A8C0FF). Prefix `v4urau-`.
- `V4UNocturne.tsx` — Mid-navy bg (#0E1B3A) met cobalt mesh-glow (cobalt + cyan + violet radial blobs) + subtiele grid-overlay met radial mask. Cobalt (#4D8FFF) + cyan (#00D4FF) accents. Prefix `v4un-`.

Alle vier self-contained (CSS via `useEffect`, unieke class-prefixes, unieke keyframe-namen en SVG-IDs) — collision-free. Cosmos en Nocturne gebruiken semantic ink/bone-swap zodat dark mode werkt zonder elke inline style te herschrijven: `ink` wordt licht (text + "inverted" sectie-bg dat als licht editorial-paneel verschijnt op de donkere page).

Twee plekken waar ze leven:
1. **Canvas** — `artifacts/mockup-sandbox/src/components/mockups/v4u-platform/V4U*.tsx` (oude varianten staan hier nog voor referentie; werkbaar maar niet meer in productie).
2. **Productie** — `artifacts/v4u-platform/src/components/V4U*.tsx` (alle 4 wonen in 1 artifact, `App.tsx` rendert de juiste op basis van `?theme=` query param). `BEVESTIGING_URL = '/v4u-bevestiging/'` constant + alle CTA-`<button>`s zijn `<a href={BEVESTIGING_URL}>` in alle 4 productie-varianten. `ThemeSwitcher.tsx` is een floating widget rechtsonder met 4 swatches die `?theme=` zet via `window.location.href`.

Hand-off-URLs:
- Default (Azure): `/`
- Cosmos: `/?theme=cosmos`
- Aurora: `/?theme=aurora`
- Nocturne: `/?theme=nocturne`

Wanneer klant uiteindelijk kiest tussen deze 4: maak gekozen variant default in `App.tsx` (verwijder switcher + 3 andere imports + bestanden).

### V4U docs

- `docs/v4u/README.md` — index
- `docs/v4u/00-foundation.md` — fundament-decisions
- `docs/v4u/_klant-bevestiging/` — confirmation forms (markdown source for the bevestiging artifact)

### Open TBDs (waiting on client confirmation form before building further)

T1 tier-prijzen+namen · T2 cashback-mechaniek · T3 coaching-trajecten · T4 launch-data · T5 KBO-vorm · T6 KBO-traiteur · T7 archetype-namen · T8 Shopify · T9 cashback-handmatig · T10 Stripe/Mollie · T11 ankerplek-locatie

### Werkvolgorde pijlers (na coaching)

Cashback → Webshop → Netwerk → Events → Tools

### Hard-gate

Pijler-content-docs (B/C-fasen) pas schrijven nadat de klant het bevestigingsformulier ingevuld heeft teruggestuurd.
