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

- `artifacts/api-server` — scaffold (no V4U routes yet)
- `artifacts/mockup-sandbox` — canvas + V4U Platform v6 mockup at `src/components/mockups/v4u-platform/V4UPlatform.tsx`
- `artifacts/v4u-bevestiging` — Dutch client confirmation form (react-vite, no backend, localStorage-only). All 27 questions from `docs/v4u/_klant-bevestiging/2026-05-05-foundation-en-coaching.md`. Routes: `/`, `/formulier`, `/overzicht`. Three submit actions on `/overzicht`: print-to-PDF, copy markdown to clipboard, mailto.

### Brand tokens (V4U)

- Bone `#F6F1E8`, Ink `#0E1014`, Sage `#3F5E50`, Tangerine `#E8763C`
- Type: Instrument Serif (display) · Geist (body) · JetBrains Mono (eyebrows)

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
