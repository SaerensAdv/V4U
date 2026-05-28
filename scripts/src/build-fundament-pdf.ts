import { resolve } from 'node:path';
import { buildRapport, ROOT, type Section } from './_rapport-pdf.js';

const SECTIONS: Section[] = [
  {
    id: 'wat-is-v4u',
    number: '00',
    title: 'Wat is V4U?',
    file: '00-wat-is-v4u.md',
    intro: 'V4U in \u00e9\u00e9n zin, in drie regels en in drie principes \u2014 plus wat het uitdrukkelijk niet is.',
  },
  {
    id: 'filosofie',
    number: '01',
    title: 'De V4U-filosofie',
    file: '10-filosofie.md',
    intro: 'Eenheid van leefstijl, curatie boven assortiment, editorial transparantie \u2014 en de toets die bij elke beslissing gesteld wordt.',
  },
  {
    id: 'pijlers',
    number: '02',
    title: 'De zes pijlers en hun onderlinge relatie',
    file: '20-pijlers.md',
    intro: 'Coaching, shop, lidmaatschap, partners, events, tools \u2014 niet als losse onderdelen, wel als kringloop met onderlinge versterking.',
  },
  {
    id: 'merk-en-toon',
    number: '03',
    title: 'Merk en toon: hoe V4U klinkt en oogt',
    file: '30-merk-en-toon.md',
    intro: 'Het editorial-register, de visuele identiteit, voorbeeldteksten en wat in elke uiting expliciet moet.',
  },
  {
    id: 'wie-en-niet-wie',
    number: '04',
    title: 'Voor wie V4U is (en voor wie niet)',
    file: '40-wie-en-niet-wie.md',
    intro: 'Doelgroep-profiel, anti-doelgroep en de leesbare toets bij twijfel \u2014 als operationeel filter, niet als marketing-oefening.',
  },
];

await buildRapport({
  docsDir: resolve(ROOT, 'docs/v4u/fundament'),
  outPdf: resolve(ROOT, 'attached_assets/V4U-Fundament-en-Visie-2026.pdf'),
  outHtml: resolve(ROOT, 'attached_assets/V4U-Fundament-en-Visie-2026.html'),
  lang: 'nl',
  htmlTitle: 'V4U \u2014 Fundament & Visie 2026',
  chapterEyebrowSuffix: 'V4U Fundament & Visie',
  cover: {
    mark: 'V4U',
    metaLines: ['Voor / V for Unity', 'Fundament-document \u00b7 vertrouwelijk', '{TODAY}'],
    eyebrow: 'Fundament \u00b7 Editie 01',
    title: 'Wat is V4U, voor <em>wie</em> bestaat het, en waarom?',
    sub: 'Het fundament-document dat de andere rapporten in deze kit van context voorziet: visie, filosofie, zes pijlers, merk-toon en de scherpe doelgroep-definitie.',
    bottomLeft: 'vforunity.be',
    badge: 'Visie \u00b7 Pijlers \u00b7 Toon',
  },
  toc: {
    eyebrow: 'Inhoud',
    title: 'Wat zit erin',
  },
  sections: SECTIONS,
});
