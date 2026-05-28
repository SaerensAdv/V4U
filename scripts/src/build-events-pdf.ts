import { resolve } from 'node:path';
import { buildRapport, ROOT, type Section } from './_rapport-pdf.js';

const SECTIONS: Section[] = [
  {
    id: 'samenvatting',
    number: '00',
    title: 'Samenvatting: de events-pijler in \u00e9\u00e9n blik',
    file: '00-samenvatting.md',
    intro: 'Belangrijkste aanbevelingen, wat dit document wel en niet doet, en in welke volgorde te lezen.',
  },
  {
    id: 'wat-zijn-v4u-events',
    number: '01',
    title: 'Wat is een V4U-event (en wat niet)?',
    file: '10-wat-zijn-v4u-events.md',
    intro: 'Definitie, waarom events ertoe doen, het onderscheid intiem vs massaal, en de cli\u00ebnt-vraag waar de pijler antwoord op geeft.',
  },
  {
    id: 'formats',
    number: '02',
    title: 'Welke event-formats passen bij V4U?',
    file: '20-formats.md',
    intro: 'Vier formats met zwaarte en fit, de twee assen vorm en toegang, en het format-overzicht.',
  },
  {
    id: 'praktisch',
    number: '03',
    title: 'Praktische realiteit: frequentie, capaciteit, locatie',
    file: '30-praktisch.md',
    intro: 'Realistisch ritme en capaciteit voor een kleine organisatie, locatie-scenario\u2019s, de financi\u00eble rol van events en hoe ze de pijlers voeden.',
  },
  {
    id: 'wat-eerst',
    number: '04',
    title: 'Wat eerst, wat later?',
    file: '40-wat-eerst.md',
    intro: 'Een uitrol in drie cirkels \u2014 \u00e9\u00e9n terugkerend event, verdieping, retraite-ambitie \u2014 en de valkuil om te vermijden.',
  },
  {
    id: 'beslispunten',
    number: '05',
    title: 'Beslispunten voor de klant',
    file: '50-beslispunten.md',
    intro: 'Vier beslispunten (E1-E4) die scherp moeten zijn voordat de events-pijler operationeel start.',
  },
];

await buildRapport({
  docsDir: resolve(ROOT, 'docs/v4u/events'),
  outPdf: resolve(ROOT, 'attached_assets/V4U-Events-2026.pdf'),
  outHtml: resolve(ROOT, 'attached_assets/V4U-Events-2026.html'),
  lang: 'nl',
  htmlTitle: 'V4U \u2014 Events 2026',
  chapterEyebrowSuffix: 'V4U Events',
  cover: {
    mark: 'V4U',
    metaLines: ['Voor / V for Unity', 'Verkenning \u00b7 vertrouwelijk', '{TODAY}'],
    eyebrow: 'Verkenning \u00b7 Editie 05',
    title: 'Hoe worden de <em>events</em> van V4U?',
    sub: 'Een verkenning van de events-pijler: kleinschalige ankerpunten in de tijd, welke formats passen, de praktische realiteit van frequentie en capaciteit, een uitrol in drie cirkels, en vier beslispunten voor de klant.',
    bottomLeft: 'vforunity.be',
    badge: 'Formats \u00b7 Ritme \u00b7 Uitrol',
  },
  toc: {
    eyebrow: 'Inhoud',
    title: 'Wat zit erin',
  },
  sections: SECTIONS,
});
