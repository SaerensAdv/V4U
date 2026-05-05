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
  ink: '#14140F',
  paper: '#FBFAF7',
  paperDeep: '#F5F2EC',
  surface: '#FFFFFF',
  forest: '#1F3A2E',
  forestSoft: '#2E4A3D',
  copper: '#B85F2E',
  copperSoft: '#E5C7B0',
  muted: '#6B665C',
  divider: '#EDE9E1',
  border: '#E8E4DD',
  borderStrong: '#D6D1C7'
};

const ease = [0.22, 1, 0.36, 1] as const;

const BEVESTIGING_URL = '/v4u-bevestiging/';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

.v4us { font-family: 'Inter', system-ui, sans-serif; color: ${c.ink}; background: ${c.paper}; -webkit-font-smoothing: antialiased; }
.v4us-display { font-family: 'Fraunces', serif; font-weight: 300; letter-spacing: -0.02em; line-height: 1.05; font-variation-settings: "opsz" 144; }
.v4us-italic { font-family: 'Fraunces', serif; font-style: italic; font-weight: 300; }
.v4us-mono { font-family: 'JetBrains Mono', monospace; }
.v4us-eyebrow { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: ${c.copper}; }
.v4us-pill { display: inline-flex; align-items: center; gap: 8px; padding: 7px 14px; border: 1px solid ${c.border}; border-radius: 4px; font-size: 12px; background: ${c.surface}; }
.v4us-btn { display: inline-flex; align-items: center; gap: 8px; padding: 13px 22px; border-radius: 4px; font-weight: 500; font-size: 14px; transition: background 0.3s ${ease.join(',')}, color 0.3s, border-color 0.3s; cursor: pointer; border: 0; letter-spacing: 0.01em; text-decoration: none; }
.v4us-btn-primary { background: ${c.forest}; color: ${c.surface}; border: 1px solid ${c.forest}; }
.v4us-btn-primary:hover { background: ${c.ink}; border-color: ${c.ink}; }
.v4us-btn-ghost { background: ${c.surface}; color: ${c.ink}; border: 1px solid ${c.forest}; }
.v4us-btn-ghost:hover { background: ${c.forest}; color: ${c.surface}; }
.v4us-card { background: ${c.surface}; border: 1px solid ${c.border}; border-radius: 4px; padding: 36px; transition: border-color 0.4s ${ease.join(',')}; }
.v4us-card:hover { border-color: ${c.forest}; }
.v4us-divider { height: 1px; background: ${c.divider}; width: 100%; }
.v4us-marquee { overflow: hidden; }
.v4us-marquee-track { display: inline-flex; gap: 3.5rem; animation: v4us-scroll 50s linear infinite; }
@keyframes v4us-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.v4us-link { color: ${c.forest}; text-decoration: none; position: relative; }
.v4us-link::after { content: ''; position: absolute; left: 0; bottom: -2px; width: 0; height: 1px; background: currentColor; transition: width 0.4s ${ease.join(',')}; }
.v4us-link:hover::after { width: 100%; }
.v4us-ring { animation: v4us-spin 90s linear infinite; transform-origin: center; }
@keyframes v4us-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.v4us-orbit { animation: v4us-spin 110s linear infinite reverse; transform-origin: center; }
.v4us details > summary::-webkit-details-marker { display: none; }
@media (max-width: 760px) {
  .v4us-hide-mobile { display: none !important; }
}
`;

const useFonts = () => {
  useEffect(() => {
    const id = 'v4u-studio-fonts';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.innerHTML = FONTS;
    document.head.appendChild(style);
  }, []);
};

// ─────────────────────────────────────────────────────
// Ecosystem ring SVG (hero)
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
          <radialGradient id="v4us-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor={c.copperSoft} stopOpacity="0.35" />
            <stop offset="60%" stopColor={c.copperSoft} stopOpacity="0" />
          </radialGradient>
          <pattern id="v4us-dots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.6" fill={c.muted} opacity="0.28" />
          </pattern>
        </defs>

        <rect width="440" height="440" fill="url(#v4us-dots)" />
        <circle cx={cx} cy={cy} r={195} fill="url(#v4us-glow)" />

        <g className="v4us-ring">
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={c.forest} strokeWidth="1" strokeDasharray="2 7" opacity="0.45" />
          <circle cx={cx} cy={cy} r={R - 30} fill="none" stroke={c.muted} strokeWidth="1" opacity="0.3" />
        </g>

        <g className="v4us-orbit">
          <circle cx={cx + R} cy={cy} r="3" fill={c.copper} />
          <circle cx={cx - R} cy={cy} r="2" fill={c.forest} />
          <circle cx={cx} cy={cy + R} r="2.5" fill={c.ink} />
        </g>

        {/* Center mark — V·4·U */}
        <g>
          <circle cx={cx} cy={cy} r="60" fill={c.surface} stroke={c.forest} strokeWidth="1" />
          <text x={cx} y={cy + 6} textAnchor="middle" fill={c.forest} style={{ fontFamily: 'Fraunces, serif', fontWeight: 300, fontSize: 32, letterSpacing: '0.02em' }}>V · 4 · U</text>
          <text x={cx} y={cy + 28} textAnchor="middle" fill={c.copper} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8, letterSpacing: '0.3em' }}>VFORUNITY.BE</text>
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
              border: `1px solid ${c.border}`,
              borderRadius: 4,
              padding: '6px 12px 6px 8px',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 10,
              letterSpacing: '0.18em',
              color: c.ink
            }}
          >
            <Icon size={12} color={c.copper} strokeWidth={1.6} />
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
const V4UStudio: React.FC = () => {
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
    <div className="v4us" style={{ minHeight: '100vh' }}>
      <style>{FONTS}</style>

      {/* ───────── NAV ───────── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50, background: c.paper + 'F2', backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${c.divider}`
      }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '22px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: c.ink }}>
            <div style={{ width: 34, height: 34, background: c.forest, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.surface, fontFamily: 'Fraunces, serif', fontWeight: 400, fontSize: 18 }}>V</div>
            <span className="v4us-display" style={{ fontSize: 24 }}>V<span className="v4us-italic" style={{ color: c.copper }}>4</span>U</span>
            <span className="v4us-mono v4us-hide-mobile" style={{ fontSize: 10, letterSpacing: '0.22em', color: c.copper, marginLeft: 6 }}>VFORUNITY.BE</span>
          </a>
          <div className="v4us-hide-mobile" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
            {navLinks.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="v4us-link" style={{ fontSize: 14, color: c.ink }}>{l}</a>
            ))}
            <a href={BEVESTIGING_URL} className="v4us-btn v4us-btn-primary" style={{ padding: '10px 18px', fontSize: 13 }}>
              Word lid <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </nav>

      {/* ───────── HERO ───────── */}
      <section style={{ padding: '120px 40px 160px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 96, alignItems: 'center' }}>
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="v4us-pill" style={{ marginBottom: 36 }}>
              <CircleDot size={12} color={c.copper} /> <span className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: c.muted }}>VFORUNITY.BE · EEN PLATFORM IN OPBOUW · 6 PIJLERS</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="v4us-display" style={{ fontSize: 'clamp(52px, 6.4vw, 92px)', marginBottom: 36, color: c.ink }}>
              Een lifestyle-platform voor wie de <span className="v4us-italic" style={{ color: c.forest }}>cyclus</span> wil doorbreken.
            </motion.h1>

            <motion.p variants={fadeUp} style={{ fontSize: 20, lineHeight: 1.6, color: c.muted, marginBottom: 44, maxWidth: 560, fontWeight: 400 }}>
              Vforunity.be bundelt coaching, voeding, beweging, gemeenschap en cashback in één lidmaatschap. Geen losse apps, geen losse kostjes — één beweging, met je eigen tempo.
            </motion.p>

            <motion.div variants={fadeUp} style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 60 }}>
              <a href={BEVESTIGING_URL} className="v4us-btn v4us-btn-primary">Word lid <ArrowRight size={16} /></a>
              <a href={BEVESTIGING_URL} className="v4us-btn v4us-btn-ghost">Verken het platform <ArrowUpRight size={16} /></a>
            </motion.div>

            <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, paddingTop: 40, borderTop: `1px solid ${c.divider}` }}>
              {[
                { k: '6', v: 'pijlers in opbouw' },
                { k: '1', v: 'lidmaatschap' },
                { k: '∞', v: 'leden-cashback' }
              ].map((s) => (
                <div key={s.v}>
                  <div className="v4us-display" style={{ fontSize: 44, color: c.forest }}>{s.k}</div>
                  <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.muted, marginTop: 8 }}>{s.v.toUpperCase()}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.3, ease }}>
            <EcoRing />
          </motion.div>
        </div>
      </section>

      {/* ───────── MANIFESTO MARQUEE ───────── */}
      <section style={{ background: c.ink, color: c.paper, padding: '32px 0', borderTop: `1px solid ${c.divider}`, borderBottom: `1px solid ${c.divider}` }}>
        <div className="v4us-marquee">
          <div className="v4us-marquee-track v4us-display" style={{ fontSize: 36, whiteSpace: 'nowrap', fontWeight: 300 }}>
            {[...Array(2)].map((_, j) => (
              <React.Fragment key={j}>
                <span>Verweven</span>
                <span style={{ color: c.copper }} className="v4us-italic">·</span>
                <span>Stabiel fundament</span>
                <span style={{ color: c.copper }} className="v4us-italic">·</span>
                <span>Eendracht tegen inflatie</span>
                <span style={{ color: c.copper }} className="v4us-italic">·</span>
                <span>Veritas</span>
                <span style={{ color: c.copper }} className="v4us-italic">·</span>
                <span>Vigilance</span>
                <span style={{ color: c.copper }} className="v4us-italic">·</span>
                <span>Victory</span>
                <span style={{ color: c.copper }} className="v4us-italic">·</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PHILOSOPHY (V·4·UNITY) ───────── */}
      <section style={{ padding: '160px 40px' }}>
        <div style={{ maxWidth: 1140, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 96 }}>
          <div>
            <div className="v4us-eyebrow" style={{ marginBottom: 20 }}>00 / De Filosofie</div>
            <h2 className="v4us-display" style={{ fontSize: 64, color: c.forest }}>V · 4 · Unity</h2>
          </div>
          <div style={{ display: 'grid', gap: 36 }}>
            {[
              { k: 'V', meaning: 'Verweven · Victory · Vigilance · Veritas', body: 'De vier waarden waar het platform op rust. Eerlijkheid eerst, daarna pas de vorm.' },
              { k: '4', meaning: 'Stabiliteit · Structuur · Discipline · Aarding', body: 'Het cijfer dat in astrologie en tarot voor solide fundament staat. Geen quick fixes — een huis dat blijft staan.' },
              { k: 'Unity', meaning: 'Eendracht · Samen sterker · Tegen inflatie', body: 'Een netwerk dat samen koopt, samen leert, samen de prijs van gezond leven omlaag drukt.' }
            ].map((row) => (
              <div key={row.k} style={{ display: 'grid', gridTemplateColumns: '96px 1fr', gap: 36, paddingBottom: 36, borderBottom: `1px solid ${c.divider}` }}>
                <div className="v4us-display" style={{ fontSize: 64, color: c.copper, lineHeight: 1, fontWeight: 300 }}>{row.k}</div>
                <div>
                  <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.copper, marginBottom: 14 }}>{row.meaning.toUpperCase()}</div>
                  <p style={{ fontSize: 17, lineHeight: 1.7, color: c.ink, fontWeight: 400 }}>{row.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── HET ECOSYSTEEM (6 cards) ───────── */}
      <section id="platform" style={{ background: c.paperDeep, padding: '160px 40px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 80, flexWrap: 'wrap', gap: 32 }}>
            <div>
              <div className="v4us-eyebrow" style={{ marginBottom: 20 }}>01 / Het Ecosysteem</div>
              <h2 className="v4us-display" style={{ fontSize: 72, maxWidth: 860, color: c.ink }}>Eén lidmaatschap, <span className="v4us-italic" style={{ color: c.forest }}>zes pijlers</span> die elkaar dragen.</h2>
            </div>
            <p style={{ maxWidth: 340, color: c.muted, fontSize: 16, lineHeight: 1.65 }}>Zes pijlers, gelijkwaardig. Eén staat al, vijf bouwen we publiek mee op — allemaal in dezelfde cyclus, allemaal in één lidmaatschap.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {ecoCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.num}
                  className="v4us-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 22 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ width: 46, height: 46, borderRadius: 4, background: c.forest, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={20} color={c.paper} strokeWidth={1.6} />
                    </div>
                    <div className="v4us-mono" style={{ fontSize: 11, color: c.muted, letterSpacing: '0.18em' }}>{card.num}</div>
                  </div>
                  <div className="v4us-display" style={{ fontSize: 30, color: c.ink }}>{card.title}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.65, color: c.muted, flex: 1 }}>{card.body}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 20, borderTop: `1px solid ${c.divider}` }}>
                    <span className="v4us-mono" style={{ fontSize: 11, color: card.tag === 'Live' ? c.copper : c.muted, letterSpacing: '0.18em' }}>{card.tag.toUpperCase()}</span>
                    <ArrowUpRight size={16} color={c.forest} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── FOUNDER (small) ───────── */}
      <section style={{ padding: '160px 40px' }}>
        <div style={{ maxWidth: 1040, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 72, alignItems: 'center' }}>
          <div style={{ aspectRatio: '4/5', background: `linear-gradient(135deg, ${c.forest}, ${c.forestSoft})`, borderRadius: 4, position: 'relative', overflow: 'hidden', border: `1px solid ${c.border}` }}>
            <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 30% 30%, ${c.copperSoft}40, transparent 65%)` }} />
            <div style={{ position: 'absolute', bottom: 24, left: 24, color: c.paper }}>
              <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.2em', opacity: 0.75, color: c.copperSoft }}>OPRICHTER</div>
              <div className="v4us-display" style={{ fontSize: 30, marginTop: 6 }}>V4U</div>
            </div>
          </div>
          <div>
            <div className="v4us-eyebrow" style={{ marginBottom: 20 }}>02 / Waarom dit bestaat</div>
            <h2 className="v4us-display" style={{ fontSize: 48, marginBottom: 32, color: c.ink }}>
              "Ik bouw <span className="v4us-italic" style={{ color: c.copper }}>het platform</span> dat ik zelf miste in mijn donkerste periode."
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.75, color: c.ink, marginBottom: 18 }}>
              Eén uurtje praten per maand werkte niet voor mij. Niet bij de huisarts, niet bij een psycholoog, niet bij een online cursus. Wat ik nodig had was iets <em>verweven</em> — mentaal, fysiek, voeding, gemeenschap, betaalbaarheid. Allemaal in één plek, allemaal in hetzelfde ritme.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.75, color: c.ink, marginBottom: 32 }}>
              Vforunity.be is dat antwoord. Geen elitaire wellness, geen quick-fix coaching. Een beweging die met je mee-bouwt — en met de jaren voller wordt.
            </p>
            <a href="#" className="v4us-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14 }}>Lees het volledige founder-verhaal <ArrowRight size={14} /></a>
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 40px' }}><div className="v4us-divider" /></div>

      {/* ───────── PIJLER 01: COACHING ───────── */}
      <section id="coaching" style={{ padding: '160px 40px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 28, marginBottom: 28, flexWrap: 'wrap' }}>
            <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.copper }}>PIJLER 01 · LIVE</div>
            <h2 className="v4us-display" style={{ fontSize: 64, color: c.ink }}>Reality Lifestyle Coaching</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: c.muted, maxWidth: 720, marginBottom: 72 }}>
            Persoonlijke begeleiding op alle vlakken die elkaar beïnvloeden — voor particulieren én ondernemers.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 24 }}>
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
                <div key={p.label} className="v4us-card">
                  <Icon size={22} color={c.forest} strokeWidth={1.6} />
                  <div style={{ marginTop: 20, fontSize: 18, fontWeight: 500, color: c.ink }}>{p.label}</div>
                  <p style={{ marginTop: 8, fontSize: 14, color: c.muted, lineHeight: 1.6 }}>{p.desc}</p>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 56 }}>
            <a href={BEVESTIGING_URL} className="v4us-btn v4us-btn-primary">Plan een kennismaking <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 02: WEBSHOP ───────── */}
      <section id="shop" style={{ background: c.ink, color: c.paper, padding: '160px 40px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 28, marginBottom: 28, flexWrap: 'wrap' }}>
            <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.copper }}>PIJLER 02 · Q3 2026</div>
            <h2 className="v4us-display" style={{ fontSize: 64 }}>De Webshop</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: c.paper + 'CC', maxWidth: 720, marginBottom: 80 }}>
            Producten die we zelf gebruiken en aanraden. Streng gecureerd. Voor leden tot <span style={{ color: c.copper }}>−25%</span> + cashback-punten op elke aankoop.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: 1, background: 'rgba(251,250,247,0.18)', border: `1px solid rgba(251,250,247,0.18)` }}>
            {shopCats.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.label} style={{ background: c.ink, padding: 36, display: 'flex', flexDirection: 'column', gap: 20, transition: 'background 0.4s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#1F1F1A')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = c.ink)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Icon size={24} color={c.copper} strokeWidth={1.5} />
                    <div className="v4us-mono" style={{ fontSize: 11, color: c.paper + '99', letterSpacing: '0.12em' }}>vanaf {p.from}</div>
                  </div>
                  <div className="v4us-display" style={{ fontSize: 28 }}>{p.label}</div>
                  <p style={{ fontSize: 14, color: c.paper + 'AA', lineHeight: 1.6, flex: 1 }}>{p.desc}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: `1px solid rgba(251,250,247,0.12)` }}>
                    <span className="v4us-mono" style={{ fontSize: 10, color: c.copper, letterSpacing: '0.18em' }}>LEDEN −15%</span>
                    <ArrowUpRight size={16} color={c.paper} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 72, textAlign: 'center' }}>
            <a href={BEVESTIGING_URL} className="v4us-btn v4us-btn-primary" style={{ background: c.copper, borderColor: c.copper }}>Schrijf je in voor de shop-launch <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 03: CASHBACK ───────── */}
      <section id="cashback" style={{ padding: '160px 40px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96, alignItems: 'center', marginBottom: 96 }}>
            <div>
              <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.copper, marginBottom: 20 }}>PIJLER 03 · Q3 2026</div>
              <h2 className="v4us-display" style={{ fontSize: 72, marginBottom: 32, color: c.ink }}>
                Unity <span className="v4us-italic" style={{ color: c.forest }}>Cashback</span>.
              </h2>
              <p style={{ fontSize: 18, lineHeight: 1.7, color: c.ink, marginBottom: 18 }}>
                Een puntensysteem dat investeren in jezelf goedkoper maakt. Wat je in coaching en producten stopt, krijgt iets terug. <em>Eendracht tegen inflatie.</em>
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: c.muted }}>
                Spaar punten via shop-aankopen, coaching, partner-winkels en het ambassador-programma. Verzilver als korting of vanaf 5.000 punten cash uit.
              </p>
            </div>

            {/* Coin / wallet visualization */}
            <div style={{ position: 'relative', aspectRatio: '1', maxWidth: 420, margin: '0 auto', width: '100%' }}>
              <svg viewBox="0 0 360 360" style={{ width: '100%', height: 'auto', display: 'block' }} preserveAspectRatio="xMidYMid meet">
                <defs>
                  <linearGradient id="v4us-coin" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={c.copper} />
                    <stop offset="100%" stopColor="#9A4F26" />
                  </linearGradient>
                </defs>
                {/* stacked coin discs */}
                {[3, 2, 1, 0].map((i) => (
                  <ellipse key={i} cx="180" cy={140 + i * 30} rx="115" ry="22" fill={i === 0 ? 'url(#v4us-coin)' : c.surface} stroke={c.forest} strokeWidth="1.2" />
                ))}
                {[3, 2, 1, 0].map((i) => (
                  <line key={`l${i}`} x1="65" y1={140 + i * 30} x2="65" y2={162 + i * 30} stroke={c.forest} strokeWidth="1.2" />
                ))}
                {[3, 2, 1, 0].map((i) => (
                  <line key={`r${i}`} x1="295" y1={140 + i * 30} x2="295" y2={162 + i * 30} stroke={c.forest} strokeWidth="1.2" />
                ))}
                <text x="180" y="148" textAnchor="middle" fill={c.paper} style={{ fontFamily: 'Fraunces, serif', fontSize: 28, fontStyle: 'italic', fontWeight: 400 }}>+50</text>
                <text x="180" y="282" textAnchor="middle" fill={c.muted} className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.22em' }}>UNITY POINTS</text>
              </svg>
              {/* Floating badges */}
              <div style={{ position: 'absolute', top: '8%', right: '6%', background: c.forest, color: c.paper, padding: '7px 14px', borderRadius: 4, fontSize: 11 }} className="v4us-mono">+120 PT</div>
              <div style={{ position: 'absolute', bottom: '12%', left: '4%', background: c.copper, color: c.paper, padding: '7px 14px', borderRadius: 4, fontSize: 11 }} className="v4us-mono">−€18 KORTING</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {cashbackSteps.map((s) => (
              <div key={s.num} className="v4us-card" style={{ background: c.paperDeep }}>
                <div className="v4us-display" style={{ fontSize: 64, color: c.copper, lineHeight: 1, marginBottom: 16 }}>{s.num}</div>
                <div style={{ fontSize: 19, fontWeight: 500, marginBottom: 10, color: c.ink }}>{s.title}</div>
                <p style={{ fontSize: 14, color: c.muted, lineHeight: 1.6 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 04: NETWERK ───────── */}
      <section id="netwerk" style={{ background: c.forest, color: c.paper, padding: '160px 40px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ marginBottom: 80, maxWidth: 860 }}>
            <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.copperSoft, marginBottom: 20 }}>PIJLER 04 · Q4 2026</div>
            <h2 className="v4us-display" style={{ fontSize: 72, marginBottom: 32 }}>
              Het <span className="v4us-italic" style={{ color: c.copper }}>Netwerk</span>.
            </h2>
            <p style={{ fontSize: 18, lineHeight: 1.7, color: c.paper + 'CC' }}>
              Drie rollen, één weefsel. Partners, consulenten en ambassadors die samen één community vormen — en mee-delen in de groei.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 24 }}>
            {networkRoles.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.role} style={{
                  background: 'transparent', border: `1px solid rgba(251,250,247,0.22)`, borderRadius: 4, padding: 40,
                  display: 'flex', flexDirection: 'column', gap: 24, transition: 'border-color 0.4s'
                }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = c.copper)}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(251,250,247,0.22)')}
                >
                  <div style={{ width: 50, height: 50, borderRadius: 4, background: c.copper, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={22} color={c.paper} strokeWidth={1.6} />
                  </div>
                  <div className="v4us-display" style={{ fontSize: 34 }}>{r.role}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: c.paper + 'BB', flex: 1 }}>{r.desc}</p>
                  <a href="#" style={{ color: c.copperSoft, display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, textDecoration: 'none' }}>
                    {r.cta} <ArrowRight size={14} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 05: EVENTS & CATERING ───────── */}
      <section id="events" style={{ padding: '160px 40px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 28, marginBottom: 28, flexWrap: 'wrap' }}>
            <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.copper }}>PIJLER 05 · 2027</div>
            <h2 className="v4us-display" style={{ fontSize: 64, color: c.ink }}>Events & Catering</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: c.muted, maxWidth: 720, marginBottom: 72 }}>
            Seminars, retreats en community-bijeenkomsten. Met onze eigen KBO-traiteur kunnen we ook feesten en externe events catereren.
          </p>

          <div style={{ display: 'grid', gap: 0, border: `1px solid ${c.border}`, borderRadius: 4, overflow: 'hidden', background: c.surface }}>
            {events.map((e, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '140px 1fr auto auto',
                alignItems: 'center', padding: '32px 36px',
                borderBottom: i < events.length - 1 ? `1px solid ${c.divider}` : 'none',
                gap: 28
              }}>
                <div>
                  <div className="v4us-display" style={{ fontSize: 40, lineHeight: 1, color: c.forest }}>{e.date}</div>
                  <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.copper, marginTop: 6 }}>{e.month} · 2026</div>
                </div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 6, color: c.ink }}>{e.type}</div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: c.muted }}>
                    <MapPin size={13} color={c.forest} /> {e.city}
                  </div>
                </div>
                <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: c.muted }}>{e.spots.toUpperCase()}</div>
                <ArrowUpRight size={20} color={c.forest} />
              </div>
            ))}
          </div>

          <div style={{ marginTop: 36, padding: '28px 36px', background: c.paperDeep, border: `1px solid ${c.border}`, borderRadius: 4, display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
            <Utensils size={22} color={c.copper} />
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: 15, color: c.ink }}>Catering V4U — KBO geregistreerd.</strong>
              <span style={{ color: c.muted, fontSize: 14, marginLeft: 8 }}>Voor onze eigen events én voor externe feesten, recepties en bedrijfsmomenten.</span>
            </div>
            <a href="#" className="v4us-link" style={{ fontSize: 14 }}>Aanvraag indienen →</a>
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 06: TOOLS & PODCAST ───────── */}
      <section id="tools" style={{ padding: '160px 40px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 28, marginBottom: 28, flexWrap: 'wrap' }}>
            <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.copper }}>PIJLER 06 · LATER</div>
            <h2 className="v4us-display" style={{ fontSize: 64, color: c.ink }}>Tools & Podcast</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: c.muted, maxWidth: 720, marginBottom: 72 }}>
            Een eigen app, podcast en community-platform om de beweging te dragen. Voor wanneer de fundering volledig staat — niet als afleiding, maar als verlenging.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 24 }}>
            {[
              { icon: Compass, title: 'V4U App', desc: 'Coaching, voortgang, voeding en cashback in één plek. Eigen iOS + Android.' },
              { icon: Mic, title: 'V4U Podcast', desc: 'Wekelijkse gesprekken met experten — mentaal, fysiek, ondernemen, longevity.' },
              { icon: Users, title: 'Community-platform', desc: 'Forum, groepen, accountability buddies. Geen socialmedia-modder.' }
            ].map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.title} className="v4us-card" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 4, background: c.forest, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={20} color={c.paper} strokeWidth={1.6} />
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 500, color: c.ink }}>{t.title}</div>
                  <p style={{ fontSize: 14, color: c.muted, lineHeight: 1.65 }}>{t.desc}</p>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 56 }}>
            <a href={BEVESTIGING_URL} className="v4us-btn v4us-btn-ghost">Schrijf je in voor early access <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      {/* ───────── DE ROADMAP (overzicht, geen pijler) ───────── */}
      <section id="roadmap" style={{ background: c.paperDeep, padding: '160px 40px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 96, flexWrap: 'wrap', gap: 32 }}>
            <div>
              <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.copper, marginBottom: 20 }}>HET OVERZICHT · DE TIJDLIJN</div>
              <h2 className="v4us-display" style={{ fontSize: 72, color: c.ink }}>De Reis Vooruit.</h2>
            </div>
            <p style={{ maxWidth: 380, color: c.muted, fontSize: 16, lineHeight: 1.65 }}>
              Hoe het platform groeit. Geen vapor-roadmap — elke fase wordt publiek opgebouwd, met de community.
            </p>
          </div>

          <div style={{ position: 'relative' }}>
            {/* Connector line on desktop */}
            <div style={{ position: 'absolute', top: 23, left: 0, right: 0, height: 1, background: `repeating-linear-gradient(to right, ${c.borderStrong}, ${c.borderStrong} 6px, transparent 6px, transparent 12px)` }} className="v4us-hide-mobile" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 32, position: 'relative' }}>
              {roadmap.map((r) => (
                <div key={r.phase} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 18 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    background: r.status === 'live' ? c.forest : c.surface,
                    border: `1px solid ${r.status === 'live' ? c.forest : c.borderStrong}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: r.status === 'live' ? c.paper : c.ink,
                    fontFamily: 'Fraunces, serif', fontSize: 20, fontWeight: 400,
                    boxShadow: r.status === 'live' ? `0 0 0 6px ${c.copperSoft}55` : 'none'
                  }}>{r.phase}</div>
                  <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: r.status === 'live' ? c.copper : c.muted }}>{r.label.toUpperCase()}</div>
                  <div style={{ fontSize: 20, fontWeight: 500, lineHeight: 1.3, color: c.ink }}>{r.title}</div>
                  <p style={{ fontSize: 14, color: c.muted, lineHeight: 1.65 }}>{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── MEMBERSHIP TIERS ───────── */}
      <section id="word-lid" style={{ padding: '160px 40px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 88 }}>
            <div className="v4us-eyebrow" style={{ marginBottom: 20 }}>03 / Word lid</div>
            <h2 className="v4us-display" style={{ fontSize: 72, marginBottom: 24, color: c.ink }}>Drie manieren om <span className="v4us-italic" style={{ color: c.forest }}>in te stappen</span>.</h2>
            <p style={{ fontSize: 17, color: c.muted, maxWidth: 620, margin: '0 auto', lineHeight: 1.7 }}>
              Of je nu enkel wil meekijken of mee-bouwen — er is een tier die past. Cashback-multiplier loopt mee.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 24 }}>
            {tiers.map((t) => (
              <div key={t.name} style={{
                background: t.featured ? c.forest : c.surface,
                color: t.featured ? c.paper : c.ink,
                border: `1px solid ${t.featured ? c.forest : c.border}`,
                borderRadius: 4, padding: '48px 40px',
                display: 'flex', flexDirection: 'column', gap: 28,
                position: 'relative'
              }}>
                {t.featured && (
                  <div style={{ position: 'absolute', top: -12, left: 32, background: c.copper, color: c.paper, padding: '5px 14px', borderRadius: 4, fontSize: 11, letterSpacing: '0.15em' }} className="v4us-mono">
                    MEEST GEKOZEN
                  </div>
                )}
                <div>
                  <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: t.featured ? c.copperSoft : c.copper, marginBottom: 14 }}>{t.tagline.toUpperCase()}</div>
                  <div className="v4us-display" style={{ fontSize: 40, marginBottom: 14 }}>{t.name}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                    <span className="v4us-display" style={{ fontSize: 64 }}>{t.price}</span>
                    <span style={{ fontSize: 14, opacity: 0.65 }}>{t.period}</span>
                  </div>
                </div>
                <div style={{ height: 1, background: t.featured ? 'rgba(251,250,247,0.18)' : c.divider }} />
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                  {t.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: 14, lineHeight: 1.6 }}>
                      <Check size={16} color={t.featured ? c.copper : c.forest} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href={BEVESTIGING_URL}
                  className={t.featured ? 'v4us-btn' : 'v4us-btn v4us-btn-ghost'}
                  style={{
                    justifyContent: 'center',
                    background: t.featured ? c.copper : undefined,
                    color: t.featured ? c.paper : undefined,
                    border: t.featured ? `1px solid ${c.copper}` : undefined
                  }}
                >
                  {t.featured ? 'Word Member' : `Kies ${t.name}`} <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 56, textAlign: 'center', fontSize: 13, color: c.muted }}>
            Alle tiers maandelijks opzegbaar · Eerste maand 7-dagen geld terug · Cashback start vanaf eerste aankoop
          </div>
        </div>
      </section>

      {/* ───────── FAQ-LITE ───────── */}
      <section style={{ background: c.paperDeep, padding: '160px 40px' }}>
        <div style={{ maxWidth: 920, margin: '0 auto' }}>
          <div className="v4us-eyebrow" style={{ marginBottom: 20, textAlign: 'center' }}>04 / Vragen die we vaak krijgen</div>
          <h2 className="v4us-display" style={{ fontSize: 56, textAlign: 'center', marginBottom: 72, color: c.ink }}>Eerlijk over wat dit is — en wat niet.</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              { q: 'Is dit nu coaching of een webshop?', a: 'Het is een platform. Coaching is de eerste pijler die staat. Shop, cashback, netwerk en events bouwen we publiek mee op — je krijgt vroege toegang als lid.' },
              { q: 'Waarom de naam V4U / Vforunity.be?', a: 'V staat voor Verweven, Victory, Vigilance, Veritas. 4 voor stabiel fundament. Unity voor eendracht. Vforunity.be is het thuis van die filosofie.' },
              { q: 'Vervangt dit traditionele therapie?', a: 'Nee. We werken náást reguliere zorg, niet erin. Voor wie meer nodig heeft dan één uur per maand, en voor wie therapie niet werkte zoals het bij mij niet werkte.' },
              { q: 'Wat als ik enkel iets wil kopen, geen lid?', a: 'Mag. De shop is straks toegankelijk voor iedereen — leden krijgen alleen voordeligere prijzen en cashback-multiplier.' },
              { q: 'Hoe word ik partner of consulent?', a: 'Vanaf Q4 2026 — schrijf je nu in voor de wachtlijst, dan krijg je first-mover voorwaarden.' }
            ].map((item, i) => (
              <details key={i} style={{ borderTop: `1px solid ${c.divider}`, padding: '28px 0' }}>
                <summary style={{ cursor: 'pointer', fontSize: 19, display: 'flex', justifyContent: 'space-between', alignItems: 'center', listStyle: 'none', color: c.ink, fontWeight: 400 }}>
                  <span>{item.q}</span>
                  <Plus size={18} color={c.forest} />
                </summary>
                <p style={{ marginTop: 18, fontSize: 15, lineHeight: 1.75, color: c.muted }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FINAL CTA ───────── */}
      <section style={{ background: c.ink, color: c.paper, padding: '180px 40px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 30%, ${c.forest}55, transparent 60%), radial-gradient(circle at 80% 70%, ${c.copper}22, transparent 50%)` }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 860, margin: '0 auto' }}>
          <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.24em', color: c.copper, marginBottom: 28 }}>VFORUNITY.BE · DE BEWEGING</div>
          <h2 className="v4us-display" style={{ fontSize: 'clamp(52px, 6vw, 88px)', marginBottom: 40 }}>
            Word vandaag <span className="v4us-italic" style={{ color: c.copper }}>lid</span> van het platform.
          </h2>
          <p style={{ fontSize: 19, lineHeight: 1.65, color: c.paper + 'CC', marginBottom: 48, maxWidth: 600, marginLeft: 'auto', marginRight: 'auto' }}>
            Coaching is live. Shop, cashback, netwerk en events bouwen we publiek mee op — leden bouwen mee, krijgen vroege toegang en delen mee in de groei.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={BEVESTIGING_URL} className="v4us-btn" style={{ padding: '17px 28px', fontSize: 15, background: c.copper, color: c.paper, border: `1px solid ${c.copper}` }}>Word lid <ArrowRight size={16} /></a>
            <a href={BEVESTIGING_URL} className="v4us-btn" style={{ padding: '17px 28px', fontSize: 15, background: 'transparent', color: c.paper, border: `1px solid ${c.paper + '55'}` }}>Plan kennismaking</a>
          </div>
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer style={{ background: '#0F0F0B', color: c.paper, padding: '96px 40px 48px' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, marginBottom: 72 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <div style={{ width: 34, height: 34, background: c.paper, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.forest, fontFamily: 'Fraunces, serif', fontSize: 18 }}>V</div>
                <span className="v4us-display" style={{ fontSize: 24 }}>V<span className="v4us-italic" style={{ color: c.copper }}>4</span>U</span>
              </div>
              <p style={{ fontSize: 13, color: c.paper + '99', lineHeight: 1.7 }}>Een lifestyle-platform voor wie de cyclus wil doorbreken. Coaching, shop, cashback, netwerk en events op één plek.</p>
            </div>
            {[
              { title: 'Platform', links: ['Coaching', 'Shop', 'Cashback', 'Netwerk', 'Events'] },
              { title: 'Filosofie', links: ['V · 4 · Unity', 'Founder-verhaal', 'Roadmap', 'Manifest'] },
              { title: 'Word lid', links: ['Vrij account', 'Member', 'Inner Circle', 'Partner worden', 'Consulent worden'] },
              { title: 'Contact', links: ['hello@vforunity.be', 'KBO 0XXX.XXX.XXX', 'België & Nederland'] }
            ].map((col) => (
              <div key={col.title}>
                <div className="v4us-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.copper, marginBottom: 20 }}>{col.title.toUpperCase()}</div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {col.links.map((l) => (
                    <li key={l}><a href="#" style={{ color: c.paper + 'CC', textDecoration: 'none', fontSize: 14 }}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ paddingTop: 36, borderTop: `1px solid rgba(251,250,247,0.12)`, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, fontSize: 12, color: c.paper + '88' }}>
            <span>© 2026 V for Unity · vforunity.be · Alle rechten voorbehouden</span>
            <span className="v4us-mono" style={{ letterSpacing: '0.18em' }}>VERWEVEN · STABIEL · SAMEN</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default V4UStudio;
