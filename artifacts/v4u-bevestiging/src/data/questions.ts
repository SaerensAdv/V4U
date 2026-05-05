export type QuestionType = 'radio-with-note' | 'textarea' | 'signature';

export interface Question {
  id: string;
  title: string;
  type: QuestionType;
  context?: string;
  choice?: string;
  options?: string[];
}

export interface Section {
  id: string;
  title: string;
  description?: string;
  questions: Question[];
}

export const sections: Section[] = [
  {
    id: 'A',
    title: 'SECTIE A · FUNDAMENT',
    questions: [
      {
        id: 'A-1',
        title: 'A-1 Fasering van het platform',
        type: 'radio-with-note',
        context: 'Een marketing-site bouwen is iets anders dan een volledig geïntegreerd ledenplatform met eigen app. Wij stelden voor om gefaseerd te werken: eerst een marketing-site live (fase A), daarna ledenportaal (B), daarna volledig platform met app + community (C). Elke fase is een complete versie — geen halve dingen die wachten in productie.',
        choice: 'Optie D — gefaseerd opbouwen (A → B → C).'
      },
      {
        id: 'A-2',
        title: 'A-2 Doelgroep van de website (fase A)',
        type: 'radio-with-note',
        context: 'V4U richt zich uiteindelijk op vier archetypes: (A) jonge professional in de hustle-fuik · (B) ondernemer/zelfstandige die afbrandt · (C) midlife-zoeker na een breuk · (D) bewuste familie-mens. In fase A spreekt de site alle vier breed aan onder één paraplu (één gedeelde pijn: moe van losse apps, oplopende kosten, oppervlakkige fixes, eenzaam-doen). Pas in fase B krijgen de vier archetypes elk een eigen landingspagina.',
        choice: 'Brede paraplu in fase A, archetype-specifieke landings in fase B.'
      },
      {
        id: 'A-3',
        title: 'A-3 De centrale belofte',
        type: 'radio-with-note',
        context: 'Eén zin die de hele site dekt. Wij stelden voor: "Doorbreek de cyclus." Met als onderbouwing: V4U doorbreekt de cyclus op twee assen tegelijk — holistisch (alle 6 pijlers werken op de hele mens) én collectief (cashback, netwerk en gemeenschap dragen samen).',
        choice: '"Doorbreek de cyclus" — holistisch + collectief (optie D).'
      },
      {
        id: 'A-4',
        title: 'A-4 De zes pijlers en hun positie',
        type: 'radio-with-note',
        context: 'Het platform heeft 6 pijlers, en ze worden allemaal gelijkwaardig gepresenteerd — geen "hoofdpijler". Coaching is eerst (omdat het al draait), niet voornaamst.\n\n1: Reality Coaching (Live)\n2: De Webshop (Wachtlijst)\n3: Unity Cashback (Wachtlijst)\n4: Het Netwerk (Wachtlijst)\n5: Events & Catering (Wachtlijst)\n6: Tools & Podcast (Wachtlijst)',
        choice: '6 gelijkwaardige pijlers, Coaching live, 5 andere publiek in opbouw met wachtlijst-formulier.'
      },
      {
        id: 'A-5',
        title: 'A-5 Sitemap fase A',
        type: 'radio-with-note',
        context: 'In fase A heeft de site 14 publieke URL\'s. Elke pijler krijgt vanaf dag 1 zijn eigen pagina — zo groeit de site naadloos door naar fase B/C zonder URL\'s te breken.\n\n/, /coaching, /shop, /cashback, /netwerk, /events, /tools, /over, /lidmaatschap, /contact, /faq, /privacy, /algemene-voorwaarden, /cookies',
        choice: 'Sitemap B (14 URL\'s, groeibaar naar B/C).'
      },
      {
        id: 'A-6',
        title: 'A-6 Talen',
        type: 'radio-with-note',
        context: 'In fase A: alleen Nederlands (Vlaams-Nederlandse stem, geschikt voor NL + Vlaanderen). Fase B reserveert ruimte voor Engels. Frans niet in scope voor fase A of B.',
        choice: 'NL only in fase A, EN-uitbreiding voorbereid voor fase B.'
      },
      {
        id: 'A-7',
        title: 'A-7 Toon van de site',
        type: 'radio-with-note',
        context: 'V4U klinkt eerlijk, recht-voor-zijn-raap, beetje rauw — als iemand die zelf door de cyclus is gegaan en jou aanspreekt als gelijkwaardig, niet als expert die jou een product verkoopt.\n\nGelaagd gebruik:\n- Basisstem: eerlijk, recht-voor-zijn-raap\n- Manifest-energie: activistisch\n- Warme stem: uitnodigend\n- Niet: corporate-premium, wellness-zacht',
        choice: 'Gelaagde toon zoals hierboven.'
      },
      {
        id: 'A-8',
        title: 'A-8 Founder-rol op de site',
        type: 'radio-with-note',
        context: 'De founder krijgt geen eigen `/founder`-URL. In plaats daarvan: founder-verhaal en filosofie geïntegreerd op `/over`, plus een founder-quote op de homepage en op `/coaching`.',
        choice: 'Geïntegreerd op `/over` (geen aparte founder-pagina).'
      },
      {
        id: 'A-9',
        title: 'A-9 Lidmaatschap-model (structuur)',
        type: 'radio-with-note',
        context: 'V4U gebruikt drie tiers als psychologisch en economisch fundament: een gratis instap, een betaalbare middentier, en een premium-tier.',
        choice: 'Drie-tier model (structuur). Bedragen + namen wachten op jouw input — zie sectie C, vraag C-1.'
      },
      {
        id: 'A-10',
        title: 'A-10 Visuele basis',
        type: 'radio-with-note',
        context: 'De visuele richting van de website is gebaseerd op mockup-versie 6 (V4U Platform) die je eerder op de canvas hebt bekeken en geselecteerd. Kleuren: ink-zwart, bone-cream, sage-groen, tangerine-oranje. Letters: Instrument Serif (display) + Geist (body) + JetBrains Mono (eyebrows).',
        choice: 'V4U Platform v6 als visuele basis.'
      },
      {
        id: 'A-11',
        title: 'A-11 Domeinen',
        type: 'radio-with-note',
        context: 'Aanname (te bevestigen door jou):\n- vforunity.com — hoofddomein\n- vforunity.be — 301-redirect naar vforunity.com\n- v4u.be — 301-redirect naar vforunity.com',
        choice: 'Hierboven — alle drie wijzen naar één hoofdsite.'
      }
    ]
  },
  {
    id: 'B',
    title: 'SECTIE B — COACHING-PIJLER',
    questions: [
      {
        id: 'B-1',
        title: 'B-1 Wie geeft de coaching?',
        type: 'radio-with-note',
        context: 'Vier opties besproken: alleen founder, founder + klein team, founder + open netwerk van zelfstandige consulenten, of hybride.',
        choice: 'Optie B — founder + 2-4 vaste coaches. Founder-led methode, team voert uit.'
      },
      {
        id: 'B-2',
        title: 'B-2 Verhouding lid ↔ niet-lid voor coaching',
        type: 'radio-with-note',
        context: 'Is `/coaching` een publieke verkooppagina (iedereen kan boeken, leden krijgen korting) of een lid-voordeel (alleen leden kunnen trajecten doen)?',
        choice: 'Optie C — hybride. Iedereen kan een gratis kennismakings-gesprek boeken. Wie daarna een traject wil starten, wordt lid.'
      },
      {
        id: 'B-3',
        title: 'B-3 Format van de trajecten',
        type: 'radio-with-note',
        context: 'Vier opties: alleen 1-op-1, alleen groepstrajecten, hybride (1-op-1 + groep), of mix waarbij klant kiest.',
        choice: 'Optie C — hybride 1-op-1 + groep. Trajecten combineren beide.'
      },
      {
        id: 'B-4',
        title: 'B-4 Inhoudelijke structuur van de trajecten',
        type: 'radio-with-note',
        context: 'Vier opties: één universeel traject, thematische trajecten (meerdere paden), modulair (kern + add-on modules), of B+C gecombineerd.',
        choice: 'Optie B — 4 à 5 thematische trajecten in fase A (modules pas in fase B/C).'
      },
      {
        id: 'B-5',
        title: 'B-5 Online, in-persoon of hybride?',
        type: 'radio-with-note',
        context: 'Vier opties: volledig online, volledig in-persoon, hybride (online basis + in-persoon ankerpunten), of klant-kiest.',
        choice: 'Optie C — hybride. Online wekelijkse sessies, plus 1-3 in-persoon momenten per traject (kick-off, midweek-anker, afsluiting).'
      },
      {
        id: 'B-6',
        title: 'B-6 Specialismen — alles zelf of met partners?',
        type: 'radio-with-note',
        context: 'Coaching dekt mentaal, fysiek, voeding, slaap, sport, longevity. Drie opties: alles zelf, kern zelf + diepte via vaste netwerk-partners, of open externe doorverwijzing.',
        choice: 'Combinatie B + C — kern zelf · diepte via vaste netwerk-partners (waar mogelijk) · eerlijke externe doorverwijzing waar het netwerk (nog) niet dekt.'
      },
      {
        id: 'B-7',
        title: 'B-7 Hoe ziet de intake eruit?',
        type: 'radio-with-note',
        context: 'Vier opties: gratis kennismaking, betaalde intake, schriftelijke vragenlijst, of twee-staps (gratis oriëntatie + betaalde diepte-intake).',
        choice: 'Optie A voor fase A — gratis kennismakings-gesprek (15-20 min, online).'
      },
      {
        id: 'B-8',
        title: 'B-8 Resultaat-claims op de coaching-pagina',
        type: 'radio-with-note',
        context: 'Wat mag V4U beloven over coaching? In lijn met de Veritas-waarde willen we geen "binnen 30 dagen!"-claims.',
        choice: '(i) puur procesbeschrijving in fase A ("we werken aan…", "we begeleiden bij…"), doorgroei naar (ii) zachte eerlijke beloftes met onderbouwing zodra er voldoende klant-testimonials zijn.'
      },
      {
        id: 'B-9',
        title: 'B-9 Boekings-tool voor de intake',
        type: 'radio-with-note',
        context: 'Hoe boekt een bezoeker een gratis kennismakings-gesprek? Drie opties besproken: extern (Calendly), open-source (Cal.com), of eigen formulier.',
        choice: 'Eigen formulier op `/coaching`, met Gmail voor bevestigings-mails en Google Calendar voor automatische kalender-events naar de coach. Geen externe boekings-tool als tussenlaag.'
      }
    ]
  },
  {
    id: 'C',
    title: 'SECTIE C — OPEN VRAGEN',
    description: 'Deze punten zijn bewust open gelaten omdat ze input van jou (founder/klant) vereisen. Vrije invulling — geen vinkjes.',
    questions: [
      {
        id: 'C-1',
        title: 'C-1 Lidmaatschap: bedragen en namen (was T1)',
        type: 'textarea',
        context: 'We hebben drie tiers vastgelegd. Vul aan:\n- Naam tier 1 (gratis instap): (voorstel: "Vrij")\n- Naam tier 2 (middentier): (voorstel: "Member")\n- Naam tier 3 (premium): (voorstel: "Inner Circle")\n- Bedrag tier 1 per maand: (voorstel €0)\n- Bedrag tier 2 per maand: (voorstel €19)\n- Bedrag tier 3 per maand: (voorstel €89)\n- Optie jaar-korting? (bv. 2 maanden gratis bij jaarbetaling)\n- Cap op Inner Circle? (bv. max 100 leden voor exclusiviteit)',
        options: ['Tier 1 (Gratis instap)', 'Tier 2 (Middentier)', 'Tier 3 (Premium)', 'Jaarkorting', 'Cap Inner Circle']
      },
      {
        id: 'C-2',
        title: 'C-2 Coaching-trajecten: namen, duur, prijzen (was T3)',
        type: 'textarea',
        context: 'Welke 4-5 thema\'s gaan we starten? Prijs per traject (Member vs Inner Circle)?',
        options: ['Burn-out Herstel', 'Energie & Performance', 'Voeding & Gewicht', 'Midlife-reset', 'Ondernemer-balans']
      },
      {
        id: 'C-3',
        title: 'C-3 Ankerplek-locatie (was T11)',
        type: 'textarea',
        context: 'We hebben gekozen voor in-persoon ankerpunten. Waar? Eén vaste locatie, wisselende, of combinatie? Regio: Vlaanderen, Nederland, of beide?',
        options: ['Vaste locatie', 'Wisselende locaties', 'Combinatie', 'Vlaanderen', 'Nederland']
      },
      {
        id: 'C-4',
        title: 'C-4 Streefdata pijler-launches (was T4)',
        type: 'textarea',
        context: 'Wanneer denken we dat de andere 5 pijlers publiek live kunnen? (Webshop, Cashback, Netwerk, Events & Catering, Tools & Podcast)'
      },
      {
        id: 'C-5',
        title: 'C-5 KBO-juridische vorm voor V4U zelf (was T5)',
        type: 'textarea',
        context: 'Onder welke entiteit gaat V4U opereren? (Eenmanszaak, BV, Coöperatieve vorm). KBO-/BTW-nummer? Maatschappelijke zetel?'
      },
      {
        id: 'C-6',
        title: 'C-6 KBO-traiteur — relatie tot V4U (was T6)',
        type: 'textarea',
        context: 'Voor de Events & Catering-pijler: De traiteur is onderdeel van V4U (zelfde KBO), aparte KBO in handen van founder, of externe partner?'
      },
      {
        id: 'C-7',
        title: 'C-7 Definitieve betalingsverwerker (was T10)',
        type: 'textarea',
        context: 'Voor lidmaatschap-betalingen, trajecten en webshop. Stripe of Mollie?',
        options: ['Stripe', 'Mollie']
      }
    ]
  },
  {
    id: 'D',
    title: 'SECTIE D — ALGEMENE BEVESTIGING',
    questions: [
      {
        id: 'D-1',
        title: 'Algemene opmerkingen of zorgen',
        type: 'textarea',
        context: 'Schrijf hier alles wat je nog kwijt wil, twijfels, ideeën die niet in één van de bovenstaande vragen pasten, etc.'
      },
      {
        id: 'D-2',
        title: 'Slot-bevestiging',
        type: 'signature',
        context: 'Door dit formulier in te vullen en terug te sturen, bevestig je dat de beslissingen in sectie A en B de basis vormen voor het bouwen van de website en de bijbehorende documentatie. Open punten uit sectie C worden apart bijgehouden.'
      }
    ]
  }
];
