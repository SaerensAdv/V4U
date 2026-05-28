import { resolve } from 'node:path';
import { buildRapport, ROOT, type Section } from './_rapport-pdf.js';

const SECTIONS: Section[] = [
  {
    id: 'samenvatting',
    number: '00',
    title: 'Samenvatting: de partner-pijler in \u00e9\u00e9n blik',
    file: '00-samenvatting.md',
    intro: 'Belangrijkste aanbevelingen, wat dit document wel en niet doet, en in welke volgorde te lezen.',
  },
  {
    id: 'wat-is-de-partnerpijler',
    number: '01',
    title: 'Wat is de partner-pijler (en wat niet)?',
    file: '10-wat-is-de-partnerpijler.md',
    intro: 'Definitie, het onderscheid netwerk vs directory, waarom curatie de kern is, en de cli\u00ebnt-vraag waar de pijler antwoord op geeft.',
  },
  {
    id: 'partnertypes',
    number: '02',
    title: 'Welke types partners passen bij V4U?',
    file: '20-partnertypes.md',
    intro: 'Vier categorie\u00ebn kandidaat-partners met fit en aandachtspunten, het curatie-filter, en hoeveel partners bij launch.',
  },
  {
    id: 'model',
    number: '03',
    title: 'Hoe de samenwerking werkt: relationeel en commercieel',
    file: '30-model.md',
    intro: 'De coach als toegangspunt, drie oplopende commerci\u00eble modellen, het integriteits-principe, en wat partner en V4U elkaar geven.',
  },
  {
    id: 'wat-eerst',
    number: '04',
    title: 'Wat eerst, wat later?',
    file: '40-wat-eerst.md',
    intro: 'Een uitrol in drie cirkels \u2014 eerste partners, verdieping, ankerplek-ambitie \u2014 en de valkuil om te vermijden.',
  },
  {
    id: 'beslispunten',
    number: '05',
    title: 'Beslispunten voor de klant',
    file: '50-beslispunten.md',
    intro: 'Vier beslispunten (P1-P4) die scherp moeten zijn voordat de partner-pijler operationeel start.',
  },
];

await buildRapport({
  docsDir: resolve(ROOT, 'docs/v4u/partners'),
  outPdf: resolve(ROOT, 'attached_assets/V4U-Netwerk-en-Partners-2026.pdf'),
  outHtml: resolve(ROOT, 'attached_assets/V4U-Netwerk-en-Partners-2026.html'),
  lang: 'nl',
  htmlTitle: 'V4U \u2014 Netwerk & Partners 2026',
  chapterEyebrowSuffix: 'V4U Netwerk & Partners',
  cover: {
    mark: 'V4U',
    metaLines: ['Voor / V for Unity', 'Verkenning \u00b7 vertrouwelijk', '{TODAY}'],
    eyebrow: 'Verkenning \u00b7 Editie 04',
    title: 'Hoe wordt het <em>partner-netwerk</em> van V4U?',
    sub: 'Een verkenning van de partner-pijler: netwerk in plaats van directory, welke types partners passen, hoe de samenwerking relationeel en commercieel werkt, een uitrol in drie cirkels, en vier beslispunten voor de klant.',
    bottomLeft: 'vforunity.be',
    badge: 'Curatie \u00b7 Model \u00b7 Uitrol',
  },
  toc: {
    eyebrow: 'Inhoud',
    title: 'Wat zit erin',
  },
  sections: SECTIONS,
});
