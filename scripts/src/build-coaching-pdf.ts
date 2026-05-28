import { resolve } from 'node:path';
import { buildRapport, ROOT, type Section } from './_rapport-pdf.js';

const SECTIONS: Section[] = [
  {
    id: 'samenvatting',
    number: '00',
    title: 'Samenvatting: de coaching-pijler in \u00e9\u00e9n blik',
    file: '00-samenvatting.md',
    intro: 'Belangrijkste aanbevelingen, wat dit document wel en niet doet, en in welke volgorde te lezen.',
  },
  {
    id: 'wat-is-v4u-coaching',
    number: '01',
    title: 'Wat is V4U-coaching (en wat niet)?',
    file: '10-wat-is-v4u-coaching.md',
    intro: 'Definitie, de vijf leefstijl-domeinen, expliciete afbakening, en de cli\u00ebnt-vraag waar V4U-coaching antwoord op geeft.',
  },
  {
    id: 'trajecten',
    number: '02',
    title: 'Traject-formats: hoe ziet het aanbod eruit?',
    file: '20-trajecten.md',
    intro: 'Drie formats \u2014 intake-only, kort traject (6 weken), doorlopend \u2014 als logische trechter, niet als menu.',
  },
  {
    id: 'praktisch',
    number: '03',
    title: 'Praktische realiteit: prijs, capaciteit, locatie',
    file: '30-praktisch.md',
    intro: 'Wat een coach realistisch kan leveren, indicatieve prijsranges in de BE-markt, locatie-scenario\u2019s en juridische minimumvereisten.',
  },
  {
    id: 'positionering-be',
    number: '04',
    title: 'Positionering in de Belgische markt',
    file: '40-positionering-be.md',
    intro: 'Marktcontext, drie concurrentie-types, V4U-positie in een 2\u00d72 matrix, concrete differentiators en de risico\u2019s die we moeten managen.',
  },
  {
    id: 'ankerwerking',
    number: '05',
    title: 'Ankerwerking: hoe coaching de andere pijlers voedt',
    file: '50-ankerwerking.md',
    intro: 'De vijf concrete kanalen waarlangs coaching shop, members, partners, events en tools commercieel zinvol maakt.',
  },
  {
    id: 'beslispunten',
    number: '06',
    title: 'Beslispunten voor de klant',
    file: '60-beslispunten.md',
    intro: 'Vier beslispunten (C1-C4) die ingevuld moeten zijn vooraleer fase 1 operationeel kan starten.',
  },
];

await buildRapport({
  docsDir: resolve(ROOT, 'docs/v4u/coaching'),
  outPdf: resolve(ROOT, 'attached_assets/V4U-Coaching-Pijler-2026.pdf'),
  outHtml: resolve(ROOT, 'attached_assets/V4U-Coaching-Pijler-2026.html'),
  lang: 'nl',
  htmlTitle: 'V4U \u2014 Coaching-Pijler 2026',
  chapterEyebrowSuffix: 'V4U Coaching-Pijler',
  cover: {
    mark: 'V4U',
    metaLines: ['Voor / V for Unity', 'Verkenning \u00b7 vertrouwelijk', '{TODAY}'],
    eyebrow: 'Verkenning \u00b7 Editie 01',
    title: 'Wat wordt de <em>coaching-pijler</em> van V4U?',
    sub: 'Een verkenning van de motor-pijler: definitie, drie traject-formats, prijszetting en capaciteit voor de BE-markt, ankerwerking met de andere pijlers, en vier beslispunten voor de klant.',
    bottomLeft: 'vforunity.be',
    badge: 'Formats \u00b7 Prijzen \u00b7 Ankerwerking',
  },
  toc: {
    eyebrow: 'Inhoud',
    title: 'Wat zit erin',
  },
  sections: SECTIONS,
});
