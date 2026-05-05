# V4U / V for Unity — Documentatie

Dit is de werkmap met alle inhoudelijke en operationele documentatie voor het
V4U / V for Unity platform (`vforunity.be`).

Deze docs vormen de **bron van waarheid** waarop de website later gebouwd wordt.
Lees ze in de volgorde van de bestandsnamen — de prefixes (`00-`, `10-`, …)
geven de leesvolgorde.

---

## Voor wie

| Lezer | Wat lees je eerst |
|---|---|
| **Klant / opdrachtgever** | `05-scope-of-work.md` (commerciële afspraken) → `00-foundation.md` (visie + besluiten) → daarna de pijlers die voor jou belangrijk zijn |
| **Bouw-team** | `00-foundation.md` → `10-sitemap.md` → `20-design-system.md` → per pagina/pijler |
| **Copywriter** | `30-tone-and-copy.md` → `40-pages/*` → `50-pillars/*/copy.md` |
| **Nieuwe agent / nieuwe samenwerker** | Hier (README) → `05-scope-of-work.md` → `00-foundation.md` |

---

## Mappenstructuur

```
docs/v4u/
  README.md                       ← je leest het nu
  00-foundation.md                ← master: visie, besluiten, fasering
  05-scope-of-work.md             ← commercieel kader Fase 1 (€1.500 forfait, scope, vervolgwerk)
  10-sitemap.md                   ← URL-structuur fase A → B → C
  20-design-system.md             ← palette, typografie, componenten, tokens
  30-tone-and-copy.md             ← stem, do's en don'ts, microcopy-bibliotheek
  40-pages/                       ← één bestand per niet-pijler-pagina
    home.md
    over.md
    lidmaatschap.md
    contact.md
    faq.md
  50-pillars/                     ← één map per pijler, telkens 3 bestanden
    coaching/
      page.md                     ← wat de bezoeker ziet
      operations.md               ← hoe het achter de schermen werkt
      copy.md                     ← exacte teksten + microcopy
    shop/
    cashback/
    netwerk/
    events/
    tools/
  60-roadmap.md                   ← concrete sprints fase A → B → C
  90-tech-architecture.md         ← later, als de bouw start
  _klant-bevestiging/             ← ondertekende bevestigingsformulieren van klant per fase
    2026-05-05-foundation-en-coaching.md
```

> **Status nu:** `README.md`, `00-foundation.md`, `05-scope-of-work.md`,
> en het eerste klant-bevestigingsformulier bestaan.
> De andere bestanden worden één voor één uitgewerkt via mini-brainstorms.
> Volgorde van pijler-brainstorms: Coaching → Cashback → Webshop → Netwerk → Events → Tools.
>
> **Werkproces met de klant:** elke pijler-brainstorm levert eerst een
> klant-bevestigingsformulier op in `_klant-bevestiging/`. Pas na
> ingevuld terug-formulier worden de pijler-docs definitief geschreven.

---

## Conventies

- **Taal:** alle docs in het Nederlands (Vlaams-Nederlandse stem; geen Frans of Engels in fase A)
- **TBD-vlag:** elk besluit dat nog open is wordt expliciet `**TBD**` gemerkt, met korte motivatie wat erop wacht (klant-input, juridisch advies, etc.)
- **Frontmatter:** elk doc opent met een statusblok (datum, status, eigenaar)
- **Cross-references:** verwijzingen naar andere docs als `→ 20-design-system.md`
- **Geen prijzen of namen vastleggen** zonder bevestiging — gebruik TBD met context

---

## Werkproces

1. Een nieuwe pagina of pijler begint met een **mini-brainstorm** (één-vraag-tegelijk dialoog)
2. Bij goedkeuring van de outline → het bestand wordt geschreven
3. Self-review door de agent (placeholder-scan, contradictie-check)
4. Klant/eigenaar reviewt het bestand
5. Pas dan wordt het stukje opgenomen in de bouw-pipeline

Geen code wordt geschreven voordat de bijbehorende docs vaststaan.
