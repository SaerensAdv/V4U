import { resolve } from 'node:path';
import { buildRapport, ROOT, type Section } from './_rapport-pdf.js';

const SECTIONS: Section[] = [
  {
    id: 'context',
    number: '00',
    title: 'Context & scope van dit document',
    file: '00-context.md',
    intro: 'Voor wie dit document is, waarom een aparte roadmap, en wat het niet is.',
  },
  {
    id: 'faseplan',
    number: '01',
    title: 'Het faseplan in vogelvlucht',
    file: '10-faseplan.md',
    intro: 'Vijf fases — voorbereiding, coaching-pijler, shop, members + cashback, partners/events/tools — elk met scope, tijdsbeslag en startvoorwaarden.',
  },
  {
    id: 'fase-1-detail',
    number: '02',
    title: 'Fase 1 in detail: wat krijgt de klant concreet?',
    file: '20-fase-1-detail.md',
    intro: 'De drie deelleverbaarheden van fase 1, wat de klant zelf aanlevert, en de definitie van "klaar".',
  },
  {
    id: 'beslispunten',
    number: '03',
    title: 'Beslispunten voor de klant',
    file: '30-beslispunten.md',
    intro: 'Werkbare checklist van álle beslissingen, gegroepeerd per fase en geordend naar urgentie.',
  },
];

await buildRapport({
  docsDir: resolve(ROOT, 'docs/v4u/roadmap-klant'),
  outPdf: resolve(ROOT, 'attached_assets/V4U-Roadmap-voor-de-Klant-2026.pdf'),
  outHtml: resolve(ROOT, 'attached_assets/V4U-Roadmap-voor-de-Klant-2026.html'),
  lang: 'nl',
  htmlTitle: 'V4U \u2014 Roadmap voor de Klant 2026',
  chapterEyebrowSuffix: 'V4U Roadmap voor de Klant',
  cover: {
    mark: 'V4U',
    metaLines: ['Voor / V for Unity', 'Werkdocument \u00b7 vertrouwelijk', '{TODAY}'],
    eyebrow: 'Werkdocument \u00b7 Editie 01',
    title: 'Wat bouwen we, in <em>welke volgorde</em>, en wat komt later?',
    sub: 'Een eerlijke roadmap die V4U-budget tegen V4U-ambitie zet: vijf fases, vier evaluatiemomenten, en een lange lijst beslispunten die de klant zelf in de hand houdt.',
    bottomLeft: 'vforunity.be',
    badge: 'Fases \u00b7 Beslispunten \u00b7 Scope',
  },
  toc: {
    eyebrow: 'Inhoud',
    title: 'Wat zit erin',
  },
  sections: SECTIONS,
});
