# 10c — Cashback- en punten-mechaniek: 6 design-dimensies

**Scope**: de mechaniek-laag onder elk lidmaatschapsarchetype. Welke "currency" gebruik je, hoe wordt ze verdiend, hoe uitgegeven, wanneer verloopt ze, hoe stapelt ze, en hoe communiceer je dat. Geijkt aan 10a-benchmarks en gedragseconomische literatuur.

---

## Dimensie 1 — Currency-type: euro's, punten, credits of unlocks?

Vier types, elk met een andere psychologische werking en juridische lading.

### Euro's (cash-equivalent)
"Vandaag bespaard: €4,80." De waarde is direct uitleesbaar; geen mental math nodig.

- **Wint qua perceived value** (Thrive Market, REI dividend, Sam's Plus) — bevestigd in onderzoek van Bond Loyalty Report 2024 [1].
- Vereist back-end-boekhouding: cashback = passief op de V4U-balans tot ingewisseld.
- Juridisch: lijkt op geschenkbon → in BE 5-jarige verjaringstermijn voor cadeaubonnen (Boek VI WER + circulaire); cashback geserveerd als "store credit" valt meestal onder dezelfde regels.

### Punten
"Je hebt 480 V4U-punten verdiend." Vraagt mentale conversie (480 punten = €4,80? of €2,40?). Conversion-rate kan dynamisch (V4U bepaalt) — voordeel én gevaar.

- **Verliest qua perceived value** maar **scoort hoger op breakage** (30-50 % van punten worden nooit ingewisseld) [1][2].
- Pas op voor "punten-inflatie"-perceptie: als members merken dat 1.000 punten weinig waard zijn, ondermijnt het loyaliteit.
- Past bij **gamificatie-stijl** programs (vluchtmaatschappij, hotel), niet bij editorial premium.

### Credits
"Je hebt €4,80 aan V4U-tegoed." Cash-equivalent qua weergave, maar **expliciet niet uitkeerbaar in euro's** — alleen besteedbaar binnen V4U.

- Beste van beide werelden voor de operator: cash-look voor de member, on-platform-spend gegarandeerd.
- Vereist duidelijke T&C ("niet inwisselbaar voor cash"), wat onder BE-recht moet bij cadeaubonnen [3].
- REI dividend werkt zo (10 % store credit jaarlijks uitgekeerd).

### Unlocks / perks
"Als lid krijg je gratis intake, voorrang op events, members-prijs op alles." Geen currency, geen accrual — pure capability-flip.

- **Hoogste retentie-effect per euro investering** in lifestyle-segmenten (Equinox, Soho House) [4].
- Past bij premium positionering omdat het transactionele karakter wegvalt.
- Werkt niet alleen — vrijwel altijd gecombineerd met één van bovenstaande currencies.

### V4U-aanbeveling

**Combinatie: euro's (op shop) + unlocks (op coaching/events/community)**. Cash-equivalent geeft tastbare ROI op de commerce-laag, unlocks geven status/utility op de service-laag. Punten worden expliciet vermeden — past niet bij editorial premium-merk en oogst breakage-irritatie.

---

## Dimensie 2 — Accrual: waar verdient een member?

Drie hoofdvragen:

### Op welke aankopen wordt cashback opgebouwd?
- Optie A: alleen shop-aankopen (eenvoudig, transparant).
- Optie B: shop + coaching-sessies (incentive om dieper aankoopgedrag te tonen).
- Optie C: shop + coaching + events + partner-aankopen (maximale stickiness, maar boekhouding wordt complex).

**V4U-aanbeveling**: optie B in launch. Cashback op shop (8 %) + coaching (5 %). Events en partners zijn al een aparte deal-laag; cashback erop staplen vertroebelt.

### Met welk percentage?
Industry-benchmarks:
- Lage range: 1-3 % (klassieke credit-card rewards, Bonuskaart-equivalent — voelt verwaarloosbaar).
- Middenrange: **5-10 %** (Sam's Plus 2 % gecapped, REI 10 % jaarlijks dividend, V4U-placeholder 8 %).
- Hoge range: 10-20 % (alleen verdedigbaar bij hoge prijzen + lage frequentie, of als launch-promotie).

**V4U-aanbeveling**: **8 % op shop, 5 % op coaching** als baseline. Past in de "voelbaar zonder marge-erosie" zone. Concrete validatie via simulatie (zie 11).

### Reguliere of bonus-accrual?
- Reguliere accrual: vast % op elke aankoop.
- Bonus-events: tijdelijke verhogingen ("dubbele cashback in maart", "10 % cashback op coaching deze week").

**V4U-aanbeveling**: launch met **alleen reguliere accrual**. Bonus-events als tactische tool achter de hand houden voor re-activation campagnes (HelloFresh-formule, 10a §HelloFresh).

---

## Dimensie 3 — Redemption: waar kan je het uitgeven?

Drie modellen:

| Model | Hoe | Effect |
|---|---|---|
| **Auto-apply** | Cashback wordt automatisch verrekend bij volgende aankoop boven X € | Hoogste utilisatie, minste friction (Thrive) |
| **Manual redeem** | Member kiest expliciet "cashback inzetten" bij checkout | Lagere utilisatie (15-30 % breakage), member voelt agency |
| **Periodic payout** | Eens per jaar uitgekeerd als store credit (REI dividend) | Sterke marketing-moment (jaarlijkse "thank you"-mail), lage utilisatie |

**V4U-aanbeveling**: **manual redeem als default + maandelijkse e-mail-reminder** voor open saldo > €15. Geeft member gevoel van controle (past bij editorial premium "voor wie bewust kiest") maar voorkomt dat saldo onnodig vergaart en irritatie wekt.

---

## Dimensie 4 — Expiry: vervaltermijn

Drie opties:

- **Geen expiry**: members-vriendelijk, maar bouwt een open balans-verplichting op die juridisch en boekhoudkundig blijft hangen.
- **Korte expiry (3-6 maanden)**: dwingt frequentie, maar voelt "gemeen". Past niet bij V4U-toon.
- **Middel expiry (12-24 maanden)**: industry-standaard voor lifestyle/retail; in BE de jure-grens voor cadeaubonnen is **5 jaar verjaringstermijn**, maar je mag contractueel een korter venster afspreken via T&C [3].

**V4U-aanbeveling**: **24 maanden expiry vanaf laatste accrual**. Long enough om geen vijandig te voelen, kort genoeg om de balans-verplichting beheersbaar te houden. Reset bij elke nieuwe aankoop. Expliciet in T&C, transparant gecommuniceerd in members-dashboard.

---

## Dimensie 5 — Stacking: combineerbaar met andere kortingen?

Het stacking-vraagstuk is een van de **meest onderschatte risico's** in loyalty-design. Drie regimes:

### Open stacking (alles cumuleert)
Member kan cashback + member-discount + tijdelijke promotie + verjaardags-coupon stapelen. Resultaat: piek-marge-erosie tijdens campagnes, members "wachten op de sale" om te kopen.

### Geen stacking (één voordeel per aankoop)
Member kiest: óf cashback verdienen, óf actie-prijs benutten. Eenvoudig, maar voelt restrictief.

### Selectieve stacking (V4U-aanbeveling)
Cashback ALTIJD verdiend, ongeacht andere kortingen (omdat het een lidmaatschap-recht is). **Maar**: tijdelijke promoties zijn óf de korting óf bonus-cashback, nooit beide. Voorkomt marge-piek-erosie.

| Combinatie | Toegestaan? |
|---|:---:|
| Cashback + member-discount (member-prijs) | ✅ (allebei zijn membership-rechten) |
| Cashback + tijdelijke campagne-korting | ⚠️ Alleen één van beide |
| Cashback + welkomscoupon | ✅ Eenmalig bij first-purchase |
| Cashback + cadeaubon | ✅ |
| Cashback + cashback-inwisseling op zelfde order | ⚠️ Alleen accrual OF redemption, niet beide op dezelfde order |

---

## Dimensie 6 — Transparantie & communicatie

De zwakste schakel in 80 % van loyalty-programs: members **weten niet wat ze hebben en hoe ze het kunnen gebruiken** [1].

### Wat werkt (uit 10a-benchmarks)
- **Productpagina toont**: "Member-cashback: €X,XX". Direct zichtbaar in euro's, niet in punten.
- **Checkout toont**: "Vandaag bespaard: €X,XX" + "Cashback verdiend: €X,XX". Twee aparte regels, niet samengevoegd.
- **Members-dashboard**: actueel saldo + accrual-historie + expiry-datum per traunche.
- **Maandelijkse e-mail**: editorial nieuwsbrief sluit af met "Je V4U-balans: €X,XX (verloopt op DD/MM/YYYY)".

### Wat niet werkt
- Punten zonder cash-equivalent ("je hebt 1.250 punten" zonder context).
- Cashback alleen zichtbaar in account-pagina, niet in checkout-flow.
- Onderscheid tussen "verdiend", "in afwachting", "beschikbaar" zonder uitleg (klassieke airline-misery).

---

## Anti-patronen: wat NIET te doen

1. **"Mystery tiers"** — members weten niet welk tier ze hebben of hoe ze stijgen.
2. **Variable accrual** ("vandaag 5 %, morgen 8 %") zonder logica → wantrouwen.
3. **Cap zonder communicatie** — member denkt 8 % te verdienen op €1.000, krijgt €40 omdat cap onbekend was. Maakt brand-vertrouwen kapot.
4. **Loyalty als wapen** ("verlies je punten als je 6 maanden niets koopt") — pushte vooral airline-haat van consumenten.
5. **Punten met geheime verandering van conversion rate** (Marriott Bonvoy 2018-gate) — bestempelt het programma als oneerlijk.

---

## Juridisch checkpunt (BE) — kort

Cashback / store credit valt onder **cadeaubon-regelgeving** (FOD Economie circulaire 2024) wanneer:
- de uit te keren waarde **vooraf gedefinieerd** is (8 % cashback = vooraf gedefinieerd, ja),
- de member ze **alleen op het V4U-platform** kan besteden,
- er sprake is van **een tegoed dat overdraagbaar of inwisselbaar** is.

Implicaties:
- T&C moet expiry expliciet vermelden en redelijk zijn (max ~24-36 mnd in praktijk acceptabel).
- Cashback-saldo moet als **passief op de balans** gerapporteerd worden (relevant voor jaarrekening V4U BV).
- BTW: cashback-uitkering vermindert de belastbare basis op de tweede aankoop, niet op de eerste. Boekhouder dient dit correct te boeken.
- **Niet inwisselbaar voor cash** moet expliciet in T&C en checkout.

Volledig juridisch advies komt na advocaat-review pre-launch.

---

## Bronnen

[1] Bond Loyalty Report 2024 — "Punten vs. cash mechanics" hoofdstuk.
[2] Salesforce Customer Loyalty Report 2024 — breakage benchmarks.
[3] FOD Economie circulaire "Cadeaubons en kortingsbonnen" (versie 2024); Boek VI WER art. VI.84 e.v.
[4] Bain & Co "Customer Loyalty in Premium Lifestyle" rapport (2023).

> **Trainingsdata-disclaimer**: gedragseconomische benchmarks (breakage 30-50 %, perceived-value spreads) komen uit publiek beschikbare loyalty-rapporten en mogen als orde-van-grootte gebruikt worden. Voor V4U-specifieke validatie zijn deze pas hard na eigen meting (eerste 6 maanden post-launch).
