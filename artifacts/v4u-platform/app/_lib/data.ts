import {
  Brain,
  ShoppingBag,
  UsersThree,
  Handshake,
  CalendarHeart,
  Toolbox,
  Flask,
  Barbell,
  Leaf,
  BowlFood,
  BookOpen,
  Sparkle,
  MedalMilitary,
} from '@phosphor-icons/react/dist/ssr';
import type { Icon } from '@phosphor-icons/react';

export type V4UIcon = Icon;

export type NavItem = { label: string; href?: string; live?: boolean; tip?: string };
export const navItems: NavItem[] = [
  { label: 'Lifestyle Coaching', live: true, href: '/coaching' },
  { label: 'Shop', tip: 'Binnenkort · Q3 2026' },
  { label: 'Members/Affiliates', tip: 'Binnenkort · Q4 2026' },
  { label: 'Partners', tip: 'Binnenkort · 2027' },
  { label: 'Events', tip: 'Binnenkort · 2027' },
  { label: 'Tools & Extra', tip: 'Binnenkort beschikbaar' },
];

export type EcoCard = { num: string; icon: V4UIcon; title: string; body: string; tag: string };
export const ecoCards: EcoCard[] = [
  { num: '01', icon: Brain, title: 'Lifestyle & Longevity Coaching', body: 'Reset eerst — terug naar wie je werkelijk bent. Daarna ontdek je je echte mogelijkheden en bouwen we verder op jouw thema: loopbaan, burn-out, energie, ondernemer-balans.', tag: 'Live' },
  { num: '02', icon: ShoppingBag, title: 'De Webshop', body: 'Supplementen, sportvoeding, wellness en programma\'s die we zelf gebruiken en goed vinden.', tag: 'Q3 2026' },
  { num: '03', icon: UsersThree, title: 'Members & Affiliates', body: 'Eén lidmaatschap met cashback, ledenkortingen en het ambassador-programma. Investeren in jezelf wordt zo voordeliger.', tag: 'Q3 2026' },
  { num: '04', icon: Handshake, title: 'Partners', body: 'Winkels, webshops, voedingsconsulenten en studio\'s die mee in het netwerk stappen. Samen bereik je meer mensen, zonder concurrentie onderling.', tag: 'Q4 2026' },
  { num: '05', icon: CalendarHeart, title: 'Events & Catering', body: 'Seminars, retreats en eigen traiteur (KBO) voor wie samen wil komen.', tag: '2027' },
  { num: '06', icon: Toolbox, title: 'Tools & Extra', body: 'Een eigen app, podcast en community-platform om de beweging te dragen.', tag: 'Later' },
];

export type ShopCat = { icon: V4UIcon; label: string; from: string; desc: string };
export const shopCats: ShopCat[] = [
  { icon: Flask, label: 'Supplementen', from: '€19', desc: 'Met klinische onderbouwing.' },
  { icon: Barbell, label: 'Sport- & Dieetvoeding', from: '€14', desc: 'Voor wie écht traint en eet voor doelen.' },
  { icon: Leaf, label: 'Wellness & Verzorging', from: '€22', desc: 'Natuurlijke verzorging voor lichaam en huid.' },
  { icon: BowlFood, label: 'Voeding-bundels', from: '€29', desc: 'Wekelijkse pakketten met voedingsadvies.' },
  { icon: BookOpen, label: 'Coaching-programma\'s', from: '€89', desc: 'Zelfstudie naast je 1-op-1 begeleiding.' },
  { icon: Sparkle, label: 'Mind-essentials', from: '€16', desc: 'Basics voor slaap, focus en herstel.' },
];

export type CashbackStep = { num: string; title: string; body: string };
export const cashbackSteps: CashbackStep[] = [
  { num: '01', title: 'Word lid', body: 'Gratis basis-account of betaald lidmaatschap met directe ledenkorting.' },
  { num: '02', title: 'Spaar bij elke aankoop', body: 'Punten op shop, programma\'s, partner-aankopen, en als ambassador via je netwerk.' },
  { num: '03', title: 'Verzilver of cash uit', body: 'Als korting bij volgende aankoop, of vanaf 5.000 punten cashback uitbetaling.' },
];

export type PartnerRole = { icon: V4UIcon; role: string; desc: string; cta: string };
export const partnerRoles: PartnerRole[] = [
  { icon: Handshake, role: 'Partner', desc: 'Winkels, webshops, voedingsconsulenten, yoga-studio\'s en sportcentra die de community willen bereiken.', cta: 'Word partner' },
  { icon: MedalMilitary, role: 'Consulent', desc: 'Zelfstandige coaches en specialisten die onder de V4U-vlag werken — toegang tot leden, tools en cashback-streams.', cta: 'Word consulent' },
];

export type EventEntry = { date: string; month: string; city: string; type: string; spots: string };
export const events: EventEntry[] = [
  { date: '12.06', month: 'JUN', city: 'Antwerpen', type: 'Stilte-retreat', spots: '12 plekken' },
  { date: '04.07', month: 'JUL', city: 'Gent', type: 'Mind & Body workshop', spots: '24 plekken' },
  { date: '21.09', month: 'SEP', city: 'Brussel', type: 'Founders dinner — Catering V4U', spots: '40 plekken' },
];

