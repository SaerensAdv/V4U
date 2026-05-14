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

- `artifacts/api-server` — Express API. Enkel `/api/healthz` momenteel. V4U-bevestiging routes zijn verwijderd samen met dat artifact (mei 2026).
- `artifacts/mockup-sandbox` — canvas voor design-experimenten. Bevat oude V4U thema-mockups onder `src/components/mockups/v4u-*/`. NB: `v4u-together` heeft een pre-existing framer-motion `Easing` typing-error; raakt productiecode niet.
- `artifacts/v4u-platform` — **Next.js 16 (App Router)** website op `/`. Single-page Aurora-thema. CTA-knoppen wijzen voorlopig naar `#` (placeholder; `BEVESTIGING_URL` constant bovenaan `app/V4UAurora.tsx`) — bevestigingsformulier-artifact is verwijderd.

### Database

Geen actieve V4U-tabellen. Het oude `bevestigingen` tabel kan nog in de Postgres-DB staan (niet automatisch geschoond bij artifact-delete). Schema-folder `lib/db/src/schema/` is leeg op een placeholder na.

### Brand tokens (V4U)

- Bone `#F6F1E8`, Ink `#0E1014`, Sage `#3F5E50`, Tangerine `#E8763C`
- Type: Instrument Serif (display) · Geist (body) · JetBrains Mono (eyebrows)

### Definitief thema: Aurora

