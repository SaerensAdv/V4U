import { resolve } from 'node:path';
import { buildRapport, ROOT, type Section } from './_rapport-pdf.js';

const SECTIONS: Section[] = [
  {
    id: 'samenvatting',
    number: '00',
    title: 'Samenvatting: de ledenchatbot in \u00e9\u00e9n blik',
    file: '00-samenvatting.md',
    intro: 'Belangrijkste keuzes uit de brainstorm, wat dit document wel en niet doet, en in welke volgorde te lezen.',
  },
  {
    id: 'wat-is-de-chatbot',
    number: '01',
    title: 'Wat is de ledenchatbot (en wat niet)?',
    file: '10-wat-is-de-chatbot.md',
    intro: 'Definitie (metgezel + reflectie), de rol die hij bewust niet vervult, het principe verlengen-niet-vervangen, en de cli\u00ebnt-vraag waar hij antwoord op geeft.',
  },
  {
    id: 'inzicht-en-privacy',
    number: '02',
    title: 'Inzicht & privacy: leren zonder vertrouwen te schaden',
    file: '20-inzicht-en-privacy.md',
    intro: 'De spanning eerlijk benoemd, het hybride inzicht-model, twee soorten inzicht (per lid + gemeenschap), en de GDPR-fundamenten.',
  },
  {
    id: 'bronnen-en-vangrails',
    number: '03',
    title: 'Kennisbronnen & vangrails: persoonlijk \u00e9n betrouwbaar',
    file: '30-bronnen-en-vangrails.md',
    intro: 'De vijf kennisbronnen met fasering, vier vangrails (incl. de anti-hallucinatie-realiteit en de medische grens), en hoe ze samenwerken.',
  },
  {
    id: 'wat-eerst',
    number: '04',
    title: 'Wat eerst, wat later?',
    file: '40-wat-eerst.md',
    intro: 'Voorwaarden vooraf, een uitrol in drie cirkels \u2014 licht startpunt, volwaardige metgezel, vlaggenschip \u2014 en de valkuil om te vermijden.',
  },
  {
    id: 'beslispunten',
    number: '05',
    title: 'Beslispunten voor de klant',
    file: '50-beslispunten.md',
    intro: 'Vijf beslispunten (CB1-CB5) die de brainstorm-keuzes bevestigen en de resterende open keuzes scherp stellen.',
  },
];

await buildRapport({
  docsDir: resolve(ROOT, 'docs/v4u/chatbot'),
  outPdf: resolve(ROOT, 'attached_assets/V4U-Ledenchatbot-Verkenning-2026.pdf'),
  outHtml: resolve(ROOT, 'attached_assets/V4U-Ledenchatbot-Verkenning-2026.html'),
  lang: 'nl',
  htmlTitle: 'V4U \u2014 Ledenchatbot Verkenning 2026',
  chapterEyebrowSuffix: 'V4U Ledenchatbot',
  cover: {
    mark: 'V4U',
    metaLines: ['Voor / V for Unity', 'Verkenning \u00b7 horizon jaar 2+ \u00b7 vertrouwelijk', '{TODAY}'],
    eyebrow: 'Verkenning \u00b7 Horizon-ambitie',
    title: 'Een <em>persoonlijke metgezel</em> na login?',
    sub: 'Een verkenning van een ledenchatbot voor V4U: een metgezel tussen sessies die het lid kent en zijn reflectie spiegelt, een hybride inzicht-model dat vertrouwen bewaart, strakke vangrails tegen hallucinatie en medisch advies, en vijf beslispunten voor de klant. Horizon-ambitie voor jaar 2+ \u2014 nu vastgelegd, nog niet gebouwd.',
    bottomLeft: 'vforunity.be',
    badge: 'Rol \u00b7 Inzicht & privacy \u00b7 Vangrails',
  },
  toc: {
    eyebrow: 'Inhoud',
    title: 'Wat zit erin',
  },
  sections: SECTIONS,
});
