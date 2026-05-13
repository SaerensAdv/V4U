import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, Check, Plus,
  Brain, Activity, Apple, Moon, Dumbbell, Sparkles,
  ShoppingBag, Coins, Network, Calendar, Compass, Mic,
  Leaf, FlaskConical, Wheat, BookOpen, Heart,
  Users, Handshake, Award, MapPin, Utensils,
  CircleDot
} from 'lucide-react';

const c = {
  ink: '#F4F1EA',
  inkDeep: '#E8E1D2',
  bone: '#0A0E2E',
  boneDeep: '#06082A',
  surface: '#141A3F',
  cardBorder: 'rgba(123, 79, 255, 0.28)',
  blue: '#4FC3FF',
  blueDeep: '#3B9EFF',
  blueTint: '#7B4FFF',
  sec: '#9BA9D6',
  secMuted: '#6E7AB3',
  warm: '#C5CFEB',
  border: 'rgba(180, 200, 255, 0.10)',
  borderStrong: 'rgba(180, 200, 255, 0.22)',
  neon: '#FF6B2C'
};

const ease = [0.22, 1, 0.36, 1] as const;

const BEVESTIGING_URL = '/v4u-bevestiging/';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

.v4uco { font-family: 'Inter', system-ui, sans-serif; color: ${c.ink}; background: ${c.bone}; -webkit-font-smoothing: antialiased; font-weight: 400; position: relative; }
.v4uco-cosmic-bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; background:
  radial-gradient(ellipse 60% 50% at 18% 12%, rgba(123, 79, 255, 0.42), transparent 60%),
  radial-gradient(ellipse 55% 45% at 82% 28%, rgba(79, 195, 255, 0.32), transparent 60%),
  radial-gradient(ellipse 70% 50% at 50% 95%, rgba(255, 107, 44, 0.14), transparent 65%),
  radial-gradient(ellipse 40% 35% at 90% 80%, rgba(168, 85, 247, 0.22), transparent 60%);
  filter: blur(2px); }
