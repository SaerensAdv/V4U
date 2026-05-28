# 12 — Unit-economics: 3 scenario's voor V4U

**Datum**: 28 mei 2026
**Scope**: orde-van-grootte unit-economics voor de drie reële sourcing-modellen die V4U overweegt. Cijfers zijn **ramingen** op basis van 10a-modellen en 10c-operationeel, geijkt aan Kazidomi/Bébé Au Naturel/Thrive-benchmarks uit 11-competitive-analysis.

> **Disclaimer**: dit zijn **illustratieve scenario's**, geen financieel plan. Vóór go-live moeten alle inputs (gemiddelde mandgrootte, herhalingsfrequentie, retourratio, CAC) gevalideerd worden tegen werkelijke V4U-data of een betaalde pilot.

> **Kwaliteit van de aannames**:
> - COGS-, verzend- en retour-allocaties komen uit 10a/10c (gepubliceerde benchmarks, Tier 2-bronnen — variantie ±20 %).
> - CAC-aanname (€5-12) is een **geblende schatting** uit Baymard/Salesupply + eigen ervaring; geen V4U-meting.
> - **Risico-discounts (40 % / 10 % / 8 %) zijn heuristische impairment-factoren** voor reputatieklap, GPSR-handhaving en supplier-uitval. Geen statistische precisie; gebruik ze als richtgrootte, niet als kanssamenstelling.
> - Membership-fee, cashback-percentage en orders/jaar zijn placeholders tot klant beslist.

---

## Aannames die in alle drie de scenario's gelden

| Variabele | Waarde | Bron |
|---|---|---|
| Membership fee (placeholder) | €69 / jaar | TBD per `replit.md` — gebruik tot klant beslist |
| Gemiddelde bestellingen / member / jaar | 4 - 6 | range conservatief vs Kazidomi-frequentie |
| Gemiddelde mandgrootte | €40 - €50 | benchmark BE wellness/lifestyle |
| Member-retentie jaar 2 | 65 % | typisch members-platform, lager dan SaaS |
| Member-retentie jaar 3 | 50 % | cumulatief vanaf 100 % |
| Payment processing | 2,5 % | Stripe/Mollie standaard BE |
| BTW | 21 % (excl. uit nettocijfers) | Standaard BE-tarief op lifestyle |

**Methode**: contributie-per-order × frequentie + jaarlijkse membership = bijdrage / member / jaar. Daarna 3-jaars LTV bij 100 / 65 / 50 % retentie.

---

## Scenario A — Pure non-EU dropship (AliExpress / Temu-stijl)

**Profiel**: V4U koopt rechtstreeks bij Chinese supplier, IOSS-correct, levertijd 14-25 dagen, geen EU-warehouse, geen brand-controle.

> **Marge-realisme**: de "AliExpress €8 → €40 retail" reken-truc (80 % bruto) verdwijnt zodra reële competitive pressure aanslaat. Per 10a §1 zakken de feitelijke brutomarges in non-EU dropship-niches snel naar **15-30 %** zodra concurrenten de prijs benaderen. Onderstaand model gebruikt de **competitive-equilibrium-aanname** (≈50 % bruto) — een middenweg tussen een aspirational launch-price en het saturatie-niveau dat 10a documenteert.

### Per order

| Post | Bedrag (€) | Toelichting |
|---|---:|---|
| Verkoopprijs (excl. BTW) | 40,00 | Mandgrootte aanname |
| – Productinkoop (incl. inbound shipping) | – 20,00 | competitive-equilibrium (10a §1) |
| **Brutomarge** | **20,00** | **50 %** |
| – Ad / acquisitie (geblended CAC) | – 12,00 | hoog door D2C unknown-brand friction (Baymard) |
| – Payment processing 2,5 % | – 1,00 | |
| – Fulfillment / shipping-subsidie | – 3,00 | gedeeltelijk doorgerekend |
| – Retour-allocatie (15 % retourratio, niet-recupereerbaar) | – 6,00 | Salesupply EU benchmark + 10c |
| – IOSS / compliance overhead | – 0,50 | per order toegerekend |
| – Cashback aan member (8 %) | – 3,20 | V4U-mechaniek |
| **Netto contributie / order** | **– 5,70** | **structureel verlies per order** |

### Per member / jaar

- 5 orders × (–€5,70) = **–€28,50 verlies uit aankopen**
- + €69 membership = **€40,50 jaar-1-bijdrage** (membership-fee subsidieert de aankoopactiviteit)
- 3-jaars LTV (100/65/50 %): **€87,08** — maar de cashflow uit aankopen is negatief

### Risico-discount

