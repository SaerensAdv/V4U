# Membership & cashback-analyse V4U — Research Brief

**Datum**: 28 mei 2026
**Status**: scoping voltooid, klaar voor research-fase
**Deliverable**: rapport-PDF (NL, V4U editorial-thema) voor klant

## Aanleiding

Het V4U-fundament staat (zie `docs/v4u/00-foundation.md`): zes pijlers (coaching, shop, members, partners, events, tools) rond een editorial premium lifestyle-platform in België. Het **lidmaatschap zelf** — wat het kost, wie het is, wat je ervoor krijgt — en de **cashback-/punten-mechaniek** waar de pijlers omheen draaien zijn nog open. Dit rapport pakt beide samen aan, omdat ze elkaar mathematisch en strategisch bepalen.

## Scope

| Dimensie | Beslissing |
|---|---|
| Markt | België primair, EU + selectief VS voor benchmarks |
| Lidmaatschapsrol | Open onderzoeksvraag — rapport analyseert voordeur / premium-laag / hybride en beveelt aan |
| Prijsniveau | Open — simulatie test meerdere prijspunten (€59 → €299) |
| Cashback-mechaniek | Volledig in scope (currency-type, expiry, redemption, stacking) |
| Tijdshorizon | Strategische verkenning, geen vaste deadline |
| PDF-type | Volledig: markt + opties + mechaniek + simulatie + advies + roadmap |

## Centrale onderzoeksvragen

1. **Welke rol moet membership spelen** binnen V4U — voordeur, premium-laag of hybride?
2. **Welke lidmaatschapsarchetypes** bestaan in lifestyle/wellness/curated-retail, wat werkt en wat faalt?
3. **Welke cashback-/punten-mechaniek** past bij een editorial premium-merk met een commerce-component?
4. **Wat is een verdedigbaar prijspunt** voor V4U-membership in BE, gegeven concurrentie + perceived value?
5. **Hoe zien de unit-economics eruit** per combinatie van prijs × mechaniek × conversie?
6. **Aanbeveling + roadmap**: welk model lanceren, welke parameters, welke fases?

## Rode-vlag-onderwerpen (allemaal meenemen)

- **Punten-vs-cash psychologie**: waarom Thrive Market in cash uitkeert en de meeste loyalty-programs in punten — en wat dat doet met perceived value en breakage.
- **Stacking-risico**: cashback + member-discount + occasionele kortingsactie = marge-erosie buiten controle.
- **Renewal-cliff**: lifestyle-memberships hebben hogere churn dan retail-memberships; renewal-tactieken verschillen.
- **Belgisch consumentenrecht**: punten-/cashback-uitgifte = "geschenkbon-achtige" verbintenis, met implicaties voor T&C, balans-rapportering en verjaringstermijnen.
- **Cohort-effecten**: founder's circle (eerste 100/500) lanceert anders dan een open membership; impact op pricing power en community-dichtheid.

## Onderzoeksaanpak

### Taak A — markt & benchmarks
Diepteanalyse van **14 referentie-spelers** verspreid over vier clusters:
- **Members-only retail / curated**: Costco (US), Sam's Club (US), Thrive Market (US), Kazidomi (BE)
- **Lifestyle / community membership**: Equinox (US), Tracksmith (US/global, incl. Amateur Support Program), Soho House (global)
- **Premium D2C met loyalty/perk-laag**: Hims & Hers (US), Patagonia Action Works, REI Co-op (US)
- **BE/NL e-commerce loyalty-anker**: Picnic, Bol Plus, HelloFresh, Albert Heijn Premium

Per speler: prijsmodel, wat zit erin, cashback/punten-mechaniek (indien aanwezig), retentie-claim, leerpunten voor V4U.

### Taak B — archetype-mapping
5 lidmaatschapsarchetypes uitgewerkt met expliciete V4U-fit-score per pijler (coaching, shop, members, partners, events, tools).

### Taak C — cashback-mechaniek diepte
6 design-dimensies (currency-type, accrual, redemption, expiry, stacking, transparantie) elk uitgewerkt met "wat werkt", "wat faalt", en V4U-aanbeveling.

### Taak D — unit-economics simulatie
3×3-grid: drie prijsniveaus × drie cashback-mechanieken = 9 scenario's. Per scenario: ARPU, gross-to-cashback, jaar-1-bijdrage, 3-jaars LTV met renewal-cliff, breakeven-leden.

### Taak E — advies & roadmap
Concrete aanbeveling met 5 rails, 4-fasen lancering en checklist voor wat de klant nog moet beslissen.

## Outputstructuur (mirror van dropshipping-rapport)

| # | Bestand | Inhoud |
|--:|---|---|
| 00 | `00-samenvatting.md` | 1-pagina executive summary |
| 01 | `00-brief.md` | Deze brief |
| 02 | `10a-markt-benchmarks.md` | 14 speler-diepteanalyse + cross-cluster lessen |
| 03 | `10b-archetypes.md` | 5 lidmaatschapsarchetypes + V4U-fit-matrix |
| 04 | `10c-cashback-mechaniek.md` | 6 design-dimensies + aanbeveling |
| 05 | `11-simulatie.md` | 3×3 unit-economics simulatie |
| 06 | `12-advies-roadmap.md` | Aanbeveling, 5 rails, 4-fasen roadmap, beslispunten |

## Niet in scope

- Technische implementatie (Stripe/Mollie integratie, member-portal-architectuur) — komt later in een implementatieplan.
- Detailed legal review — rapport markeert rode vlaggen, geen juridisch advies.
- Productpagina-design — komt na go-live decision.
