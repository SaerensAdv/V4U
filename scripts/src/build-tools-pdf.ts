import { resolve } from 'node:path';
import { buildRapport, ROOT, type Section } from './_rapport-pdf.js';

const SECTIONS: Section[] = [
  {
    id: 'samenvatting',
    number: '00',
    title: 'Samenvatting: de tools-pijler in \u00e9\u00e9n blik',
    file: '00-samenvatting.md',
    intro: 'Belangrijkste aanbevelingen, wat dit document wel en niet doet, en in welke volgorde te lezen.',
  },
  {
    id: 'wat-zijn-v4u-tools',
    number: '01',
    title: 'Wat is een V4U-tool (en wat niet)?',
    file: '10-wat-zijn-v4u-tools.md',
    intro: 'Definitie, waarom tools ertoe doen, het onderscheid hulpmiddel vs techniek-showcase, en de cli\u00ebnt-vraag waar de pijler antwoord op geeft.',
  },
  {
    id: 'kandidaat-tools',
    number: '02',
    title: 'Welke tools zijn denkbaar?',
    file: '20-kandidaat-tools.md',
    intro: 'Zes kandidaat-tools met zwaarte en fit, van lichte zelftest tot zware biomarker-meting, en het kandidaat-overzicht.',
  },
  {
    id: 'bouwen-vs-kopen',
    number: '03',
    title: 'Bouwen vs kopen, en de zwaarte-afweging',
    file: '30-bouwen-vs-kopen.md',
    intro: 'De drie opties zelf bouwen / integreren / aanbevelen, de beslisboom, de 80/20-regel en de koppeling als waarde-toets.',
  },
  {
    id: 'wat-eerst',
    number: '04',
    title: 'Wat eerst, wat later?',
    file: '40-wat-eerst.md',
    intro: 'Een uitrol in drie cirkels \u2014 lichte start, verdieping, zware ambitie \u2014 en de valkuil om te vermijden.',
  },
  {
    id: 'beslispunten',
    number: '05',
    title: 'Beslispunten voor de klant',
    file: '50-beslispunten.md',
    intro: 'Vier beslispunten (TL1-TL4) die scherp moeten zijn voordat de tools-pijler operationeel start.',
  },
];

await buildRapport({
  docsDir: resolve(ROOT, 'docs/v4u/tools'),
  outPdf: resolve(ROOT, 'attached_assets/V4U-Tools-2026.pdf'),
  outHtml: resolve(ROOT, 'attached_assets/V4U-Tools-2026.html'),
  lang: 'nl',
  htmlTitle: 'V4U \u2014 Tools 2026',
  chapterEyebrowSuffix: 'V4U Tools',
  cover: {
    mark: 'V4U',
    metaLines: ['Voor / V for Unity', 'Verkenning \u00b7 vertrouwelijk', '{TODAY}'],
    eyebrow: 'Verkenning \u00b7 Editie 06',
    title: 'Hoe worden de <em>tools</em> van V4U?',
    sub: 'Een verkenning van de tools-pijler: de zelf-meet-laag, welke tools denkbaar zijn, de afweging bouwen vs kopen, een uitrol in drie cirkels van licht naar zwaar, en vier beslispunten voor de klant.',
    bottomLeft: 'vforunity.be',
    badge: 'Kandidaten \u00b7 Bouwen vs kopen \u00b7 Uitrol',
  },
  toc: {
    eyebrow: 'Inhoud',
    title: 'Wat zit erin',
  },
  sections: SECTIONS,
});