export type RoadmapEntry = { phase: string; label: string; title: string; desc: string; status: 'live' | 'next' | 'planned' | 'future' };
export const roadmap: RoadmapEntry[] = [
  { phase: 'I', label: 'Nu live', title: 'Lifestyle Coaching', desc: 'Mentaal, fysiek, voeding, sport, longevity.', status: 'live' },
  { phase: 'II', label: 'Q3 2026', title: 'Shop & Members/Affiliates', desc: 'Producten + lidmaatschap met cashback en ambassador-programma.', status: 'next' },
  { phase: 'III', label: 'Q4 2026', title: 'Partners-netwerk', desc: 'Winkels, consulenten en studio\'s sluiten aan op het platform.', status: 'planned' },
  { phase: 'IV', label: '2027', title: 'Events, Seminars & Catering', desc: 'Eigen evenementen + KBO traiteur-tak.', status: 'planned' },
  { phase: 'V', label: 'Later', title: 'Tools & Extra — App, Podcast', desc: 'Community-platform en eigen media-kanaal.', status: 'future' },
];

export type Tier = { name: string; price: string; period: string; tagline: string; features: string[]; featured: boolean };
export const tiers: Tier[] = [
  {
    name: 'Vrij',
    price: '€0',
    period: '/maand',
    tagline: 'Verken het platform',
    features: ['Toegang shop & community', 'Basis ledenprijzen', '1× / 1.000 cashback-multiplier', 'Geen lidmaatschapskosten'],
    featured: false,
  },
  {
    name: 'Member',
    price: '€19',
    period: '/maand',
    tagline: 'De beweging instappen',
    features: ['-15% op de hele shop', '2× cashback-multiplier', 'Maandelijkse community-call', 'Vroege toegang tot events', 'Toegang tot consulenten-netwerk'],
    featured: true,
  },
  {
    name: 'Inner Circle',
    price: '€89',
    period: '/maand',
    tagline: '1-op-1 + alle voordelen',
    features: ['Alles van Member', 'Wekelijkse coaching-sessie', '-25% shop · 3× cashback', 'Persoonlijk voedingsplan', 'Direct line met de oprichter'],
    featured: false,
  },
];

export type FaqItem = { q: string; a: string };
export const faqItems: FaqItem[] = [
  { q: 'Is dit nu coaching of een webshop?', a: 'Het is een platform. Coaching is de eerste pijler die staat. Shop, members/affiliates, partners, events en tools & extra bouwen we publiek mee op — je krijgt vroege toegang als lid.' },
  { q: 'Waarom de naam V4U / Vforunity.be?', a: 'V staat voor Veritas, Verbondenheid, Vertrouwen en Verantwoordelijkheid. 4 voor een stabiel fundament. Unity voor eendracht. Vforunity.be is het thuis van die filosofie.' },
  { q: 'Vervangt dit traditionele therapie?', a: 'Nee. We werken náást reguliere zorg, niet erin. Als wij iemand niet kunnen helpen, verwijzen we eerlijk door — ook als daar voor ons niets aan verdient.' },
  { q: 'Wat als ik enkel iets wil kopen, geen lid?', a: 'Mag. De shop is straks toegankelijk voor iedereen — leden krijgen alleen voordeligere prijzen en cashback-multiplier.' },
  { q: 'Hoe word ik partner of consulent?', a: 'Vanaf Q4 2026 — schrijf je nu in voor de wachtlijst, dan krijg je first-mover voorwaarden.' },
];

export type FooterLink = { label: string; href?: string };
export type FooterCol = { title: string; links: FooterLink[] };
export const footerCols: FooterCol[] = [
  {
    title: 'Platform',
    links: [
      { label: 'Lifestyle Coaching', href: '/coaching' },
      { label: 'Shop' },
      { label: 'Members/Affiliates' },
      { label: 'Partners' },
      { label: 'Events' },
      { label: 'Tools & Extra' },
    ],
  },
  {
    title: 'Filosofie',
    links: [
      { label: 'V · 4 · Unity' },
      { label: 'Founder-verhaal' },
      { label: 'Roadmap' },
      { label: 'Lifestyle & Longevity' },
    ],
  },
  {
    title: 'Word lid',
    links: [
      { label: 'Vrij account' },
      { label: 'Member' },
      { label: 'Inner Circle' },
      { label: 'Partner worden' },
      { label: 'Consulent worden' },
    ],
  },
  {
    title: 'Juridisch',
    links: [
      { label: 'Privacybeleid', href: '/privacy' },
      { label: 'Algemene voorwaarden', href: '/algemene-voorwaarden' },
      { label: 'Cookiebeleid', href: '/cookies' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'info@vforunity.be', href: 'mailto:info@vforunity.be' },
      { label: 'BTW BE0642.360.526' },
    ],
  },
];
