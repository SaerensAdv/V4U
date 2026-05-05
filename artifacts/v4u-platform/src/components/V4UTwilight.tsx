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
  bg: '#15101A',
  surface: '#1E1825',
  surfaceElev: '#241C2C',
  border: '#2C2433',
  borderSoft: 'rgba(240, 230, 214, 0.10)',
  borderStrong: 'rgba(240, 230, 214, 0.22)',
  text: '#F0E6D6',
  muted: '#9B8FA3',
  gold: '#D9A876',
  goldSoft: 'rgba(217, 168, 118, 0.18)',
  rose: '#C77B7B',
  ink: '#0B070F'
};

const ease = [0.22, 1, 0.36, 1] as const;

const BEVESTIGING_URL = '/v4u-bevestiging/';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const sectionFade = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease } }
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Manrope:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

.v4ut { font-family: 'Manrope', system-ui, sans-serif; color: ${c.text}; background: ${c.bg}; -webkit-font-smoothing: antialiased; font-weight: 400; }
.v4ut-display { font-family: 'Cormorant Garamond', serif; font-weight: 400; letter-spacing: -0.01em; line-height: 1.06; }
.v4ut-italic { font-family: 'Cormorant Garamond', serif; font-style: italic; font-weight: 400; }
.v4ut-mono { font-family: 'JetBrains Mono', monospace; }
.v4ut-eyebrow { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: ${c.gold}; }
.v4ut-pill { display: inline-flex; align-items: center; gap: 8px; padding: 7px 14px; border: 1px solid ${c.border}; border-radius: 999px; font-size: 12px; background: ${c.surface}; color: ${c.text}; }
.v4ut-btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 24px; border-radius: 999px; font-weight: 500; font-size: 14px; transition: transform 0.3s ${ease.join(',')}, background 0.3s, color 0.3s, border-color 0.3s; cursor: pointer; border: 0; font-family: 'Manrope', sans-serif; text-decoration: none; }
.v4ut-btn-primary { background: ${c.gold}; color: ${c.ink}; }
.v4ut-btn-primary:hover { background: #E5B888; transform: translateY(-1px); }
.v4ut-btn-ghost { background: transparent; color: ${c.text}; border: 1px solid rgba(240, 230, 214, 0.30); }
.v4ut-btn-ghost:hover { background: ${c.text}; color: ${c.ink}; border-color: ${c.text}; }
.v4ut-card { background: ${c.surface}; border: 1px solid ${c.border}; border-radius: 16px; padding: 28px; transition: transform 0.5s ${ease.join(',')}, border-color 0.4s, box-shadow 0.4s; }
.v4ut-card:hover { transform: translateY(-3px); border-color: rgba(217, 168, 118, 0.40); box-shadow: 0 0 0 1px rgba(217, 168, 118, 0.30), 0 18px 40px -22px rgba(0,0,0,0.55); }
.v4ut-divider { height: 1px; background: ${c.borderSoft}; width: 100%; }
.v4ut-marquee { overflow: hidden; }
.v4ut-marquee-track { display: inline-flex; gap: 3rem; animation: v4ut-scroll 50s linear infinite; }
@keyframes v4ut-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.v4ut-link { color: ${c.text}; text-decoration: none; position: relative; }
.v4ut-link::after { content: ''; position: absolute; left: 0; bottom: -2px; width: 0; height: 1px; background: ${c.gold}; transition: width 0.4s ${ease.join(',')}; }
.v4ut-link:hover::after { width: 100%; }
.v4ut-link-gold { color: ${c.gold}; text-decoration: none; position: relative; }
.v4ut-link-gold::after { content: ''; position: absolute; left: 0; bottom: -2px; width: 0; height: 1px; background: ${c.gold}; transition: width 0.4s ${ease.join(',')}; }
.v4ut-link-gold:hover::after { width: 100%; }
.v4ut-ring { animation: v4ut-spin 80s linear infinite; transform-origin: center; }
@keyframes v4ut-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.v4ut-orbit { animation: v4ut-spin 100s linear infinite reverse; transform-origin: center; }
.v4ut-vignette { position: absolute; inset: 0; pointer-events: none; background:
  radial-gradient(ellipse 80% 60% at 70% 40%, rgba(217, 168, 118, 0.10), transparent 70%),
  radial-gradient(ellipse 70% 50% at 20% 70%, rgba(199, 123, 123, 0.06), transparent 70%),
  radial-gradient(circle at 50% 50%, transparent 30%, rgba(11, 7, 15, 0.55) 100%);
}
@media (max-width: 760px) {
  .v4ut-hide-mobile { display: none !important; }
}
`;

const useFonts = () => {
  useEffect(() => {
    const id = 'v4u-twilight-fonts';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.innerHTML = FONTS;
    document.head.appendChild(style);
  }, []);
};

// ─────────────────────────────────────────────────────
// Ecosystem ring SVG (hero) — twilight skin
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
          <radialGradient id="v4ut-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor={c.gold} stopOpacity="0.35" />
            <stop offset="60%" stopColor={c.gold} stopOpacity="0" />
          </radialGradient>
          <pattern id="v4ut-dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.7" fill={c.muted} opacity="0.25" />
          </pattern>
        </defs>

        <rect width="440" height="440" fill="url(#v4ut-dots)" />
        <circle cx={cx} cy={cy} r={195} fill="url(#v4ut-glow)" />

        <g className="v4ut-ring">
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={c.gold} strokeWidth="1" strokeDasharray="2 6" opacity="0.45" />
          <circle cx={cx} cy={cy} r={R - 30} fill="none" stroke={c.rose} strokeWidth="1" opacity="0.25" />
        </g>

        <g className="v4ut-orbit">
          <circle cx={cx + R} cy={cy} r="3" fill={c.gold} />
          <circle cx={cx - R} cy={cy} r="2" fill={c.rose} />
          <circle cx={cx} cy={cy + R} r="2.5" fill={c.text} />
        </g>

        {/* Center mark — V·4·U */}
        <g>
          <circle cx={cx} cy={cy} r="58" fill={c.surfaceElev} stroke={c.gold} strokeOpacity="0.4" strokeWidth="1" />
          <text x={cx} y={cy + 6} textAnchor="middle" fill={c.text} style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: 32, letterSpacing: '0.02em' }}>V · 4 · U</text>
          <text x={cx} y={cy + 28} textAnchor="middle" fill={c.gold} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8, letterSpacing: '0.3em' }}>VFORUNITY.BE</text>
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
              borderRadius: 999,
              padding: '6px 12px 6px 8px',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 10,
              letterSpacing: '0.15em',
              color: c.text,
              boxShadow: '0 4px 14px rgba(0,0,0,0.4)'
            }}
          >
            <Icon size={12} color={c.gold} strokeWidth={1.6} />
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
const V4UTwilight: React.FC = () => {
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
    <div className="v4ut" style={{ minHeight: '100vh' }}>
      <style>{FONTS}</style>

      {/* ───────── NAV ───────── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50, background: 'rgba(21, 16, 26, 0.82)', backdropFilter: 'blur(14px)',
        borderBottom: `1px solid ${c.borderSoft}`
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '18px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: c.text }}>
            <div style={{ width: 32, height: 32, background: c.gold, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.ink, fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: 18 }}>V</div>
            <span className="v4ut-display" style={{ fontSize: 24 }}>V<span className="v4ut-italic" style={{ color: c.gold }}>4</span>U</span>
            <span className="v4ut-mono v4ut-hide-mobile" style={{ fontSize: 10, letterSpacing: '0.22em', color: c.gold, marginLeft: 4 }}>VFORUNITY.BE</span>
          </a>
          <div className="v4ut-hide-mobile" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
            {navLinks.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="v4ut-link" style={{ fontSize: 14, color: c.text }}>{l}</a>
            ))}
            <a href={BEVESTIGING_URL} className="v4ut-btn v4ut-btn-primary" style={{ padding: '10px 18px', fontSize: 13 }}>
              Word lid <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </nav>

      {/* ───────── HERO ───────── */}
      <section style={{ padding: '96px 32px 130px', position: 'relative', overflow: 'hidden' }}>
        <div className="v4ut-vignette" />
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 80, alignItems: 'center', position: 'relative' }}>
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="v4ut-pill" style={{ marginBottom: 32 }}>
              <CircleDot size={12} color={c.gold} /> <span className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.text }}>VFORUNITY.BE · EEN PLATFORM IN OPBOUW · 6 PIJLERS</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="v4ut-display" style={{ fontSize: 'clamp(52px, 6.4vw, 92px)', marginBottom: 32, color: c.text }}>
              Een lifestyle-platform voor wie de <span className="v4ut-italic" style={{ color: c.gold }}>cyclus</span> wil doorbreken.
            </motion.h1>

            <motion.p variants={fadeUp} style={{ fontSize: 19, lineHeight: 1.65, color: c.muted, marginBottom: 40, maxWidth: 540, fontWeight: 300 }}>
              Vforunity.be bundelt coaching, voeding, beweging, gemeenschap en cashback in één lidmaatschap. Geen losse apps, geen losse kostjes — één beweging, met je eigen tempo.
            </motion.p>

            <motion.div variants={fadeUp} style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 56 }}>
              <a href={BEVESTIGING_URL} className="v4ut-btn v4ut-btn-primary">Word lid <ArrowRight size={16} /></a>
              <a href={BEVESTIGING_URL} className="v4ut-btn v4ut-btn-ghost">Verken het platform <ArrowUpRight size={16} /></a>
            </motion.div>

            <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, paddingTop: 32, borderTop: `1px solid ${c.borderSoft}` }}>
              {[
                { k: '6', v: 'pijlers in opbouw' },
                { k: '1', v: 'lidmaatschap' },
                { k: '∞', v: 'leden-cashback' }
              ].map((s) => (
                <div key={s.v}>
                  <div className="v4ut-display" style={{ fontSize: 42, color: c.text }}>{s.k}</div>
                  <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold, marginTop: 6 }}>{s.v.toUpperCase()}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease }}>
            <EcoRing />
          </motion.div>
        </div>
      </section>

      {/* ───────── MANIFESTO MARQUEE ───────── */}
      <section style={{ background: c.ink, color: c.text, padding: '28px 0', borderTop: `1px solid ${c.borderSoft}`, borderBottom: `1px solid ${c.borderSoft}` }}>
        <div className="v4ut-marquee">
          <div className="v4ut-marquee-track v4ut-display" style={{ fontSize: 34, whiteSpace: 'nowrap' }}>
            {[...Array(2)].map((_, j) => (
              <React.Fragment key={j}>
                <span>Verweven</span>
                <span style={{ color: c.gold }} className="v4ut-italic">·</span>
                <span>Stabiel fundament</span>
                <span style={{ color: c.gold }} className="v4ut-italic">·</span>
                <span>Eendracht tegen inflatie</span>
                <span style={{ color: c.gold }} className="v4ut-italic">·</span>
                <span>Veritas</span>
                <span style={{ color: c.gold }} className="v4ut-italic">·</span>
                <span>Vigilance</span>
                <span style={{ color: c.gold }} className="v4ut-italic">·</span>
                <span>Victory</span>
                <span style={{ color: c.gold }} className="v4ut-italic">·</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PHILOSOPHY (V·4·UNITY) ───────── */}
      <motion.section
        variants={sectionFade} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        style={{ padding: '130px 32px' }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80 }}>
          <div>
            <div className="v4ut-eyebrow" style={{ marginBottom: 20 }}>00 / De Filosofie</div>
            <h2 className="v4ut-display" style={{ fontSize: 60, color: c.text }}>V · 4 · <span className="v4ut-italic" style={{ color: c.gold }}>Unity</span></h2>
          </div>
          <div style={{ display: 'grid', gap: 32 }}>
            {[
              { k: 'V', meaning: 'Verweven · Victory · Vigilance · Veritas', body: 'De vier waarden waar het platform op rust. Eerlijkheid eerst, daarna pas de vorm.' },
              { k: '4', meaning: 'Stabiliteit · Structuur · Discipline · Aarding', body: 'Het cijfer dat in astrologie en tarot voor solide fundament staat. Geen quick fixes — een huis dat blijft staan.' },
              { k: 'Unity', meaning: 'Eendracht · Samen sterker · Tegen inflatie', body: 'Een netwerk dat samen koopt, samen leert, samen de prijs van gezond leven omlaag drukt.' }
            ].map((row) => (
              <div key={row.k} style={{ display: 'grid', gridTemplateColumns: '90px 1fr', gap: 32, paddingBottom: 30, borderBottom: `1px solid ${c.borderSoft}` }}>
                <div className="v4ut-display v4ut-italic" style={{ fontSize: 64, color: c.gold, lineHeight: 1 }}>{row.k}</div>
                <div>
                  <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold, marginBottom: 12 }}>{row.meaning.toUpperCase()}</div>
                  <p style={{ fontSize: 17, lineHeight: 1.65, color: c.muted, fontWeight: 300 }}>{row.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ───────── HET ECOSYSTEEM (6 cards) ───────── */}
      <motion.section
        id="platform"
        variants={sectionFade} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        style={{ background: c.surfaceElev, padding: '130px 32px' }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div className="v4ut-eyebrow" style={{ marginBottom: 20 }}>01 / Het Ecosysteem</div>
              <h2 className="v4ut-display" style={{ fontSize: 68, maxWidth: 800, color: c.text }}>Eén lidmaatschap, <span className="v4ut-italic" style={{ color: c.gold }}>zes pijlers</span> die elkaar dragen.</h2>
            </div>
            <p style={{ maxWidth: 320, color: c.muted, fontSize: 16, lineHeight: 1.65, fontWeight: 300 }}>Zes pijlers, gelijkwaardig. Eén staat al, vijf bouwen we publiek mee op — allemaal in dezelfde cyclus, allemaal in één lidmaatschap.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 20 }}>
            {ecoCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.num}
                  className="v4ut-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.85, ease }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ width: 46, height: 46, borderRadius: 12, background: c.bg, border: `1px solid ${c.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={20} color={c.gold} strokeWidth={1.5} />
                    </div>
                    <div className="v4ut-mono" style={{ fontSize: 11, color: c.gold, letterSpacing: '0.22em' }}>{card.num}</div>
                  </div>
                  <div className="v4ut-display" style={{ fontSize: 30, color: c.text }}>{card.title}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.65, color: c.muted, flex: 1, fontWeight: 300 }}>{card.body}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: `1px solid ${c.borderSoft}` }}>
                    <span className="v4ut-mono" style={{ fontSize: 11, color: card.tag === 'Live' ? c.rose : c.gold, letterSpacing: '0.22em' }}>{card.tag.toUpperCase()}</span>
                    <ArrowUpRight size={16} color={c.text} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* ───────── FOUNDER (small) ───────── */}
      <motion.section
        variants={sectionFade} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        style={{ padding: '130px 32px' }}
      >
        <div style={{ maxWidth: 980, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 56, alignItems: 'center' }}>
          <div style={{ aspectRatio: '4/5', background: `linear-gradient(135deg, ${c.surfaceElev}, ${c.bg})`, border: `1px solid ${c.border}`, borderRadius: 18, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 30% 30%, ${c.goldSoft}, transparent 65%)` }} />
            <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 70% 80%, rgba(199, 123, 123, 0.12), transparent 60%)` }} />
            <div style={{ position: 'absolute', bottom: 22, left: 22, color: c.text }}>
              <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold }}>OPRICHTER</div>
              <div className="v4ut-display v4ut-italic" style={{ fontSize: 30, marginTop: 6 }}>V4U</div>
            </div>
          </div>
          <div>
            <div className="v4ut-eyebrow" style={{ marginBottom: 20 }}>02 / Waarom dit bestaat</div>
            <h2 className="v4ut-display" style={{ fontSize: 46, marginBottom: 26, color: c.text }}>
              "Ik bouw <span className="v4ut-italic" style={{ color: c.gold }}>het platform</span> dat ik zelf miste in mijn donkerste periode."
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: c.muted, marginBottom: 16, fontWeight: 300 }}>
              Eén uurtje praten per maand werkte niet voor mij. Niet bij de huisarts, niet bij een psycholoog, niet bij een online cursus. Wat ik nodig had was iets <em style={{ color: c.text }}>verweven</em> — mentaal, fysiek, voeding, gemeenschap, betaalbaarheid. Allemaal in één plek, allemaal in hetzelfde ritme.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: c.muted, marginBottom: 30, fontWeight: 300 }}>
              Vforunity.be is dat antwoord. Geen elitaire wellness, geen quick-fix coaching. Een beweging die met je mee-bouwt — en met de jaren voller wordt.
            </p>
            <a href="#" className="v4ut-link-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14 }}>Lees het volledige founder-verhaal <ArrowRight size={14} /></a>
          </div>
        </div>
      </motion.section>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}><div className="v4ut-divider" /></div>

      {/* ───────── PIJLER 01: COACHING ───────── */}
      <motion.section
        id="coaching"
        variants={sectionFade} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        style={{ padding: '130px 32px' }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
            <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold }}>PIJLER 01 · LIVE</div>
            <h2 className="v4ut-display" style={{ fontSize: 60, color: c.text }}>Reality <span className="v4ut-italic" style={{ color: c.gold }}>Lifestyle</span> Coaching</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: c.muted, maxWidth: 680, marginBottom: 56, fontWeight: 300 }}>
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
                <div key={p.label} className="v4ut-card">
                  <Icon size={22} color={c.gold} strokeWidth={1.5} />
                  <div style={{ marginTop: 18, fontSize: 18, fontWeight: 500, color: c.text, fontFamily: "'Cormorant Garamond', serif" }}>{p.label}</div>
                  <p style={{ marginTop: 6, fontSize: 14, color: c.muted, lineHeight: 1.55, fontWeight: 300 }}>{p.desc}</p>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 44 }}>
            <a href={BEVESTIGING_URL} className="v4ut-btn v4ut-btn-primary">Plan een kennismaking <ArrowRight size={16} /></a>
          </div>
        </div>
      </motion.section>

      {/* ───────── PIJLER 02: WEBSHOP ───────── */}
      <motion.section
        id="shop"
        variants={sectionFade} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        style={{ background: c.ink, color: c.text, padding: '130px 32px' }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
            <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold }}>PIJLER 02 · Q3 2026</div>
            <h2 className="v4ut-display" style={{ fontSize: 60 }}>De <span className="v4ut-italic" style={{ color: c.gold }}>Webshop</span></h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: c.muted, maxWidth: 680, marginBottom: 64, fontWeight: 300 }}>
            Producten die we zelf gebruiken en aanraden. Streng gecureerd. Voor leden tot <span style={{ color: c.gold }}>−25%</span> + cashback-punten op elke aankoop.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 1, background: c.border, border: `1px solid ${c.border}` }}>
            {shopCats.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.label} style={{ background: c.bg, padding: 30, display: 'flex', flexDirection: 'column', gap: 16, transition: 'background 0.4s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = c.surfaceElev)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = c.bg)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Icon size={22} color={c.rose} strokeWidth={1.5} />
                    <div className="v4ut-mono" style={{ fontSize: 11, color: c.muted, letterSpacing: '0.18em' }}>vanaf {p.from}</div>
                  </div>
                  <div className="v4ut-display" style={{ fontSize: 28, color: c.text }}>{p.label}</div>
                  <p style={{ fontSize: 14, color: c.muted, lineHeight: 1.55, flex: 1, fontWeight: 300 }}>{p.desc}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14, borderTop: `1px solid ${c.borderSoft}` }}>
                    <span className="v4ut-mono" style={{ fontSize: 10, color: c.gold, letterSpacing: '0.22em' }}>LEDEN −15%</span>
                    <ArrowUpRight size={16} color={c.text} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 56, textAlign: 'center' }}>
            <a href={BEVESTIGING_URL} className="v4ut-btn v4ut-btn-primary">Schrijf je in voor de shop-launch <ArrowRight size={16} /></a>
          </div>
        </div>
      </motion.section>

      {/* ───────── PIJLER 03: CASHBACK ───────── */}
      <motion.section
        id="cashback"
        variants={sectionFade} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        style={{ padding: '130px 32px' }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center', marginBottom: 80 }}>
            <div>
              <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold, marginBottom: 18 }}>PIJLER 03 · Q3 2026</div>
              <h2 className="v4ut-display" style={{ fontSize: 68, marginBottom: 26, color: c.text }}>
                Unity <span className="v4ut-italic" style={{ color: c.gold }}>Cashback</span>.
              </h2>
              <p style={{ fontSize: 18, lineHeight: 1.7, color: c.muted, marginBottom: 18, fontWeight: 300 }}>
                Een puntensysteem dat investeren in jezelf goedkoper maakt. Wat je in coaching en producten stopt, krijgt iets terug. <em style={{ color: c.text }}>Eendracht tegen inflatie.</em>
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: c.muted, fontWeight: 300 }}>
                Spaar punten via shop-aankopen, coaching, partner-winkels en het ambassador-programma. Verzilver als korting of vanaf 5.000 punten cash uit.
              </p>
            </div>

            {/* Coin / wallet visualization */}
            <div style={{ position: 'relative', aspectRatio: '1', maxWidth: 420, margin: '0 auto', width: '100%' }}>
              <svg viewBox="0 0 360 360" style={{ width: '100%', height: 'auto', display: 'block' }} preserveAspectRatio="xMidYMid meet">
                <defs>
                  <linearGradient id="v4ut-coin" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={c.gold} />
                    <stop offset="100%" stopColor="#A87B4D" />
                  </linearGradient>
                </defs>
                {/* stacked coin discs */}
                {[3, 2, 1, 0].map((i) => (
                  <ellipse key={i} cx="180" cy={140 + i * 30} rx="115" ry="22" fill={i === 0 ? 'url(#v4ut-coin)' : c.surface} stroke={c.border} strokeWidth="1.5" />
                ))}
                {[3, 2, 1, 0].map((i) => (
                  <line key={`l${i}`} x1="65" y1={140 + i * 30} x2="65" y2={162 + i * 30} stroke={c.border} strokeWidth="1.5" />
                ))}
                {[3, 2, 1, 0].map((i) => (
                  <line key={`r${i}`} x1="295" y1={140 + i * 30} x2="295" y2={162 + i * 30} stroke={c.border} strokeWidth="1.5" />
                ))}
                <text x="180" y="148" textAnchor="middle" fill={c.ink} style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 30, fontStyle: 'italic' }}>+50</text>
                <text x="180" y="282" textAnchor="middle" fill={c.gold} className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em' }}>UNITY POINTS</text>
              </svg>
              {/* Floating badges */}
              <div style={{ position: 'absolute', top: '8%', right: '6%', background: c.surface, color: c.gold, border: `1px solid ${c.border}`, padding: '6px 12px', borderRadius: 999, fontSize: 11 }} className="v4ut-mono">+120 PT</div>
              <div style={{ position: 'absolute', bottom: '12%', left: '4%', background: c.rose, color: c.ink, padding: '6px 12px', borderRadius: 999, fontSize: 11 }} className="v4ut-mono">−€18 KORTING</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {cashbackSteps.map((s) => (
              <div key={s.num} className="v4ut-card" style={{ background: c.surfaceElev }}>
                <div className="v4ut-display v4ut-italic" style={{ fontSize: 60, color: c.gold, lineHeight: 1, marginBottom: 14 }}>{s.num}</div>
                <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 10, fontFamily: "'Cormorant Garamond', serif", color: c.text }}>{s.title}</div>
                <p style={{ fontSize: 14, color: c.muted, lineHeight: 1.6, fontWeight: 300 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ───────── PIJLER 04: NETWERK ───────── */}
      <motion.section
        id="netwerk"
        variants={sectionFade} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        style={{ background: c.surfaceElev, color: c.text, padding: '130px 32px', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 80% 20%, rgba(217, 168, 118, 0.08), transparent 60%), radial-gradient(circle at 20% 80%, rgba(199, 123, 123, 0.06), transparent 60%)`, pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
          <div style={{ marginBottom: 64, maxWidth: 800 }}>
            <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold, marginBottom: 18 }}>PIJLER 04 · Q4 2026</div>
            <h2 className="v4ut-display" style={{ fontSize: 68, marginBottom: 26 }}>
              Het <span className="v4ut-italic" style={{ color: c.gold }}>Netwerk</span>.
            </h2>
            <p style={{ fontSize: 18, lineHeight: 1.7, color: c.muted, fontWeight: 300 }}>
              Drie rollen, één weefsel. Partners, consulenten en ambassadors die samen één community vormen — en mee-delen in de groei.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {networkRoles.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.role} style={{
                  background: c.bg, border: `1px solid ${c.border}`, borderRadius: 16, padding: 32,
                  display: 'flex', flexDirection: 'column', gap: 20
                }}>
                  <div style={{ width: 50, height: 50, borderRadius: 12, background: c.gold, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={22} color={c.ink} strokeWidth={1.7} />
                  </div>
                  <div className="v4ut-display" style={{ fontSize: 34, color: c.text }}>{r.role}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.65, color: c.muted, flex: 1, fontWeight: 300 }}>{r.desc}</p>
                  <a href="#" className="v4ut-link-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14 }}>
                    {r.cta} <ArrowRight size={14} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* ───────── PIJLER 05: EVENTS & CATERING ───────── */}
      <motion.section
        id="events"
        variants={sectionFade} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        style={{ padding: '130px 32px' }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
            <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold }}>PIJLER 05 · 2027</div>
            <h2 className="v4ut-display" style={{ fontSize: 60, color: c.text }}>Events & <span className="v4ut-italic" style={{ color: c.gold }}>Catering</span></h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: c.muted, maxWidth: 680, marginBottom: 56, fontWeight: 300 }}>
            Seminars, retreats en community-bijeenkomsten. Met onze eigen KBO-traiteur kunnen we ook feesten en externe events catereren.
          </p>

          <div style={{ display: 'grid', gap: 0, border: `1px solid ${c.border}`, borderRadius: 16, overflow: 'hidden', background: c.surface }}>
            {events.map((e, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '120px 1fr auto auto',
                alignItems: 'center', padding: '30px 32px',
                borderBottom: i < events.length - 1 ? `1px solid ${c.border}` : 'none',
                gap: 24, background: c.surface, transition: 'background 0.4s'
              }}
                onMouseEnter={(e2) => (e2.currentTarget.style.background = c.surfaceElev)}
                onMouseLeave={(e2) => (e2.currentTarget.style.background = c.surface)}
              >
                <div>
                  <div className="v4ut-display" style={{ fontSize: 38, lineHeight: 1, color: c.text }}>{e.date}</div>
                  <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold, marginTop: 6 }}>{e.month} · 2026</div>
                </div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 500, marginBottom: 6, fontFamily: "'Cormorant Garamond', serif", color: c.text }}>{e.type}</div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: c.muted }}>
                    <MapPin size={13} color={c.rose} /> {e.city}
                  </div>
                </div>
                <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.muted }}>{e.spots.toUpperCase()}</div>
                <ArrowUpRight size={20} color={c.text} />
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32, padding: '26px 32px', background: c.surfaceElev, border: `1px solid ${c.border}`, borderRadius: 16, display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
            <Utensils size={20} color={c.gold} />
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: 15, color: c.text, fontWeight: 500 }}>Catering V4U — KBO geregistreerd.</strong>
              <span style={{ color: c.muted, fontSize: 14, marginLeft: 6, fontWeight: 300 }}>Voor onze eigen events én voor externe feesten, recepties en bedrijfsmomenten.</span>
            </div>
            <a href="#" className="v4ut-link-gold" style={{ fontSize: 14 }}>Aanvraag indienen →</a>
          </div>
        </div>
      </motion.section>

      {/* ───────── PIJLER 06: TOOLS & PODCAST ───────── */}
      <motion.section
        id="tools"
        variants={sectionFade} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        style={{ padding: '130px 32px' }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
            <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold }}>PIJLER 06 · LATER</div>
            <h2 className="v4ut-display" style={{ fontSize: 60, color: c.text }}>Tools & <span className="v4ut-italic" style={{ color: c.gold }}>Podcast</span></h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.65, color: c.muted, maxWidth: 680, marginBottom: 56, fontWeight: 300 }}>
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
                <div key={t.title} className="v4ut-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 12, background: c.rose, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={20} color={c.ink} strokeWidth={1.6} />
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 500, fontFamily: "'Cormorant Garamond', serif", color: c.text }}>{t.title}</div>
                  <p style={{ fontSize: 14, color: c.muted, lineHeight: 1.6, fontWeight: 300 }}>{t.desc}</p>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 44 }}>
            <a href={BEVESTIGING_URL} className="v4ut-btn v4ut-btn-ghost">Schrijf je in voor early access <ArrowRight size={16} /></a>
          </div>
        </div>
      </motion.section>

      {/* ───────── DE ROADMAP (overzicht, geen pijler) ───────── */}
      <motion.section
        id="roadmap"
        variants={sectionFade} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        style={{ background: c.surfaceElev, padding: '130px 32px' }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 80, flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold, marginBottom: 18 }}>HET OVERZICHT · DE TIJDLIJN</div>
              <h2 className="v4ut-display" style={{ fontSize: 68, color: c.text }}>De Reis <span className="v4ut-italic" style={{ color: c.gold }}>Vooruit</span>.</h2>
            </div>
            <p style={{ maxWidth: 360, color: c.muted, fontSize: 16, lineHeight: 1.65, fontWeight: 300 }}>
              Hoe het platform groeit. Geen vapor-roadmap — elke fase wordt publiek opgebouwd, met de community.
            </p>
          </div>

          <div style={{ position: 'relative' }}>
            {/* Connector line on desktop */}
            <div style={{ position: 'absolute', top: 23, left: 0, right: 0, height: 1, background: `repeating-linear-gradient(to right, ${c.borderStrong}, ${c.borderStrong} 6px, transparent 6px, transparent 12px)` }} className="v4ut-hide-mobile" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 28, position: 'relative' }}>
              {roadmap.map((r) => (
                <div key={r.phase} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    background: r.status === 'live' ? c.gold : c.bg,
                    border: `1px solid ${r.status === 'live' ? c.gold : c.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: r.status === 'live' ? c.ink : c.text,
                    fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: 22,
                    boxShadow: r.status === 'live' ? `0 0 0 8px ${c.goldSoft}` : 'none'
                  }}>{r.phase}</div>
                  <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: r.status === 'live' ? c.gold : c.muted }}>{r.label.toUpperCase()}</div>
                  <div style={{ fontSize: 21, fontWeight: 500, lineHeight: 1.3, fontFamily: "'Cormorant Garamond', serif", color: c.text }}>{r.title}</div>
                  <p style={{ fontSize: 14, color: c.muted, lineHeight: 1.6, fontWeight: 300 }}>{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ───────── MEMBERSHIP TIERS ───────── */}
      <motion.section
        id="word-lid"
        variants={sectionFade} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        style={{ padding: '130px 32px' }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <div className="v4ut-eyebrow" style={{ marginBottom: 20 }}>03 / Word lid</div>
            <h2 className="v4ut-display" style={{ fontSize: 68, marginBottom: 22, color: c.text }}>Drie manieren om <span className="v4ut-italic" style={{ color: c.gold }}>in te stappen</span>.</h2>
            <p style={{ fontSize: 17, color: c.muted, maxWidth: 600, margin: '0 auto', lineHeight: 1.7, fontWeight: 300 }}>
              Of je nu enkel wil meekijken of mee-bouwen — er is een tier die past. Cashback-multiplier loopt mee.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {tiers.map((t) => (
              <div key={t.name} style={{
                background: t.featured ? c.surfaceElev : c.surface,
                color: c.text,
                border: `1px solid ${t.featured ? c.gold : c.border}`,
                borderRadius: 22, padding: '44px 32px',
                display: 'flex', flexDirection: 'column', gap: 24,
                position: 'relative',
                transform: t.featured ? 'translateY(-8px)' : 'none',
                boxShadow: t.featured ? `0 0 0 1px ${c.gold}, 0 30px 70px -25px rgba(0,0,0,0.7)` : 'none'
              }}>
                {t.featured && (
                  <div style={{ position: 'absolute', top: -12, left: 32, background: c.gold, color: c.ink, padding: '5px 14px', borderRadius: 999, fontSize: 11, letterSpacing: '0.22em' }} className="v4ut-mono">
                    MEEST GEKOZEN
                  </div>
                )}
                <div>
                  <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold, marginBottom: 14 }}>{t.tagline.toUpperCase()}</div>
                  <div className="v4ut-display" style={{ fontSize: 40, marginBottom: 14, color: c.text }}>{t.name}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span className="v4ut-display" style={{ fontSize: 60, color: c.text }}>{t.price}</span>
                    <span style={{ fontSize: 14, color: c.muted }}>{t.period}</span>
                  </div>
                </div>
                <div className="v4ut-divider" />
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                  {t.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: c.text, fontWeight: 300 }}>
                      <Check size={16} color={c.gold} style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href={BEVESTIGING_URL} className={t.featured ? 'v4ut-btn v4ut-btn-primary' : 'v4ut-btn v4ut-btn-ghost'} style={{ justifyContent: 'center' }}>
                  {t.featured ? 'Word Member' : `Kies ${t.name}`} <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 48, textAlign: 'center', fontSize: 13, color: c.muted, fontWeight: 300 }}>
            Alle tiers maandelijks opzegbaar · Eerste maand 7-dagen geld terug · Cashback start vanaf eerste aankoop
          </div>
        </div>
      </motion.section>

      {/* ───────── FAQ-LITE ───────── */}
      <motion.section
        variants={sectionFade} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
        style={{ background: c.surfaceElev, padding: '130px 32px' }}
      >
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          <div className="v4ut-eyebrow" style={{ marginBottom: 20, textAlign: 'center' }}>04 / Vragen die we vaak krijgen</div>
          <h2 className="v4ut-display" style={{ fontSize: 52, textAlign: 'center', marginBottom: 56, color: c.text }}>Eerlijk over wat dit is — en wat <span className="v4ut-italic" style={{ color: c.gold }}>niet</span>.</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              { q: 'Is dit nu coaching of een webshop?', a: 'Het is een platform. Coaching is de eerste pijler die staat. Shop, cashback, netwerk en events bouwen we publiek mee op — je krijgt vroege toegang als lid.' },
              { q: 'Waarom de naam V4U / Vforunity.be?', a: 'V staat voor Verweven, Victory, Vigilance, Veritas. 4 voor stabiel fundament. Unity voor eendracht. Vforunity.be is het thuis van die filosofie.' },
              { q: 'Vervangt dit traditionele therapie?', a: 'Nee. We werken náást reguliere zorg, niet erin. Voor wie meer nodig heeft dan één uur per maand, en voor wie therapie niet werkte zoals het bij mij niet werkte.' },
              { q: 'Wat als ik enkel iets wil kopen, geen lid?', a: 'Mag. De shop is straks toegankelijk voor iedereen — leden krijgen alleen voordeligere prijzen en cashback-multiplier.' },
              { q: 'Hoe word ik partner of consulent?', a: 'Vanaf Q4 2026 — schrijf je nu in voor de wachtlijst, dan krijg je first-mover voorwaarden.' }
            ].map((item, i) => (
              <details key={i} style={{ borderTop: `1px solid ${c.borderSoft}`, padding: '26px 0' }}>
                <summary style={{ cursor: 'pointer', fontSize: 19, display: 'flex', justifyContent: 'space-between', alignItems: 'center', listStyle: 'none', color: c.text, fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
                  <span>{item.q}</span>
                  <Plus size={18} color={c.gold} />
                </summary>
                <p style={{ marginTop: 16, fontSize: 15, lineHeight: 1.7, color: c.muted, fontWeight: 300 }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ───────── FINAL CTA ───────── */}
      <section style={{ background: c.ink, color: c.text, padding: '150px 32px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 30%, rgba(217, 168, 118, 0.18), transparent 60%), radial-gradient(circle at 80% 70%, rgba(199, 123, 123, 0.10), transparent 50%)` }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 800, margin: '0 auto' }}>
          <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold, marginBottom: 26 }}>VFORUNITY.BE · DE BEWEGING</div>
          <h2 className="v4ut-display" style={{ fontSize: 'clamp(52px, 6vw, 88px)', marginBottom: 34 }}>
            Word vandaag <span className="v4ut-italic" style={{ color: c.gold }}>lid</span> van het platform.
          </h2>
          <p style={{ fontSize: 19, lineHeight: 1.65, color: c.muted, marginBottom: 44, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto', fontWeight: 300 }}>
            Coaching is live. Shop, cashback, netwerk en events bouwen we publiek mee op — leden bouwen mee, krijgen vroege toegang en delen mee in de groei.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={BEVESTIGING_URL} className="v4ut-btn v4ut-btn-primary" style={{ padding: '18px 30px', fontSize: 15 }}>Word lid <ArrowRight size={16} /></a>
            <a href={BEVESTIGING_URL} className="v4ut-btn v4ut-btn-ghost" style={{ padding: '18px 30px', fontSize: 15 }}>Plan kennismaking</a>
          </div>
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer style={{ background: c.bg, color: c.text, padding: '80px 32px 40px', borderTop: `1px solid ${c.borderSoft}` }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 40, marginBottom: 56 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                <div style={{ width: 32, height: 32, background: c.gold, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.ink, fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: 18 }}>V</div>
                <span className="v4ut-display" style={{ fontSize: 24 }}>V<span className="v4ut-italic" style={{ color: c.gold }}>4</span>U</span>
              </div>
              <p style={{ fontSize: 13, color: c.muted, lineHeight: 1.7, fontWeight: 300 }}>Een lifestyle-platform voor wie de cyclus wil doorbreken. Coaching, shop, cashback, netwerk en events op één plek.</p>
            </div>
            {[
              { title: 'Platform', links: ['Coaching', 'Shop', 'Cashback', 'Netwerk', 'Events'] },
              { title: 'Filosofie', links: ['V · 4 · Unity', 'Founder-verhaal', 'Roadmap', 'Manifest'] },
              { title: 'Word lid', links: ['Vrij account', 'Member', 'Inner Circle', 'Partner worden', 'Consulent worden'] },
              { title: 'Contact', links: ['hello@vforunity.be', 'KBO 0XXX.XXX.XXX', 'België & Nederland'] }
            ].map((col) => (
              <div key={col.title}>
                <div className="v4ut-mono" style={{ fontSize: 11, letterSpacing: '0.22em', color: c.gold, marginBottom: 18 }}>{col.title.toUpperCase()}</div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {col.links.map((l) => (
                    <li key={l}><a href="#" style={{ color: c.muted, textDecoration: 'none', fontSize: 14, fontWeight: 300 }}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ paddingTop: 32, borderTop: `1px solid ${c.borderSoft}`, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, fontSize: 12, color: c.muted }}>
            <span>© 2026 V for Unity · vforunity.be · Alle rechten voorbehouden</span>
            <span className="v4ut-mono" style={{ letterSpacing: '0.22em', color: c.gold }}>VERWEVEN · STABIEL · SAMEN</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default V4UTwilight;