Apply 40 % impairment voor reputatie-, GPSR- en juridisch risico (zie 10b §3-4 + 10c §3):
- Verwachte LTV na risico = **€52,25**
- Plus zware kwalitatieve last (Test-Aankoop, brand-erosie, mogelijke Stripe-chargeback-spike)

**Verdict**: zelfs vóór risico-discount is dit model verlieslatend op orderniveau zodra competitive-pricing inzet. De aspirational "hoge marge" uit AliExpress-influencer-decks houdt geen stand. Niet aanbevolen, in lijn met 10b §rode-vlaggen.

---

## Scenario B — Curated EU-dropship (Spocket / CJ-EU / BigBuy / Ankorstore)

**Profiel**: V4U cureert EU-leveranciers (Spocket EU-pool, BigBuy ES, Ankorstore makers, CJ EU-warehouse). Transparant gelabeld "Verzonden door [maker], 3-7 werkdagen" (Goop-stijl, 11 §7). Geen non-EU pakketten.

### Per order

| Post | Bedrag (€) | Toelichting |
|---|---:|---|
| Verkoopprijs (excl. BTW) | 45,00 | Mandgrootte +12,5 % door premium-perceptie |
| – Productinkoop | – 18,00 | EU-supplier, ~60 % brutomarge |
| **Brutomarge** | **27,00** | **60 %** |
| – Ad / acquisitie | – 5,00 | lager: member-driven, organisch + email |
| – Payment processing 2,5 % | – 1,13 | |
| – Fulfillment / shipping | – 5,00 | EU 3PL of brand-direct, deels doorgerekend |
| – Retour-allocatie (10 % retourratio via Returnista/Reveni) | – 3,50 | EU-hub + write-off |
| – Compliance overhead | – 0,20 | minder dan A (geen IOSS-bypass-risico) |
| – Cashback aan member (8 %) | – 3,60 | |
| **Netto contributie / order** | **8,57** | **19 % netto-marge** |

### Per member / jaar

- 5 orders × €8,57 = **€42,85 contributie uit aankopen**
- + €69 membership = **€111,85 jaar-1-bijdrage**
- 3-jaars LTV (100/65/50 %): **€240,48**

### Risico-discount

