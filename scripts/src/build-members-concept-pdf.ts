import { resolve } from 'node:path';
import { buildRapport, ROOT, type Section } from './_rapport-pdf.js';

const SECTIONS: Section[] = [
  {
    id: 'vraagstuk',
    number: '00',
    title: 'Het vraagstuk: wat zit er \u00edn een lidmaatschap?',
    file: '00-vraagstuk.md',
    intro: 'Waarom dit een concept-document is, de herkadering van \u201clidmaatschap = toetreden tot een gemeenschap\u201d, en hoe het stuk gelezen moet worden.',
  },
  {
    id: 'belevingsgebieden',
    number: '01',
    title: 'Zes belevingsgebieden',
    file: '10-belevingsgebieden.md',
    intro: 'Het volledige menu: ankerplek, content, gemeenschap, toegang, netwerk en tools \u2014 elk met concrete offerings en een inschatting van zwaarte.',
  },
  {
    id: 'leden-reis',
    number: '02',
    title: 'De leden-reis: hoe voelt een maand als lid?',
    file: '20-leden-reis.md',
    intro: 'Hetzelfde menu verteld als beleving \u2014 aankomen, verdiepen, verbinden, terugkijken \u2014 om de abstractie concreet te maken.',
  },
  {
    id: 'gelaagdheid',
    number: '03',
    title: 'Gelaagdheid: hoe verhoudt dit zich tot de tiers?',
    file: '30-gelaagdheid.md',
    intro: 'De belevingsgebieden gelegd over de al gekozen Founder\u2019s Circle / Premium-structuur, met founder-voordelen die over oprichterschap gaan \u2014 niet over korting.',
  },
  {
    id: 'wat-eerst',
    number: '04',
    title: 'Wat eerst? Tegen het verzuip-gevoel',
    file: '40-wat-eerst.md',
    intro: 'Drie uitrol-cirkels \u2014 kernpakket, verdieping, ankerplek-ambitie \u2014 zodat je \u00e9\u00e9n complete laag tegelijk bouwt in plaats van alles ineens.',
  },
  {
    id: 'keuzes',
    number: '05',
    title: 'Keuzes voor jou',
    file: '50-keuzes.md',
    intro: 'Vijf richtinggevende vragen om op te reageren, plus hoe we vanaf hier verder gaan. Geen huiswerk \u2014 vertrekpunten.',
  },
];

await buildRapport({
  docsDir: resolve(ROOT, 'docs/v4u/members-concept'),
  outPdf: resolve(ROOT, 'attached_assets/V4U-Lidmaatschap-Concept-2026.pdf'),
  outHtml: resolve(ROOT, 'attached_assets/V4U-Lidmaatschap-Concept-2026.html'),
  lang: 'nl',
  htmlTitle: 'V4U \u2014 Lidmaatschap Concept 2026',
  chapterEyebrowSuffix: 'V4U Lidmaatschap-concept',
  cover: {
    mark: 'V4U',
    metaLines: ['Voor / V for Unity', 'Concept \u00b7 ter inspiratie', '{TODAY}'],
    eyebrow: 'Concept \u00b7 Editie 01',
    title: 'Wat zit er <em>binnen</em> een V4U-lidmaatschap?',
    sub: 'Een concept ter inspiratie: niet welk model of welke prijs, maar wat een lid feitelijk beleeft. Zes belevingsgebieden, een leden-reis, en een uitrol in drie cirkels tegen het verzuip-gevoel.',
    bottomLeft: 'vforunity.be',
    badge: 'Beleving \u00b7 Menu \u00b7 Volgorde',
  },
  toc: {
    eyebrow: 'Inhoud',
    title: 'Wat zit erin',
  },
  sections: SECTIONS,
});