Klant heeft **Aurora** gekozen als definitief V4U-thema. Andere thema-varianten (Azure, Cosmos, Nocturne) en de ThemeSwitcher zijn verwijderd uit productie. Lichte ijsblauwe gradient (cream → ice blue → sky blue) met aurora-radial-washes (lavender, cobalt, cyan). Cobalt accent (#2E5BE6) + soft sky tint (#A8C0FF). `BEVESTIGING_URL = '#'` placeholder constant in `app/_lib/tokens.ts` + alle CTA's zijn `<a href={BEVESTIGING_URL}>` (bevestigingsformulier-artifact bestaat momenteel niet).

### Fase 1 design-system refactor (mei 2026 — VOLTOOID)

Monolithische `app/V4UAurora.tsx` (1057 regels, `'use client'`, alle CSS in een geinjecteerde style-string) is opgesplitst:

- **`app/_lib/tokens.ts`** — `c` (kleurpalet), `ease` (cubic-bezier tuple), `BEVESTIGING_URL`.
- **`app/_lib/data.ts`** — alle data-arrays met TypeScript types: `navItems`, `ecoCards`, `shopCats`, `cashbackSteps`, `partnerRoles`, `events`, `roadmap`, `tiers`, `faqItems`, `footerCols`. Lucide-icoon-componenten worden meegegeven via `LucideIcon` type.
- **`app/globals.css`** — volledige Aurora-CSS (was injected `<style>` string), met hex-literals + `var(--font-display|body|mono)` voor typografie. Inclusief `.v4urau-shop-card:hover` class die de oude inline `onMouseEnter`/`onMouseLeave` vervangt → maakt PillarShop server-component-compatible.
- **`app/layout.tsx`** — `next/font/google` voor `Instrument_Serif`, `Inter`, `JetBrains_Mono` met `variable: '--font-display|body|mono'` op `<html>`. SEO `metadata` export blijft.
- **`app/_sections/`** — 17 sectiecomponenten: `Nav` (CLIENT — drawer-state, focus-trap, ESC, body-scroll-lock, `inert`), `Hero` (incl. inline `EcoRing` SVG), `Marquee`, `Filosofie`, `Ecosystem`, `Founder` (returnt `<>...divider...</>` fragment), `PillarCoaching`, `PillarShop`, `PillarMembers`, `PillarPartners`, `PillarEvents`, `PillarTools`, `Roadmap`, `Tiers`, `Faq`, `FinalCta`, `Footer`. Alle behalve Nav zijn server components.
- **`app/page.tsx`** — server-component composer die `<div className="v4urau">` + `<div className="v4urau-aurora-bg" />` + alle secties in volgorde rendert.

Resultaat: nul visuele change (4-viewport screenshot-vergelijking + architect code review PASS), `pnpm --filter @workspace/v4u-platform run typecheck` slaagt, snellere first-paint door server-rendered HTML voor 16/17 secties + `next/font` self-host (geen Google Fonts CDN-roundtrip).

**Navbar (mei 2026)**: editorial two-row → donkere mono-marquee bovenaan (utility + status meta), hoofdrij met gecentreerde V4U-wordmark + 3/3 symmetrische links + "Word lid" CTA absolute-anchored rechts. CSS-prefix `v4urau-ed-`. Alle links behalve "Lifestyle Coaching" hebben `data-soon="true"` met CSS-tooltip via `::before content: attr(data-tip)`; klik doet `preventDefault()`. Mockup-referentie: `artifacts/mockup-sandbox/src/components/mockups/v4u-nav/EditorialTwoRow.tsx`.

**Mobile (mei 2026 — Fase 0 quick patches)**: hamburger-trigger verschijnt <880px (vervangt verborgen nav-links). Slide-in drawer rechts met `useState` + body-scroll-lock + ESC + Tab/Shift+Tab focus-trap + `inert={!open}` + `aria-hidden`. Soon-items in drawer = niet-klikbare `<div aria-disabled="true">` met status-tag (geen `href="#"`). Hero-grid collapt naar 1-col <880px (`v4urau-hero-grid` class). Stats-grid <480px = 2+1 layout (`v4urau-stats-grid`). Top-pill verkort tekst <640px (verbergt "EEN PLATFORM IN OPBOUW" via `.v4urau-pill-text-long`). Hero padding gebruikt nu `clamp()`. Globale `prefers-reduced-motion` rule disable't ringen, marquees en drawer-transitions.

### Fase 2 responsive + a11y polish (mei 2026 — VOLTOOID)

Resterende mobile-breuken én accessibility-tekortkomingen aangepakt zonder visuele desktop-regressie:

- **Responsive utility-classes** in `globals.css`: `.v4urau-section` (clamp padding 72→120 / 20→32) vervangt overal `'120px 32px'`. `.v4urau-stack-2` (1fr 2fr), `.v4urau-stack-equal` (1fr 1fr), `.v4urau-stack-2-tight` (1fr 2fr met align-items center) — alle 3 collapsen <880px naar single-col met 48px gap. Vervangen in Filosofie, Founder, PillarMembers (waren rigide 2-col grids → tekst per woord wrappend op mobile).
- **Heading scale-classes**: `.v4urau-h2-xl|lg|md|sm` met `clamp(36→64 / 34→56 / 30→48 / 28→44)`. Vervangt `fontSize: 56-64` inline in alle 13 secties.
- **PillarEvents row**: `.v4urau-event-row` class (was `120px 1fr auto auto` rigide grid → overflow op mobile). Op <880px: `auto 1fr auto`, "spots" tag spant volle breedte met dashed top-border, arrow verborgen.
- **Marquee fluid**: track `font-size: clamp(20px, 4vw, 32px)` (was hard 32 → overflow op 375px).
- **Tiers**: featured tier `transform: translateY(-8px)` via `.v4urau-tier-featured` class, gereset naar `none` op mobile (anders misalignment in stack).
- **Skip-link**: `.v4urau-skip` (off-screen top:-100px → focus zichtbaar op top:12px) wijst naar `<main id="main" tabIndex={-1}>`. `<main>` toegevoegd aan `.v4urau > *` z-index regel om aurora-bg layering te bewaren.
- **Focus-visible global**: `.v4urau a/button/summary:focus-visible` krijgt `outline: 2px solid #2E5BE6 + offset 3px`.
- **Tap targets**: `.v4urau-btn`, `.v4urau-ed-burger`, `.v4urau-drawer-close`, `.v4urau-drawer-link` allemaal `min-height: 44px` (WCAG 2.5.5).
- **Reduced-motion uitgebreid**: voegt `.v4urau-btn` en `.v4urau-card` toe + reset `transform` op hover-states.
- **Body `overflow-x: hidden`** als veiligheidsnet + extra rule `<380px` die alle `auto-fit minmax(280-300px)` grids forceert naar 1fr (Ecosystem/PillarShop/PillarPartners/PillarTools/PillarCoaching cards).
- **Footer + FinalCta padding** ook geclamp't.

Resultaat: 4-viewport screenshot-vergelijking PASS (375px mobile + 1440px desktop), `pnpm --filter @workspace/v4u-platform run typecheck` PASS, architect code review PASS. Alle 17 secties responsive zonder layoutbreuk tussen 320px en 1440px+.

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

### Coaching intake (mei 2026 — LIVE, 3-staps wizard)

Modaal coaching-intake-formulier op de homepage, geopend vanaf de "Plan een kennismaking" CTA in pijler 01 (Coaching). **3-staps wizard** die altijd binnen viewport blijft (geen page-scroll): Stap 1 contact (naam/email/tel), Stap 2 focus-chips + situatie, Stap 3 doel + extra bericht + consent + verzenden. Step-pills bovenaan met active/done state, validatie per stap, ESC + click-outside + body scroll-lock + auto-focus eerste veld bij stap-overgang. `@media (max-height: 640px)` comprimeert padding/textareas voor korte laptop-schermen. `.v4urau-modal-body { overflow-y: auto }` is veiligheidsnet voor extreme content. Verzending via **Gmail-connector** (Replit integration `connection:conn_google-mail_…`) naar `info@vforunity.be` met `Reply-To` op de afzender.

**Connector debug-noot (mei 2026)**: als Gmail-OAuth tokens revoked raken EN het platform geeft "could not be assigned due to a temporary error" bij re-binden, kan een lingering oude connection-assignment de bind blokkeren. Direct de oude `conn_google-mail_…` deleten via `DELETE https://connectors.replit.com/api/v2/connection/<id>` (auth via `Replit-Authentication` header uit `@replit/connectors-sdk`'s `buildHeaders()`) ruimt het op, daarna werkt fresh OAuth + addIntegration normaal.

- `app/_lib/intake.ts` — Zod-schema (`intakeSchema`), `FOCUS_OPTIONS` (mentaal/fysiek/voeding/sport/slaap/longevity), `FORMAT_OPTIONS` (online/in-persoon/mix).
- `app/coaching-intake/route.ts` — POST handler op `/coaching-intake` (NIET `/api/...` — dat pad is geclaimd door de api-server artifact via shared proxy → 404). Bouwt RFC2822 multipart/alternative (HTML + plaintext), base64url-encodet en stuurt via `connectors.proxy('google-mail', '/gmail/v1/users/me/messages/send', …)`. Server-side validatie via `intakeSchema.safeParse`. Format hardcoded op "in persoon".
- `app/_components/IntakeProvider.tsx` — client provider met `useIntake()` hook. Modal: focus-trap (auto-focus eerste veld), ESC-sluit, body-scroll-lock, klik-buiten-om-te-sluiten, success-staat met CheckCircle. Velden: naam · e-mail · telefoon (opt) · 6 focus-chips multi-select · huidige situatie · doel · format select · extra bericht (opt) · consent.
- `app/_components/CoachingIntakeButton.tsx` — knop die `useIntake().open()` aanroept.
- `globals.css` — `.v4urau-modal-*`, `.v4urau-input/textarea/select`, `.v4urau-chip`, `.v4urau-consent`, `.v4urau-error`, `.v4urau-btn-ghost`.

Deps toegevoegd aan v4u-platform: `@replit/connectors-sdk` + `zod`. `BEVESTIGING_URL = '#'` blijft als placeholder voor de overige CTA's ("Word lid", etc.) tot membership-flow er is.

### Next.js cross-origin dev fix (mei 2026)

`next.config.mjs` `allowedDevOrigins` accepteerde alleen `*.replit.dev` (matcht single-segment). Replit dev-domeinen zijn multi-segment (`<id>-00-<id>.<region>.replit.dev`) → Next blokkeerde alle `/_next/*` resources cross-origin → **geen client hydration** → modals/clicks deden niets. Fix: `process.env.REPLIT_DOMAINS` (csv) injecteren in `allowedDevOrigins` plus `*.<region>.replit.dev` patronen voor alle Replit-clusters (riker/picard/kirk/janeway/sisko/archer). Dit raakt alleen dev — productie loopt via `next start`.

### SEO files (mei 2026 — LIVE)

- `app/sitemap.ts` — Next.js conventie, één entry naar `https://vforunity.be` (priority 1.0, weekly).
- `app/robots.ts` — `Allow: /`, verwijst naar `/sitemap.xml`, host op `https://vforunity.be`.

### Open TBDs (waiting on client confirmation form before building further)

T1 tier-prijzen+namen · T2 cashback-mechaniek · T3 coaching-trajecten · T4 launch-data · T5 KBO-vorm · T6 KBO-traiteur · T7 archetype-namen · T8 Shopify · T9 cashback-handmatig · T10 Stripe/Mollie · T11 ankerplek-locatie

### Designrichtlijn voor nieuwe pagina's

Voor toekomstige sub-pagina's (pijler-detail, manifest, founder, etc.) is **EditorialMagazine** als designtaal gekozen. Referentie: `artifacts/mockup-sandbox/src/components/mockups/v4u-hero/EditorialMagazine.tsx`. Kenmerken: massive Instrument Serif headlines (clamp 72→184px), asymmetrische 12-col grid, dropcap, magazine-masthead eyebrow ("Editie 01 — …"), italic pull-quote-thesis i.p.v. generieke subtitle, dunne horizontale rule + footnote-rij, ingehouden CTA-paar (1 outlined + 1 italic text-link met arrow), generous whitespace (140px+ vertical padding), cobalt italic accent op één sleutelwoord per kop. Aurora-gradient blijft consistent met de homepage. De huidige homepage-hero (V4UAurora.tsx) blijft ongewijzigd.

### Mobile horizontal-scroll (mei 2026 — VOLTOOID)

7 card-grid secties zijn op mobile (≤720px) omgezet naar snap-scrollende horizontale carousels via één unified utility-class `.v4urau-hscroll` in `globals.css`. Toegepast op: Ecosystem, PillarCoaching, PillarShop, PillarPartners, PillarTools, Tiers, Roadmap.

- CSS pattern: `display: flex !important; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;` + `> * { flex: 0 0 82%; max-width: 320px; scroll-snap-align: start; }`. Bleed `margin-right: -20px; padding-right: 20px;` zodat de volgende kaart rechts buiten de section-padding piept.
- Helper-class `.v4urau-hscroll-bare { background: transparent !important; border: 0 !important; }` neutraliseert de inline cream-stroke wrapper-bg op PillarShop's `v4urau-grid-3-tight` (die bg is een gap-divider effect dat alleen op desktop werkt).
- "← veeg →" hint via `.v4urau-hscroll-hint` boven elke carousel — alleen zichtbaar <720px.
- Tekst-zware secties (Hero, Filosofie, Founder, PillarMembers, PillarEvents, Faq, FinalCta) blijven verticaal — niet alle content past in een carousel-paradigma.
- Desktop ≥721px: nul visuele change (verified via 1440px screenshot).

### Werkvolgorde pijlers (na coaching)

Cashback → Webshop → Netwerk → Events → Tools

### Hard-gate

Pijler-content-docs (B/C-fasen) pas schrijven nadat de klant het bevestigingsformulier ingevuld heeft teruggestuurd.