.v4uco-stars { position: fixed; inset: 0; z-index: 0; pointer-events: none; opacity: 0.55;
  background-image:
    radial-gradient(1px 1px at 12% 18%, #fff, transparent),
    radial-gradient(1px 1px at 28% 62%, #cfe6ff, transparent),
    radial-gradient(1.5px 1.5px at 47% 24%, #fff, transparent),
    radial-gradient(1px 1px at 63% 78%, #cfe6ff, transparent),
    radial-gradient(1px 1px at 78% 14%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 88% 56%, #fff, transparent),
    radial-gradient(1px 1px at 8% 86%, #cfe6ff, transparent),
    radial-gradient(1px 1px at 35% 92%, #fff, transparent),
    radial-gradient(1.5px 1.5px at 56% 48%, #cfe6ff, transparent),
    radial-gradient(1px 1px at 72% 38%, #fff, transparent),
    radial-gradient(1px 1px at 22% 44%, #fff, transparent),
    radial-gradient(1px 1px at 92% 92%, #cfe6ff, transparent);
  background-size: 100% 100%; animation: v4uco-twinkle 6s ease-in-out infinite alternate; }
@keyframes v4uco-twinkle { from { opacity: 0.35; } to { opacity: 0.7; } }
.v4uco > section, .v4uco > nav, .v4uco > footer, .v4uco > div { position: relative; z-index: 1; }
.v4uco-display { font-family: 'Instrument Serif', serif; font-weight: 400; letter-spacing: -0.02em; line-height: 1.04; }
.v4uco-italic { font-family: 'Instrument Serif', serif; font-style: italic; font-weight: 400; }
.v4uco-mono { font-family: 'JetBrains Mono', monospace; }
.v4uco-eyebrow { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: ${c.blue}; }
.v4uco-pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border: 1px solid ${c.border}; border-radius: 999px; font-size: 12px; background: ${c.surface}; color: ${c.ink}; }
.v4uco-btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 22px; border-radius: 999px; font-weight: 500; font-size: 14px; transition: transform 0.2s ${ease.join(',')}, background 0.2s, color 0.2s, border-color 0.2s; cursor: pointer; border: 0; font-family: 'Inter', sans-serif; text-decoration: none; }
.v4uco-btn-primary { background: ${c.blue}; color: ${c.surface}; }
.v4uco-btn-primary:hover { background: ${c.blueDeep}; transform: translateY(-1px); }
.v4uco-btn-ghost { background: transparent; color: ${c.ink}; border: 1px solid rgba(11, 26, 46, 0.25); }
.v4uco-btn-ghost:hover { background: ${c.ink}; color: ${c.bone}; border-color: ${c.ink}; }
.v4uco-card { background: ${c.surface}; border: 1px solid ${c.cardBorder}; border-radius: 18px; padding: 28px; transition: transform 0.4s ${ease.join(',')}, border-color 0.3s, box-shadow 0.3s; }
.v4uco-card:hover { transform: translateY(-3px); border-color: rgba(42, 95, 191, 0.30); box-shadow: 0 12px 30px -18px rgba(42, 95, 191, 0.35), 0 0 0 4px rgba(215, 226, 242, 0.45); }
.v4uco-divider { height: 1px; background: ${c.border}; width: 100%; }
.v4uco-marquee { overflow: hidden; }
.v4uco-marquee-track { display: inline-flex; gap: 3rem; animation: v4uco-scroll 40s linear infinite; }
@keyframes v4uco-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.v4uco-link { color: ${c.ink}; text-decoration: none; position: relative; }
.v4uco-link::after { content: ''; position: absolute; left: 0; bottom: -2px; width: 0; height: 1px; background: currentColor; transition: width 0.3s ${ease.join(',')}; }
.v4uco-link:hover::after { width: 100%; }
.v4uco-ring { animation: v4uco-spin 60s linear infinite; transform-origin: center; }
@keyframes v4uco-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.v4uco-orbit { animation: v4uco-spin 80s linear infinite reverse; transform-origin: center; }
.v4uco details > summary::-webkit-details-marker { display: none; }
@media (max-width: 760px) {
  .v4uco-hide-mobile { display: none !important; }
}
`;

const useFonts = () => {
  useEffect(() => {
    const id = 'v4u-cosmos-fonts';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.innerHTML = FONTS;
    document.head.appendChild(style);
  }, []);
};

// ─────────────────────────────────────────────────────
// Ecosystem ring SVG (hero) — azure skin
// ─────────────────────────────────────────────────────
const EcoRing: React.FC = () => {
  const pillars = [
    { label: 'COACHING', icon: Brain },
    { label: 'SHOP', icon: ShoppingBag },
    { label: 'CASHBACK', icon: Coins },
    { label: 'NETWERK', icon: Network },
    { label: 'EVENTS', icon: Calendar },
    { label: 'TOOLS', icon: Compass }
  ];
  const R = 158;
  const cx = 220;
  const cy = 220;

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 460, aspectRatio: '1', margin: '0 auto' }}>
      <svg viewBox="0 0 440 440" style={{ width: '100%', height: 'auto', display: 'block' }} preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="v4uco-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor={c.blueTint} stopOpacity="0.7" />
            <stop offset="60%" stopColor={c.blueTint} stopOpacity="0" />
          </radialGradient>
          <pattern id="v4uco-dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.7" fill={c.sec} opacity="0.35" />
          </pattern>
        </defs>

        <rect width="440" height="440" fill="url(#v4uco-dots)" />
        <circle cx={cx} cy={cy} r={195} fill="url(#v4uco-glow)" />

        <g className="v4uco-ring">
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={c.ink} strokeWidth="1" strokeDasharray="2 6" opacity="0.4" />
          <circle cx={cx} cy={cy} r={R - 30} fill="none" stroke={c.sec} strokeWidth="1" opacity="0.35" />
        </g>

        <g className="v4uco-orbit">
          <circle cx={cx + R} cy={cy} r="3" fill={c.blue} />
          <circle cx={cx - R} cy={cy} r="2" fill={c.sec} />
          <circle cx={cx} cy={cy + R} r="2.5" fill={c.ink} />
        </g>

        {/* Center mark — V·4·U */}
        <g>
          <circle cx={cx} cy={cy} r="58" fill={c.ink} />
          <text x={cx} y={cy + 6} textAnchor="middle" fill={c.bone} style={{ fontFamily: 'Instrument Serif, serif', fontSize: 32, letterSpacing: '0.02em' }}>V · 4 · U</text>
          <text x={cx} y={cy + 28} textAnchor="middle" fill={c.blueTint} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8, letterSpacing: '0.3em' }}>VFORUNITY.BE</text>
        </g>
      </svg>

      {/* Floating pillar labels positioned absolutely */}
      {pillars.map((p, i) => {
        const angle = (i / pillars.length) * 2 * Math.PI - Math.PI / 2;
        const x = 50 + (R / 440) * 100 * Math.cos(angle);
        const y = 50 + (R / 440) * 100 * Math.sin(angle);
        const Icon = p.icon;
        return (
          <div
            key={p.label}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              transform: 'translate(-50%, -50%)',
              background: c.surface,
              border: `1px solid ${c.cardBorder}`,
              borderRadius: 999,
              padding: '6px 12px 6px 8px',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 10,
              letterSpacing: '0.18em',
              color: c.ink,
              boxShadow: '0 2px 10px rgba(11, 26, 46, 0.08)'
            }}
          >
            <Icon size={12} color={c.blue} strokeWidth={1.8} />
            {p.label}
          </div>
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────
const V4UCosmos: React.FC = () => {
  useFonts();

  const navLinks = ['Platform', 'Shop', 'Cashback', 'Netwerk', 'Events', 'Coaching', 'Tools'];

  const ecoCards = [
    { num: '01', icon: Brain, title: 'Reality Coaching', body: 'Mentaal, fysiek, voeding, slaap, sport. Persoonlijke begeleiding voor particulieren en ondernemers.', tag: 'Live' },
    { num: '02', icon: ShoppingBag, title: 'De Webshop', body: 'Supplementen, sportvoeding, wellness en programma\'s — geselecteerd, niet vergaard.', tag: 'Q3 2026' },
    { num: '03', icon: Coins, title: 'Unity Cashback', body: 'Een puntensysteem dat investeren in jezelf goedkoper maakt. Eendracht tegen inflatie.', tag: 'Q3 2026' },
    { num: '04', icon: Network, title: 'Het Netwerk', body: 'Partners, consulenten en ambassadors die samen één community vormen.', tag: 'Q4 2026' },
    { num: '05', icon: Calendar, title: 'Events & Catering', body: 'Seminars, retreats en eigen traiteur (KBO) voor wie samen wil komen.', tag: '2027' },
    { num: '06', icon: Compass, title: 'Tools & Podcast', body: 'Een eigen app, podcast en community-platform om de beweging te dragen.', tag: 'Later' }
  ];

  const shopCats = [
    { icon: FlaskConical, label: 'Supplementen', from: '€19', desc: 'Klinisch onderbouwd, geen modegrillen' },
    { icon: Wheat, label: 'Sport- & Dieetvoeding', from: '€14', desc: 'Voor wie écht traint en eet voor doelen' },
    { icon: Leaf, label: 'Wellness & Verzorging', from: '€22', desc: 'Voor lichaam en huid — natuurlijk eerst' },
    { icon: Apple, label: 'Voeding-bundels', from: '€29', desc: 'Wekelijkse pakketten met voedingsadvies' },
    { icon: BookOpen, label: 'Coaching-programma\'s', from: '€89', desc: 'Zelfstudie naast je 1-op-1 begeleiding' },
    { icon: Heart, label: 'Mind-essentials', from: '€16', desc: 'Slaap, focus, herstel — bewezen basics' }
  ];

  const cashbackSteps = [
    { num: '01', title: 'Word lid', body: 'Gratis basis-account of betaald lidmaatschap met directe ledenkorting.' },
    { num: '02', title: 'Spaar bij elke aankoop', body: 'Punten op shop, programma\'s, partner-aankopen, en als ambassador via je netwerk.' },
    { num: '03', title: 'Verzilver of cash uit', body: 'Als korting bij volgende aankoop, of vanaf 5.000 punten cashback uitbetaling.' }
  ];

  const networkRoles = [
    { icon: Handshake, role: 'Partner', desc: 'Winkels, webshops, voedingsconsulenten, yoga-studio\'s en sportcentra die de community willen bereiken.', cta: 'Word partner' },
    { icon: Award, role: 'Consulent', desc: 'Zelfstandige coaches en specialisten die onder de V4U-vlag werken — toegang tot leden, tools en cashback-streams.', cta: 'Word consulent' },
    { icon: Users, role: 'Ambassador', desc: 'Leden die nieuwe leden aanbrengen of content delen, en mee-delen in de groei via ambassador-cashback.', cta: 'Word ambassador' }
  ];

  const events = [
    { date: '12.06', month: 'JUN', city: 'Antwerpen', type: 'Stilte-retreat', spots: '12 plekken' },
    { date: '04.07', month: 'JUL', city: 'Gent', type: 'Mind & Body workshop', spots: '24 plekken' },
    { date: '21.09', month: 'SEP', city: 'Brussel', type: 'Founders dinner — Catering V4U', spots: '40 plekken' }
  ];

  const roadmap = [
    { phase: 'I', label: 'Nu live', title: 'Lifestyle Coaching', desc: 'Mentaal, fysiek, voeding, sport, longevity.', status: 'live' },
    { phase: 'II', label: 'Q3 2026', title: 'Webshop & Cashback', desc: 'Producten + Unity-puntensysteem voor leden.', status: 'next' },
    { phase: 'III', label: 'Q4 2026', title: 'Netwerk & Affiliate', desc: 'Partners, consulenten, ambassador-program.', status: 'planned' },
    { phase: 'IV', label: '2027', title: 'Events, Seminars & Catering', desc: 'Eigen evenementen + KBO traiteur-tak.', status: 'planned' },
    { phase: 'V', label: 'Later', title: 'Tools, App & Podcast', desc: 'Community-platform en eigen media-kanaal.', status: 'future' }
  ];

  const tiers = [
    {
      name: 'Vrij',
      price: '€0',
      period: '/maand',
      tagline: 'Verken het platform',
      features: ['Toegang shop & community', 'Basis ledenprijzen', '1× / 1.000 cashback-multiplier', 'Geen lidmaatschapskosten'],
      featured: false
    },
    {
      name: 'Member',
      price: '€19',
      period: '/maand',
      tagline: 'De beweging instappen',
      features: ['-15% op de hele shop', '2× cashback-multiplier', 'Maandelijkse community-call', 'Vroege toegang tot events', 'Toegang tot consulenten-netwerk'],
      featured: true
    },
    {
      name: 'Inner Circle',
      price: '€89',
      period: '/maand',
      tagline: '1-op-1 + alle voordelen',
      features: ['Alles van Member', 'Wekelijkse coaching-sessie', '-25% shop · 3× cashback', 'Persoonlijk voedingsplan', 'Direct line met de oprichter'],
      featured: false
    }
  ];

  return (
    <div className="v4uco" style={{ minHeight: '100vh' }}>
      <div className="v4uco-cosmic-bg" />
      <div className="v4uco-stars" />
      {/* ───────── NAV ───────── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50, background: c.bone + 'EE', backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${c.border}`
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '18px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: c.ink }}>
            <div style={{ width: 32, height: 32, background: c.ink, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.bone, fontFamily: 'Instrument Serif, serif', fontSize: 18 }}>V</div>
            <span className="v4uco-display" style={{ fontSize: 22 }}>V<span className="v4uco-italic" style={{ color: c.blue }}>4</span>U</span>
            <span className="v4uco-mono v4uco-hide-mobile" style={{ fontSize: 10, letterSpacing: '0.2em', color: c.blue, marginLeft: 4 }}>VFORUNITY.BE</span>
          </a>
          <div className="v4uco-hide-mobile" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
            {navLinks.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="v4uco-link" style={{ fontSize: 14 }}>{l}</a>
            ))}
            <a href={BEVESTIGING_URL} className="v4uco-btn v4uco-btn-primary" style={{ padding: '10px 18px', fontSize: 13 }}>
              Word lid <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </nav>

      {/* ───────── HERO ───────── */}
      <section style={{ padding: '80px 32px 120px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 80, alignItems: 'center' }}>
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="v4uco-pill" style={{ marginBottom: 28 }}>
              <CircleDot size={12} color={c.blue} /> <span className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.warm }}>VFORUNITY.BE · EEN PLATFORM IN OPBOUW · 6 PIJLERS</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="v4uco-display" style={{ fontSize: 'clamp(48px, 6vw, 84px)', marginBottom: 28 }}>
              Een lifestyle-platform voor wie de <span className="v4uco-italic" style={{ color: c.blue }}>cyclus</span> wil doorbreken.
            </motion.h1>

            <motion.p variants={fadeUp} style={{ fontSize: 20, lineHeight: 1.55, color: c.warm, marginBottom: 36, maxWidth: 540 }}>
              Vforunity.be bundelt coaching, voeding, beweging, gemeenschap en cashback in één lidmaatschap. Geen losse apps, geen losse kostjes — één beweging, met je eigen tempo.
            </motion.p>

            <motion.div variants={fadeUp} style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 48 }}>
              <a href={BEVESTIGING_URL} className="v4uco-btn v4uco-btn-primary">Word lid <ArrowRight size={16} /></a>
              <a href={BEVESTIGING_URL} className="v4uco-btn v4uco-btn-ghost">Verken het platform <ArrowUpRight size={16} /></a>
            </motion.div>

            <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, paddingTop: 32, borderTop: `1px solid ${c.border}` }}>
              {[
                { k: '6', v: 'pijlers in opbouw' },
                { k: '1', v: 'lidmaatschap' },
                { k: '∞', v: 'leden-cashback' }
              ].map((s) => (
                <div key={s.v}>
                  <div className="v4uco-display" style={{ fontSize: 38 }}>{s.k}</div>
                  <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: c.blue, marginTop: 4 }}>{s.v.toUpperCase()}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease }}>
            <EcoRing />
          </motion.div>
        </div>
      </section>

      {/* ───────── MANIFESTO MARQUEE ───────── */}
      <section style={{ background: c.ink, color: c.bone, padding: '24px 0', borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}>
        <div className="v4uco-marquee">
          <div className="v4uco-marquee-track v4uco-display" style={{ fontSize: 32, whiteSpace: 'nowrap' }}>
            {[...Array(2)].map((_, j) => (
              <React.Fragment key={j}>
                <span>Verweven</span>
                <span style={{ color: c.blue }} className="v4uco-italic">·</span>
                <span>Stabiel fundament</span>
                <span style={{ color: c.blue }} className="v4uco-italic">·</span>
                <span>Eendracht tegen inflatie</span>
                <span style={{ color: c.blue }} className="v4uco-italic">·</span>
                <span>Veritas</span>
                <span style={{ color: c.blue }} className="v4uco-italic">·</span>
                <span>Vigilance</span>
                <span style={{ color: c.blue }} className="v4uco-italic">·</span>
                <span>Victory</span>
                <span style={{ color: c.blue }} className="v4uco-italic">·</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PHILOSOPHY (V·4·UNITY) ───────── */}
      <section style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80 }}>
          <div>
            <div className="v4uco-eyebrow" style={{ marginBottom: 16 }}>00 / De Filosofie</div>
            <h2 className="v4uco-display" style={{ fontSize: 56 }}>V · 4 · Unity</h2>
          </div>
          <div style={{ display: 'grid', gap: 28 }}>
            {[
              { k: 'V', meaning: 'Verweven · Victory · Vigilance · Veritas', body: 'De vier waarden waar het platform op rust. Eerlijkheid eerst, daarna pas de vorm.' },
              { k: '4', meaning: 'Stabiliteit · Structuur · Discipline · Aarding', body: 'Het cijfer dat in astrologie en tarot voor solide fundament staat. Geen quick fixes — een huis dat blijft staan.' },
              { k: 'Unity', meaning: 'Eendracht · Samen sterker · Tegen inflatie', body: 'Een netwerk dat samen koopt, samen leert, samen de prijs van gezond leven omlaag drukt.' }
            ].map((row) => (
              <div key={row.k} style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: 32, paddingBottom: 28, borderBottom: `1px solid ${c.border}` }}>
                <div className="v4uco-display" style={{ fontSize: 56, color: c.blue, lineHeight: 1 }}>{row.k}</div>
                <div>
                  <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue, marginBottom: 10 }}>{row.meaning.toUpperCase()}</div>
                  <p style={{ fontSize: 17, lineHeight: 1.6, color: c.warm }}>{row.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── HET ECOSYSTEEM (6 cards) ───────── */}
      <section id="platform" style={{ background: c.boneDeep, padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div className="v4uco-eyebrow" style={{ marginBottom: 16 }}>01 / Het Ecosysteem</div>
              <h2 className="v4uco-display" style={{ fontSize: 64, maxWidth: 800 }}>Eén lidmaatschap, <span className="v4uco-italic" style={{ color: c.blue }}>zes pijlers</span> die elkaar dragen.</h2>
            </div>
            <p style={{ maxWidth: 320, color: c.warm, fontSize: 16, lineHeight: 1.55 }}>Zes pijlers, gelijkwaardig. Eén staat al, vijf bouwen we publiek mee op — allemaal in dezelfde cyclus, allemaal in één lidmaatschap.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 20 }}>
            {ecoCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.num}
                  className="v4uco-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: c.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={20} color={c.bone} strokeWidth={1.6} />
                    </div>
                    <div className="v4uco-mono" style={{ fontSize: 11, color: c.sec, letterSpacing: '0.15em' }}>{card.num}</div>
                  </div>
                  <div className="v4uco-display" style={{ fontSize: 28 }}>{card.title}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.55, color: c.warm, flex: 1 }}>{card.body}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: `1px solid ${c.border}` }}>
                    <span className="v4uco-mono" style={{ fontSize: 11, color: card.tag === 'Live' ? c.blue : c.sec, letterSpacing: '0.15em' }}>{card.tag.toUpperCase()}</span>
                    <ArrowUpRight size={16} color={c.ink} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── FOUNDER (small) ───────── */}
      <section style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 980, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 56, alignItems: 'center' }}>
          <div style={{ aspectRatio: '4/5', background: `linear-gradient(135deg, ${c.ink}, ${c.blue})`, borderRadius: 18, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 30% 30%, ${c.blueTint}66, transparent 60%)` }} />
            <div style={{ position: 'absolute', bottom: 20, left: 20, color: c.bone }}>
              <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.18em', opacity: 0.8, color: c.blueTint }}>OPRICHTER</div>
              <div className="v4uco-display" style={{ fontSize: 28, marginTop: 4 }}>V4U</div>
            </div>
          </div>
          <div>
            <div className="v4uco-eyebrow" style={{ marginBottom: 16 }}>02 / Waarom dit bestaat</div>
            <h2 className="v4uco-display" style={{ fontSize: 44, marginBottom: 24 }}>
              "Ik bouw <span className="v4uco-italic" style={{ color: c.blue }}>het platform</span> dat ik zelf miste in mijn donkerste periode."
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: c.warm, marginBottom: 16 }}>
              Eén uurtje praten per maand werkte niet voor mij. Niet bij de huisarts, niet bij een psycholoog, niet bij een online cursus. Wat ik nodig had was iets <em>verweven</em> — mentaal, fysiek, voeding, gemeenschap, betaalbaarheid. Allemaal in één plek, allemaal in hetzelfde ritme.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: c.warm, marginBottom: 28 }}>
              Vforunity.be is dat antwoord. Geen elitaire wellness, geen quick-fix coaching. Een beweging die met je mee-bouwt — en met de jaren voller wordt.
            </p>
            <a href="#" className="v4uco-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14 }}>Lees het volledige founder-verhaal <ArrowRight size={14} /></a>
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}><div className="v4uco-divider" /></div>

      {/* ───────── PIJLER 01: COACHING ───────── */}
      <section id="coaching" style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
            <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue }}>PIJLER 01 · LIVE</div>
            <h2 className="v4uco-display" style={{ fontSize: 56 }}>Reality Lifestyle Coaching</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.55, color: c.warm, maxWidth: 680, marginBottom: 56 }}>
            Persoonlijke begeleiding op alle vlakken die elkaar beïnvloeden — voor particulieren én ondernemers.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[
              { icon: Brain, label: 'Mentaal', desc: 'Stress, focus, mindset, identiteit' },
              { icon: Dumbbell, label: 'Fysiek', desc: 'Beweging, kracht, herstel, energie' },
              { icon: Apple, label: 'Voeding', desc: 'Persoonlijke schema\'s, niet diëten' },
              { icon: Activity, label: 'Sport & doelen', desc: 'Voor wie traint met richting' },
              { icon: Moon, label: 'Slaap & herstel', desc: 'De basis van alles' },
              { icon: Sparkles, label: 'Longevity', desc: 'Bouwen voor de lange duur' }
            ].map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.label} className="v4uco-card">
                  <Icon size={20} color={c.blue} strokeWidth={1.6} />
                  <div style={{ marginTop: 16, fontSize: 17, fontWeight: 500 }}>{p.label}</div>
                  <p style={{ marginTop: 6, fontSize: 14, color: c.warm, lineHeight: 1.5 }}>{p.desc}</p>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 40 }}>
            <a href={BEVESTIGING_URL} className="v4uco-btn v4uco-btn-primary">Plan een kennismaking <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 02: WEBSHOP ───────── */}
      <section id="shop" style={{ background: c.ink, color: c.bone, padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
            <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blueTint }}>PIJLER 02 · Q3 2026</div>
            <h2 className="v4uco-display" style={{ fontSize: 56 }}>De Webshop</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.55, color: c.bone + 'CC', maxWidth: 680, marginBottom: 64 }}>
            Producten die we zelf gebruiken en aanraden. Streng gecureerd. Voor leden tot <span style={{ color: c.blueTint }}>−25%</span> + cashback-punten op elke aankoop.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 1, background: 'rgba(244, 241, 234, 0.18)', border: `1px solid rgba(244, 241, 234, 0.18)` }}>
            {shopCats.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.label} style={{ background: c.ink, padding: 28, display: 'flex', flexDirection: 'column', gap: 16, transition: 'background 0.3s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = c.inkDeep)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = c.ink)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Icon size={22} color={c.blueTint} strokeWidth={1.6} />
                    <div className="v4uco-mono" style={{ fontSize: 11, color: c.secMuted }}>vanaf {p.from}</div>
                  </div>
                  <div className="v4uco-display" style={{ fontSize: 26 }}>{p.label}</div>
                  <p style={{ fontSize: 14, color: c.bone + 'AA', lineHeight: 1.5, flex: 1 }}>{p.desc}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: `1px solid rgba(244,241,234,0.12)` }}>
                    <span className="v4uco-mono" style={{ fontSize: 10, color: c.blueTint, letterSpacing: '0.18em' }}>LEDEN −15%</span>
                    <ArrowUpRight size={16} color={c.bone} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 56, textAlign: 'center' }}>
            <a href={BEVESTIGING_URL} className="v4uco-btn v4uco-btn-primary">Schrijf je in voor de shop-launch <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 03: CASHBACK ───────── */}
      <section id="cashback" style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center', marginBottom: 80 }}>
            <div>
              <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue, marginBottom: 16 }}>PIJLER 03 · Q3 2026</div>
              <h2 className="v4uco-display" style={{ fontSize: 64, marginBottom: 24 }}>
                Unity <span className="v4uco-italic" style={{ color: c.blue }}>Cashback</span>.
              </h2>
              <p style={{ fontSize: 18, lineHeight: 1.6, color: c.warm, marginBottom: 16 }}>
                Een puntensysteem dat investeren in jezelf goedkoper maakt. Wat je in coaching en producten stopt, krijgt iets terug. <em>Eendracht tegen inflatie.</em>
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: c.warm }}>
                Spaar punten via shop-aankopen, coaching, partner-winkels en het ambassador-programma. Verzilver als korting of vanaf 5.000 punten cash uit.
              </p>
            </div>

            {/* Coin / wallet visualization */}
            <div style={{ position: 'relative', aspectRatio: '1', maxWidth: 420, margin: '0 auto', width: '100%' }}>
              <svg viewBox="0 0 360 360" style={{ width: '100%', height: 'auto', display: 'block' }} preserveAspectRatio="xMidYMid meet">
                <defs>
                  <linearGradient id="v4uco-coin" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={c.blue} />
                    <stop offset="100%" stopColor={c.blueDeep} />
                  </linearGradient>
                  <radialGradient id="v4uco-coinGlow" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor={c.blueTint} stopOpacity="0.6" />
                    <stop offset="100%" stopColor={c.blueTint} stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="180" cy="200" r="160" fill="url(#v4uco-coinGlow)" />
                {/* stacked coin discs */}
                {[3, 2, 1, 0].map((i) => (
                  <ellipse key={i} cx="180" cy={140 + i * 30} rx="115" ry="22" fill={i === 0 ? 'url(#v4uco-coin)' : c.surface} stroke={c.ink} strokeWidth="1.5" />
                ))}
                {[3, 2, 1, 0].map((i) => (
                  <line key={`l${i}`} x1="65" y1={140 + i * 30} x2="65" y2={162 + i * 30} stroke={c.ink} strokeWidth="1.5" />
                ))}
                {[3, 2, 1, 0].map((i) => (
                  <line key={`r${i}`} x1="295" y1={140 + i * 30} x2="295" y2={162 + i * 30} stroke={c.ink} strokeWidth="1.5" />
                ))}
                <text x="180" y="148" textAnchor="middle" fill={c.bone} style={{ fontFamily: 'Instrument Serif, serif', fontSize: 28, fontStyle: 'italic' }}>+50</text>
                <text x="180" y="282" textAnchor="middle" fill={c.warm} className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.2em' }}>UNITY POINTS</text>
              </svg>
              {/* Floating badges */}
              <div style={{ position: 'absolute', top: '8%', right: '6%', background: c.ink, color: c.bone, padding: '6px 12px', borderRadius: 999, fontSize: 11 }} className="v4uco-mono">+120 PT</div>
              <div style={{ position: 'absolute', bottom: '12%', left: '4%', background: c.blue, color: c.surface, padding: '6px 12px', borderRadius: 999, fontSize: 11 }} className="v4uco-mono">−€18 KORTING</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {cashbackSteps.map((s) => (
              <div key={s.num} className="v4uco-card" style={{ background: c.boneDeep }}>
                <div className="v4uco-display" style={{ fontSize: 56, color: c.blue, lineHeight: 1, marginBottom: 12 }}>{s.num}</div>
                <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 8 }}>{s.title}</div>
                <p style={{ fontSize: 14, color: c.warm, lineHeight: 1.5 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 04: NETWERK ───────── */}
      <section id="netwerk" style={{ background: c.ink, color: c.bone, padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ marginBottom: 64, maxWidth: 800 }}>
            <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blueTint, marginBottom: 16 }}>PIJLER 04 · Q4 2026</div>
            <h2 className="v4uco-display" style={{ fontSize: 64, marginBottom: 24 }}>
              Het <span className="v4uco-italic" style={{ color: c.blueTint }}>Netwerk</span>.
            </h2>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: c.bone + 'CC' }}>
              Drie rollen, één weefsel. Partners, consulenten en ambassadors die samen één community vormen — en mee-delen in de groei.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {networkRoles.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.role} style={{
                  background: 'transparent', border: `1px solid rgba(244,241,234,0.18)`, borderRadius: 18, padding: 32,
                  display: 'flex', flexDirection: 'column', gap: 20
                }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: c.blue, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={22} color={c.surface} strokeWidth={1.7} />
                  </div>
                  <div className="v4uco-display" style={{ fontSize: 32 }}>{r.role}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.6, color: c.bone + 'BB', flex: 1 }}>{r.desc}</p>
                  <a href="#" className="v4uco-link" style={{ color: c.blueTint, display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14 }}>
                    {r.cta} <ArrowRight size={14} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 05: EVENTS & CATERING ───────── */}
      <section id="events" style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
            <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue }}>PIJLER 05 · 2027</div>
            <h2 className="v4uco-display" style={{ fontSize: 56 }}>Events & Catering</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.55, color: c.warm, maxWidth: 680, marginBottom: 56 }}>
            Seminars, retreats en community-bijeenkomsten. Met onze eigen KBO-traiteur kunnen we ook feesten en externe events catereren.
          </p>

          <div style={{ display: 'grid', gap: 0, border: `1px solid ${c.borderStrong}`, borderRadius: 16, overflow: 'hidden' }}>
            {events.map((e, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '120px 1fr auto auto',
                alignItems: 'center', padding: '28px 32px',
                borderBottom: i < events.length - 1 ? `1px solid ${c.border}` : 'none',
                gap: 24, background: c.surface
              }}>
                <div>
                  <div className="v4uco-display" style={{ fontSize: 36, lineHeight: 1 }}>{e.date}</div>
                  <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: c.blue, marginTop: 4 }}>{e.month} · 2026</div>
                </div>
                <div>
                  <div style={{ fontSize: 19, fontWeight: 500, marginBottom: 4 }}>{e.type}</div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: c.warm }}>
                    <MapPin size={13} color={c.sec} /> {e.city}
                  </div>
                </div>
                <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: c.sec }}>{e.spots.toUpperCase()}</div>
                <ArrowUpRight size={20} color={c.ink} />
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32, padding: '24px 32px', background: c.boneDeep, borderRadius: 16, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <Utensils size={20} color={c.blue} />
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: 15 }}>Catering V4U — KBO geregistreerd.</strong>
              <span style={{ color: c.warm, fontSize: 14, marginLeft: 6 }}>Voor onze eigen events én voor externe feesten, recepties en bedrijfsmomenten.</span>
            </div>
            <a href="#" className="v4uco-link" style={{ fontSize: 14 }}>Aanvraag indienen →</a>
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 06: TOOLS & PODCAST ───────── */}
      <section id="tools" style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
            <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue }}>PIJLER 06 · LATER</div>
            <h2 className="v4uco-display" style={{ fontSize: 56 }}>Tools & Podcast</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.55, color: c.warm, maxWidth: 680, marginBottom: 56 }}>
            Een eigen app, podcast en community-platform om de beweging te dragen. Voor wanneer de fundering volledig staat — niet als afleiding, maar als verlenging.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[
              { icon: Compass, title: 'V4U App', desc: 'Coaching, voortgang, voeding en cashback in één plek. Eigen iOS + Android.' },
              { icon: Mic, title: 'V4U Podcast', desc: 'Wekelijkse gesprekken met experten — mentaal, fysiek, ondernemen, longevity.' },
              { icon: Users, title: 'Community-platform', desc: 'Forum, groepen, accountability buddies. Geen socialmedia-modder.' }
            ].map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.title} className="v4uco-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: c.blue, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={20} color={c.surface} strokeWidth={1.6} />
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 500 }}>{t.title}</div>
                  <p style={{ fontSize: 14, color: c.warm, lineHeight: 1.55 }}>{t.desc}</p>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 40 }}>
            <a href={BEVESTIGING_URL} className="v4uco-btn v4uco-btn-ghost">Schrijf je in voor early access <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      {/* ───────── DE ROADMAP (overzicht, geen pijler) ───────── */}
      <section id="roadmap" style={{ background: c.boneDeep, padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 80, flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue, marginBottom: 16 }}>HET OVERZICHT · DE TIJDLIJN</div>
              <h2 className="v4uco-display" style={{ fontSize: 64 }}>De Reis Vooruit.</h2>
            </div>
            <p style={{ maxWidth: 360, color: c.warm, fontSize: 16, lineHeight: 1.55 }}>
              Hoe het platform groeit. Geen vapor-roadmap — elke fase wordt publiek opgebouwd, met de community.
            </p>
          </div>

          <div style={{ position: 'relative' }}>
            {/* Connector line on desktop */}
            <div style={{ position: 'absolute', top: 22, left: 0, right: 0, height: 2, background: `repeating-linear-gradient(to right, ${c.borderStrong}, ${c.borderStrong} 6px, transparent 6px, transparent 12px)` }} className="v4uco-hide-mobile" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 28, position: 'relative' }}>
              {roadmap.map((r) => (
                <div key={r.phase} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: '50%',
                    background: r.status === 'live' ? c.blue : c.surface,
                    border: `2px solid ${r.status === 'live' ? c.blue : c.borderStrong}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: r.status === 'live' ? c.surface : c.ink,
                    fontFamily: 'Instrument Serif, serif', fontSize: 20,
                    boxShadow: r.status === 'live' ? `0 0 0 8px ${c.blueTint}` : 'none'
                  }}>{r.phase}</div>
                  <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: r.status === 'live' ? c.blue : c.sec }}>{r.label.toUpperCase()}</div>
                  <div style={{ fontSize: 19, fontWeight: 500, lineHeight: 1.3 }}>{r.title}</div>
                  <p style={{ fontSize: 14, color: c.warm, lineHeight: 1.55 }}>{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── MEMBERSHIP TIERS ───────── */}
      <section id="word-lid" style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <div className="v4uco-eyebrow" style={{ marginBottom: 16 }}>03 / Word lid</div>
            <h2 className="v4uco-display" style={{ fontSize: 64, marginBottom: 20 }}>Drie manieren om <span className="v4uco-italic" style={{ color: c.blue }}>in te stappen</span>.</h2>
            <p style={{ fontSize: 17, color: c.warm, maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
              Of je nu enkel wil meekijken of mee-bouwen — er is een tier die past. Cashback-multiplier loopt mee.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {tiers.map((t) => (
              <div key={t.name} style={{
                background: t.featured ? c.ink : c.surface,
                color: t.featured ? c.bone : c.ink,
                border: `1px solid ${t.featured ? c.ink : c.borderStrong}`,
                borderRadius: 22, padding: '40px 32px',
                display: 'flex', flexDirection: 'column', gap: 24,
                position: 'relative',
                transform: t.featured ? 'translateY(-8px)' : 'none',
                boxShadow: t.featured ? '0 24px 60px -20px rgba(11,26,46,0.45)' : 'none'
              }}>
                {t.featured && (
                  <div style={{ position: 'absolute', top: -12, left: 32, background: c.blue, color: c.surface, padding: '4px 12px', borderRadius: 999, fontSize: 11, letterSpacing: '0.12em' }} className="v4uco-mono">
                    MEEST GEKOZEN
                  </div>
                )}
                <div>
                  <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: t.featured ? c.blueTint : c.blue, marginBottom: 12 }}>{t.tagline.toUpperCase()}</div>
                  <div className="v4uco-display" style={{ fontSize: 36, marginBottom: 12 }}>{t.name}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span className="v4uco-display" style={{ fontSize: 56 }}>{t.price}</span>
                    <span style={{ fontSize: 14, opacity: 0.6 }}>{t.period}</span>
                  </div>
                </div>
                <div className="v4uco-divider" style={{ background: t.featured ? 'rgba(244,241,234,0.18)' : c.border }} />
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                  {t.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14 }}>
                      <Check size={16} color={t.featured ? c.blueTint : c.blue} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href={BEVESTIGING_URL} className={t.featured ? 'v4uco-btn v4uco-btn-primary' : 'v4uco-btn v4uco-btn-ghost'} style={{ justifyContent: 'center' }}>
                  {t.featured ? 'Word Member' : `Kies ${t.name}`} <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 48, textAlign: 'center', fontSize: 13, color: c.warm }}>
            Alle tiers maandelijks opzegbaar · Eerste maand 7-dagen geld terug · Cashback start vanaf eerste aankoop
          </div>
        </div>
      </section>

      {/* ───────── FAQ-LITE ───────── */}
      <section style={{ background: c.boneDeep, padding: '120px 32px' }}>
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          <div className="v4uco-eyebrow" style={{ marginBottom: 16, textAlign: 'center' }}>04 / Vragen die we vaak krijgen</div>
          <h2 className="v4uco-display" style={{ fontSize: 48, textAlign: 'center', marginBottom: 56 }}>Eerlijk over wat dit is — en wat niet.</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              { q: 'Is dit nu coaching of een webshop?', a: 'Het is een platform. Coaching is de eerste pijler die staat. Shop, cashback, netwerk en events bouwen we publiek mee op — je krijgt vroege toegang als lid.' },
              { q: 'Waarom de naam V4U / Vforunity.be?', a: 'V staat voor Verweven, Victory, Vigilance, Veritas. 4 voor stabiel fundament. Unity voor eendracht. Vforunity.be is het thuis van die filosofie.' },
              { q: 'Vervangt dit traditionele therapie?', a: 'Nee. We werken náást reguliere zorg, niet erin. Voor wie meer nodig heeft dan één uur per maand, en voor wie therapie niet werkte zoals het bij mij niet werkte.' },
              { q: 'Wat als ik enkel iets wil kopen, geen lid?', a: 'Mag. De shop is straks toegankelijk voor iedereen — leden krijgen alleen voordeligere prijzen en cashback-multiplier.' },
              { q: 'Hoe word ik partner of consulent?', a: 'Vanaf Q4 2026 — schrijf je nu in voor de wachtlijst, dan krijg je first-mover voorwaarden.' }
            ].map((item, i) => (
              <details key={i} style={{ borderTop: `1px solid ${c.border}`, padding: '24px 0' }}>
                <summary style={{ cursor: 'pointer', fontSize: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', listStyle: 'none' }}>
                  <span>{item.q}</span>
                  <Plus size={18} color={c.blue} />
                </summary>
                <p style={{ marginTop: 16, fontSize: 15, lineHeight: 1.65, color: c.warm }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FINAL CTA ───────── */}
      <section style={{ background: c.ink, color: c.bone, padding: '140px 32px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 30%, ${c.blue}55, transparent 60%), radial-gradient(circle at 80% 70%, ${c.blueTint}33, transparent 50%)` }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 800, margin: '0 auto' }}>
          <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: c.blueTint, marginBottom: 24 }}>VFORUNITY.BE · DE BEWEGING</div>
          <h2 className="v4uco-display" style={{ fontSize: 'clamp(48px, 5.5vw, 80px)', marginBottom: 32 }}>
            Word vandaag <span className="v4uco-italic" style={{ color: c.blueTint }}>lid</span> van het platform.
          </h2>
          <p style={{ fontSize: 19, lineHeight: 1.55, color: c.bone + 'CC', marginBottom: 40, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
            Coaching is live. Shop, cashback, netwerk en events bouwen we publiek mee op — leden bouwen mee, krijgen vroege toegang en delen mee in de groei.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={BEVESTIGING_URL} className="v4uco-btn v4uco-btn-primary" style={{ padding: '18px 28px', fontSize: 15 }}>Word lid <ArrowRight size={16} /></a>
            <a href={BEVESTIGING_URL} className="v4uco-btn v4uco-btn-ghost" style={{ padding: '18px 28px', fontSize: 15, color: c.bone, borderColor: 'rgba(244,241,234,0.3)' }}>Plan kennismaking</a>
          </div>
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer style={{ background: c.inkDeep, color: c.bone, padding: '80px 32px 40px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 40, marginBottom: 56 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ width: 32, height: 32, background: c.bone, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.ink, fontFamily: 'Instrument Serif, serif', fontSize: 18 }}>V</div>
                <span className="v4uco-display" style={{ fontSize: 22 }}>V<span className="v4uco-italic" style={{ color: c.blueTint }}>4</span>U</span>
              </div>
              <p style={{ fontSize: 13, color: c.bone + '99', lineHeight: 1.6 }}>Een lifestyle-platform voor wie de cyclus wil doorbreken. Coaching, shop, cashback, netwerk en events op één plek.</p>
            </div>
            {[
              { title: 'Platform', links: ['Coaching', 'Shop', 'Cashback', 'Netwerk', 'Events'] },
              { title: 'Filosofie', links: ['V · 4 · Unity', 'Founder-verhaal', 'Roadmap', 'Manifest'] },
              { title: 'Word lid', links: ['Vrij account', 'Member', 'Inner Circle', 'Partner worden', 'Consulent worden'] },
              { title: 'Contact', links: ['hello@vforunity.be', 'KBO 0XXX.XXX.XXX', 'België & Nederland'] }
            ].map((col) => (
              <div key={col.title}>
                <div className="v4uco-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.secMuted, marginBottom: 16 }}>{col.title.toUpperCase()}</div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {col.links.map((l) => (
                    <li key={l}><a href="#" style={{ color: c.bone + 'CC', textDecoration: 'none', fontSize: 14 }}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ paddingTop: 32, borderTop: `1px solid rgba(244,241,234,0.1)`, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, fontSize: 12, color: c.bone + '88' }}>
            <span>© 2026 V for Unity · vforunity.be · Alle rechten voorbehouden</span>
            <span className="v4uco-mono" style={{ letterSpacing: '0.15em' }}>VERWEVEN · STABIEL · SAMEN</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default V4UCosmos;