Apply 10 % impairment (operationeel risico bij leverancier-uitval, kleinere brand-risico's, geen GPSR-blootstelling):
- Verwachte LTV na risico = **€216,43**

**Verdict**: **lagere brutomarge per order maar hogere netto-LTV** door betere retentie, lagere CAC en eliminatie van reputatieklap. Marge-anker zit in **membership fee**, niet in product-marge. Dit is het aanbevolen lancering-model.

---

## Scenario C — Hybride: curated EU + 10-20 V4U-label SKU's op eigen 3PL

**Profiel**: backbone van scenario B (EU-curated dropship voor breedte), aangevuld met **eigen private-label core** (V4U-branded essentials: bijv. journal, candle, supplement-line met NUT-nummer, slaap-masker, signature thee). Eigen voorraad op BE/NL-3PL, 24-48u-levering, hoge marge.

### Per order (gemengde mand)

| Post | Bedrag (€) | Toelichting |
|---|---:|---|
| Verkoopprijs (excl. BTW) | 48,00 | iets hoger door V4U-label premium |
| – Productinkoop (mix 60 % curated + 40 % V4U-label) | – 16,80 | bulk inkoop V4U-label op €10, dropship-curated op €18 |
| **Brutomarge** | **31,20** | **65 %** |
| – Ad / acquisitie | – 4,00 | meer organisch verkeer, sterk brand-recall |
| – Payment processing 2,5 % | – 1,20 | |
| – Fulfillment / shipping | – 4,00 | eigen 3PL = lagere unit-cost door volume |
| – Retour-allocatie (8 % retourratio, 60 % resaleable) | – 2,80 | lokale voorraad reduceert write-off |
| – Voorraad-risico-allocatie (obsolescence + werkkapitaal-kost 8 %/jr) | – 1,80 | proportioneel aan V4U-label-aandeel |
| – Cashback aan member (10 %) | – 4,80 | hogere cashback haalbaar door eigen marge-anker |
| **Netto contributie / order** | **12,60** | **26 % netto-marge** |

### Per member / jaar

- 6 orders × €12,60 = **€75,60 contributie uit aankopen** (hogere frequentie door eigen kerncatalogus)
- + €69 membership = **€144,60 jaar-1-bijdrage**
- 3-jaars LTV (100/65/50 %): **€310,89**

### Werkkapitaal-vereiste

- Initiële V4U-label voorraad (15 SKU's × 200 stuks × €10 inkoop) = **€30 000**
- Reserve / safety-stock = **€10 000**
- Setup (design, packaging, NUT-notificaties, fotografie) = **€15 000 - 25 000**
- **Totaal voorinvestering: €55 000 - 65 000** alvorens eerste schaal-omzet

**Verdict**: hoogste netto-LTV en sterkste brand-equity. Maar **niet** geschikt als startmodel — vereist eerst membership-validatie via scenario B (6-12 maanden), dan gefaseerde uitbouw van eigen-merklijn.

---

## Vergelijkingstabel

| Metric | A — Pure non-EU | B — Curated EU | C — Hybride + V4U-label |
|---|---:|---:|---:|
| Brutomarge per order | 50 % | 60 % | 65 % |
| Netto-marge per order | **negatief** | 19 % | 26 % |
| Netto-contributie / order (€) | – 5,70 | 8,57 | 12,60 |
| Orders / member / jaar | 5 | 5 | 6 |
| Jaar-1 bijdrage / member (€) | 40,50 | 111,85 | 144,60 |
| 3-jaars LTV (€) | 87,08 | 240,48 | 310,89 |
| Risico-discount | 40 % | 10 % | 8 % |
| **LTV na risico (€)** | **52,25** | **216,43** | **286,02** |
| Voorinvestering | < €5k (setup) | €5 - 10k (setup) | **€55 - 65k** (incl. voorraad) |
| Tijd tot positieve cashflow | nooit (zonder mship-subsidie) | 4-8 mnd | 12-18 mnd |
| Past bij V4U brand? | ❌ Nee | ✅ Ja | ✅✅ Beste fit jaar 2+ |
| Past bij lancering? | ❌ Nee | ✅ Ja | ❌ Te kapitaal-intensief |

---

## Break-even (illustratief)

Bij operationele vaste kosten van **€80 000 / jaar** (deel-FTE klantsupport + tooling + 3PL-baseline + accounting) en de LTV-na-risico:

| Scenario | Members nodig voor break-even jaar 1 |
|---|---:|
| A | 80 000 / 40,50 = **~1.975** (en de aankoopactiviteit is verlieslatend; membership-fee subsidieert) |
| B | 80 000 / 111,85 = **~715** |
| C | 80 000 / 144,60 = **~553** (excl. afschrijving voorraadinvestering) |

Voor B (aanbevolen lanceringsmodel) is **~700-800 betalende members in jaar 1** de breakeven-zone. Dat is haalbaar mits V4U's andere pijlers (coaching, events) member-acquisitie ondersteunen — pure shop-acquisitie zou kostbaarder zijn.

---

## Gevoeligheidsanalyse — scenario B

Wat als de aannames anders uitvallen?

| Variabele | Pessimistisch | Centraal | Optimistisch | Impact op LTV jaar 1 |
|---|---:|---:|---:|---:|
| Orders / member / jaar | 3 | 5 | 7 | €94 / **€112** / €129 |
| Gemiddelde mandgrootte (€) | 35 | 45 | 55 | €99 / **€112** / €124 |
| Retourratio (%) | 15 | 10 | 6 | €106 / **€112** / €116 |
| Member-retentie jr 2 (%) | 50 | 65 | 80 | (LTV-3j: €198 / **€216** / €235) |

**Lezing**: orders per member en mandgrootte zijn de gevoeligste hefbomen. Cashback-percentage (8 vs 10 %) heeft marginale impact (~€10 LTV). Membership-fee verhogen tot €99 zou jaar-1-bijdrage met ~€30 boosten **mits churn niet stijgt** — vraagt aparte test.

---

## Conclusies voor het advies

1. **Pure non-EU dropship is financieel én strategisch slechtste keuze** ondanks hoogste brutomarge per order — risico-discount + brand-schade vegen het voordeel weg.
2. **Curated EU-dropship (B) is het juiste startmodel**: laagste voorinvestering, redelijke marges, conform met juridisch kader (10b), past op V4U-positionering (11).
3. **Hybride met V4U-label (C) is het juiste doelmodel** vanaf jaar 2, na validatie van membership-base via scenario B. Vereist ~€60k voorinvestering die alleen verantwoord is bij bewezen herhaalfrequentie.
4. **Membership-fee is de echte marge-engine**, niet product-marge. Product moet er zijn als reden om lid te worden, niet om winst te genereren.
5. **Break-even-volume (~700-800 members)** is realistisch mits coaching- en events-pijlers verkeer leveren naar de shop. Shop-only acquisitie haalt deze targets vermoedelijk niet.

---

*Volgende deliverable: 13-advies-roadmap.md — synthese + concrete vervolgstappen.*
