# 30 — Bouwen vs kopen, en de zwaarte-afweging

De tools-pijler is de techniek-zwaarste van de zes. Daarom is de belangrijkste vraag niet "welke tool?", maar "**moeten we deze tool zelf bouwen, of bestaat hij al beter dan wij hem kunnen maken?**"

---

## De drie opties per tool

| Optie | Wat het is | Wanneer |
|---|---|---|
| **Zelf bouwen** | V4U ontwikkelt de tool | Alleen als hij eenvoudig is én uniek aan V4U koppelt |
| **Integreren** | Een bestaande tool inbouwen/koppelen | Als er goede bestaande tools zijn |
| **Aanbevelen** | Gewoon naar een bestaande tool verwijzen | Als integratie te zwaar is voor de waarde |

> De goedkoopste tool is degene die je **niet bouwt**. Verwijzen naar een uitstekende bestaande slaap-app kan waardevoller zijn dan een half-zo-goede zelf bouwen.

---

## De beslisboom

```
Bestaat er al een goede tool voor dit?
├─ Nee  → Is hij eenvoudig én uniek V4U?
│         ├─ Ja  → ZELF BOUWEN (bv. leefstijl-zelftest)
│         └─ Nee → uitstellen tot het de moeite waard is
└─ Ja   → Voegt onze integratie echt waarde toe?
          ├─ Ja  → INTEGREREN
          └─ Nee → AANBEVELEN (gewoon doorverwijzen)
```

---

## Waarom "zelf bouwen" de uitzondering is, niet de regel

Voor een klein platform met beperkt budget is zelf software bouwen een **doorlopende last**: niet alleen de bouw, maar onderhoud, bugfixes, support, updates. Elke zelf-gebouwde tool is een belofte van blijvende zorg.

Daarom de vuistregel:

> **Bouw alleen wat (a) eenvoudig is, (b) uniek aan V4U koppelt, en (c) je makkelijk kunt onderhouden.** De leefstijl-zelftest voldoet aan alle drie. Een voeding-tracker aan geen enkele.

---

## De 80/20-regel voor de eerste tools

De lichte tools leveren het grootste deel van de waarde voor een fractie van het werk:

| Tool | Waarde | Werk | Verhouding |
|---|:---:|:---:|---|
| Gidsen & protocollen | Hoog | Zeer laag | ✅✅ doen |
| Leefstijl-zelftest | Hoog | Laag | ✅✅ doen |
| Slaap-journal | Gemiddeld | Gemiddeld | ✅ later |
| Voeding-tracker | Gemiddeld | Hoog | ⚠️ niet zelf |
| Aanbevelingen | Gemiddeld | Zeer hoog | ⚠️ jaar 2+ |
| Biomarkers | Hoog | Zeer hoog (+partner) | ✅ jaar 2+ via partner |

> Begin links boven. Werk pas naar de zware tools als de lichte aantoonbaar gebruikt worden.

---

## De koppeling als waarde-toets

Een tool die nergens aan vastzit, is moeilijk te rechtvaardigen. Toets elke tool aan deze vraag:

**"Voedt deze tool minstens één andere pijler?"**

- Leefstijl-zelftest → voedt **coaching** (intake-startpunt). ✅
- Slaap-journal → voedt **coaching** (gespreks-input). ✅
- Biomarker-meting → voedt **coaching + partners**. ✅
- Een losse rekenmachine zonder koppeling → voedt niets. ❌ niet doen.

---

## Samengevat

| Principe | Toepassing |
|---|---|
| Goedkoopste tool = niet gebouwd | Aanbevelen waar kan |
| Zelf bouwen = uitzondering | Alleen eenvoudig + uniek + onderhoudbaar |
| 80/20 | Lichte tools eerst |
| Koppeling verplicht | Elke tool voedt een andere pijler |
