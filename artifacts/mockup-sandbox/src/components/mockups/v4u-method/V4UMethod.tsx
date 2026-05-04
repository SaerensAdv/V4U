import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Linkedin, CheckCircle2, Brain, Activity, Apple, Moon, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const colors = {
  bg: '#FFFFFF',
  bgAlt: '#F6F7F9',
  primary: '#3B5BDB',
  primaryLight: '#E8EEFB',
  text: '#0F1419',
  textMuted: '#5C6573',
  border: '#E5E7EB'
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const cardHover = {
  rest: { y: 0, boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(15,20,25,0)' },
  hover: { y: -2, boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 16px rgba(15,20,25,0.06)' }
};

export function V4UMethod() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Manrope:wght@300;400;500;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div style={{ backgroundColor: colors.bg, color: colors.text, fontFamily: '"Manrope", sans-serif', minHeight: '100vh', overflowX: 'hidden', WebkitFontSmoothing: 'antialiased' }}>
      
      {/* Nav */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', borderBottom: `1px solid ${colors.border}` }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '24px', height: '24px', backgroundColor: colors.primary, borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 700, fontFamily: '"JetBrains Mono", monospace' }}>V</span>
            </div>
            <span style={{ fontWeight: 700, letterSpacing: '-0.02em', fontSize: '1.125rem' }}>V4U</span>
          </div>
          
          <div style={{ display: 'none', gap: '2rem', '@media (minWidth: 768px)': { display: 'flex' } }}>
            {['Methode', 'Pijlers', 'Verhalen', 'Prijzen'].map((item) => (
              <a key={item} href="#" style={{ color: colors.textMuted, textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500, transition: 'color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.color = colors.text} onMouseOut={(e) => e.currentTarget.style.color = colors.textMuted}>
                {item}
              </a>
            ))}
          </div>

          <button style={{ padding: '0.5rem 1rem', border: `1px solid ${colors.border}`, borderRadius: '6px', backgroundColor: 'transparent', color: colors.text, fontWeight: 500, fontSize: '0.875rem', cursor: 'pointer', transition: 'all 0.2s ease' }} onMouseOver={(e) => {e.currentTarget.style.borderColor = colors.text}} onMouseOut={(e) => {e.currentTarget.style.borderColor = colors.border}}>
            Start intake
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: '6rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} style={{ maxWidth: '540px' }}>
            <motion.div variants={fadeUp} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.25rem 0.75rem', backgroundColor: colors.bgAlt, border: `1px solid ${colors.border}`, borderRadius: '99px', marginBottom: '2rem' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: colors.primary }} />
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em' }}>V for Unity Method</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: '1.5rem' }}>
              Een methode voor een leven dat werkt.
            </motion.h1>
            
            <motion.p variants={fadeUp} style={{ fontSize: '1.125rem', lineHeight: 1.6, color: colors.textMuted, marginBottom: '2.5rem' }}>
              Geen traditionele therapie, geen losse flodders. Een systematische aanpak voor je mentale rust, fysieke kracht en dagelijkse energie. Betaalbaar, consistent en gebouwd voor de lange termijn.
            </motion.p>
            
            <motion.div variants={fadeUp} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <button style={{ padding: '0.875rem 1.5rem', backgroundColor: colors.primary, color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 600, fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'background-color 0.2s ease' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2f4bba'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = colors.primary}>
                Boek een intake <ArrowRight size={18} />
              </button>
              <button style={{ padding: '0.875rem 1.5rem', backgroundColor: 'transparent', color: colors.text, border: 'none', fontWeight: 600, fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', border: `1px solid ${colors.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Play size={12} fill="currentColor" />
                </div>
                Bekijk hoe het werkt
              </button>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: "easeOut" }} style={{ position: 'relative', height: '100%', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Abstract System Diagram */}
            <svg width="100%" height="100%" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Grid Background */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill={colors.border} />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#grid)" />
              
              {/* Connections */}
              <path d="M200 100 L300 200 L200 300 L100 200 Z" stroke={colors.border} strokeWidth="1" strokeDasharray="4 4" />
              <path d="M200 150 L250 200 L200 250 L150 200 Z" stroke={colors.primaryLight} strokeWidth="2" />
              <line x1="200" y1="100" x2="200" y2="300" stroke={colors.border} strokeWidth="1" />
              <line x1="100" y1="200" x2="300" y2="200" stroke={colors.border} strokeWidth="1" />

              {/* Central Node */}
              <circle cx="200" cy="200" r="12" fill={colors.primary} />
              
              {/* External Nodes */}
              <g transform="translate(200, 100)">
                <circle cx="0" cy="0" r="24" fill={colors.bg} stroke={colors.primary} strokeWidth="1.5" />
                <path d="M-6 -6 L6 -6 M-6 0 L6 0 M-6 6 L6 6" stroke={colors.primary} strokeWidth="1.5" strokeLinecap="round" />
              </g>

              <g transform="translate(300, 200)">
                <circle cx="0" cy="0" r="24" fill={colors.bg} stroke={colors.text} strokeWidth="1.5" />
                <circle cx="0" cy="0" r="8" fill="none" stroke={colors.text} strokeWidth="1.5" />
              </g>

              <g transform="translate(200, 300)">
                <circle cx="0" cy="0" r="24" fill={colors.bg} stroke={colors.text} strokeWidth="1.5" />
                <path d="M-6 0 L0 -6 L6 0" stroke={colors.text} strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </g>

              <g transform="translate(100, 200)">
                <circle cx="0" cy="0" r="24" fill={colors.bg} stroke={colors.text} strokeWidth="1.5" />
                <rect x="-6" y="-6" width="12" height="12" stroke={colors.text} strokeWidth="1.5" fill="none" />
              </g>

              {/* Data points */}
              <rect x="230" y="80" width="40" height="20" rx="4" fill={colors.bg} stroke={colors.border} />
              <text x="250" y="93" fill={colors.textMuted} fontSize="10" fontFamily='"JetBrains Mono", monospace' textAnchor="middle">MIND</text>

              <rect x="310" y="230" width="40" height="20" rx="4" fill={colors.bg} stroke={colors.border} />
              <text x="330" y="243" fill={colors.textMuted} fontSize="10" fontFamily='"JetBrains Mono", monospace' textAnchor="middle">BODY</text>

              <rect x="130" y="310" width="40" height="20" rx="4" fill={colors.bg} stroke={colors.border} />
              <text x="150" y="323" fill={colors.textMuted} fontSize="10" fontFamily='"JetBrains Mono", monospace' textAnchor="middle">FUEL</text>

              <rect x="50" y="150" width="40" height="20" rx="4" fill={colors.bg} stroke={colors.border} />
              <text x="70" y="163" fill={colors.textMuted} fontSize="10" fontFamily='"JetBrains Mono", monospace' textAnchor="middle">REST</text>
            </svg>
          </motion.div>

        </div>
      </section>

      {/* Credibility / Story */}
      <section style={{ borderTop: `1px solid ${colors.border}`, borderBottom: `1px solid ${colors.border}`, backgroundColor: colors.bgAlt }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', '@media (minWidth: 768px)': { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' } }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: colors.border, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '100%', backgroundColor: '#D1D5DB' }} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>Oprichter V4U</div>
              <div style={{ color: colors.textMuted, fontSize: '0.875rem' }}>"Ik zocht dit zelf na mijn donkerste periode. Het bestond niet."</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '2rem', color: colors.textMuted }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={18} color={colors.primary} />
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Ervaringsdeskundige</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={18} color={colors.primary} />
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Gecertificeerd</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Linkedin size={18} />
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Geverifieerd netwerk</span>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: '8rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} style={{ marginBottom: '4rem' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>01 / Werkwijze</div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.02em', maxWidth: '600px' }}>Een helder pad in plaats van eindeloze sessies.</h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
          {[
            { num: '01', title: 'Intake & Baseline', desc: 'Waar sta je nu? We meten mentaal, fysiek en routines.' },
            { num: '02', title: 'Het Systeem', desc: 'Implementatie van de V4U methode: simpele, schaalbare gewoontes.' },
            { num: '03', title: 'Consistente Syncs', desc: 'Geen 1x per maand, maar wekelijkse check-ins en iteraties.' },
            { num: '04', title: 'Onafhankelijkheid', desc: 'Het doel is dat je mij uiteindelijk niet meer nodig hebt.' }
          ].map((step, i) => (
            <motion.div key={i} variants={cardHover} initial="rest" whileHover="hover" style={{ padding: '2rem', backgroundColor: colors.bg, border: `1px solid ${colors.border}`, borderRadius: '8px', cursor: 'default' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.25rem', color: colors.border, marginBottom: '1.5rem', fontWeight: 400 }}>{step.num}</div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.75rem' }}>{step.title}</h3>
              <p style={{ color: colors.textMuted, fontSize: '0.9375rem', lineHeight: 1.6 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section style={{ padding: '8rem 2rem', backgroundColor: colors.bgAlt }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} style={{ marginBottom: '4rem', display: 'flex', flexDirection: 'column', gap: '1rem', '@media (minWidth: 768px)': { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' } }}>
            <div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>02 / Fundering</div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.02em', maxWidth: '500px' }}>Alles is met elkaar verbonden.</h2>
            </div>
            <p style={{ color: colors.textMuted, maxWidth: '400px', fontSize: '1rem', lineHeight: 1.6 }}>
              Je kunt je niet goed voelen als je lichaam niet meewerkt. We kijken naar het totale systeem.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1px', backgroundColor: colors.border, border: `1px solid ${colors.border}` }}>
            {[
              { icon: <Brain size={24} strokeWidth={1.5} />, title: 'Mindset & Focus', desc: 'Loslaten van mentale ruis, bouwen van veerkracht.' },
              { icon: <Activity size={24} strokeWidth={1.5} />, title: 'Beweging', desc: 'Functionele training. Niet voor instagram, maar voor je leven.' },
              { icon: <Apple size={24} strokeWidth={1.5} />, title: 'Voeding', desc: 'Brandstof in plaats van troost. Simpel en voedzaam.' },
              { icon: <Moon size={24} strokeWidth={1.5} />, title: 'Herstel & Slaap', desc: 'Waar het daadwerkelijke bouwen plaatsvindt.' }
            ].map((pillar, i) => (
              <div key={i} style={{ backgroundColor: colors.bg, padding: '3rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ color: colors.primary }}>{pillar.icon}</div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.5rem' }}>{pillar.title}</h3>
                  <p style={{ color: colors.textMuted, fontSize: '0.9375rem', lineHeight: 1.6 }}>{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '8rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} style={{ marginBottom: '4rem' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: colors.textMuted, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>03 / Resultaten</div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.02em' }}>Systeem validatie.</h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { quote: "Na jaren aanmodderen met therapeuten gaf dit me eindelijk een concreet stappenplan. Geen zweverig gedoe, maar actie.", name: "Thomas V.", role: "Ondernemer" },
            { quote: "De combinatie van mentaal en fysiek is goud. V4U snapt dat je het één niet zonder het ander kunt fixen.", name: "Sarah de B.", role: "Manager" },
            { quote: "Consistency is key. Dat je niet 1x per maand een uur praat, maar echt een systeem in je leven integreert.", name: "Jeroen K.", role: "Developer" }
          ].map((test, i) => (
            <motion.div key={i} variants={cardHover} initial="rest" whileHover="hover" style={{ padding: '2rem', backgroundColor: colors.bgAlt, border: `1px solid ${colors.border}`, borderRadius: '8px' }}>
              <p style={{ fontSize: '1rem', lineHeight: 1.6, color: colors.text, marginBottom: '2rem', fontWeight: 500 }}>"{test.quote}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: colors.border }} />
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{test.name}</div>
                  <div style={{ fontSize: '0.75rem', color: colors.textMuted }}>{test.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing / CTA */}
      <section style={{ padding: '4rem 2rem 8rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ backgroundColor: colors.text, color: colors.bg, borderRadius: '16px', padding: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          {/* Abstract bg element */}
          <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '400px', height: '400px', borderRadius: '50%', border: `1px solid rgba(255,255,255,0.1)`, pointerEvents: 'none' }} />
          
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>Eén plan, alles inbegrepen</div>
          <h2 style={{ fontSize: '3rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '1.5rem', maxWidth: '600px' }}>Start jouw systeem.</h2>
          <p style={{ fontSize: '1.125rem', color: 'rgba(255,255,255,0.7)', marginBottom: '3rem', maxWidth: '500px', lineHeight: 1.6 }}>
            Een maandelijks lidmaatschap voor totale lifestyle coaching. Toegankelijk, schaalbaar en effectief.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start', textAlign: 'left', marginBottom: '3rem' }}>
            {['1-op-1 strategie sessies', 'Persoonlijk actieplan (Mind & Body)', 'Wekelijkse voortgangs checks', 'Community toegang'].map((feature, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <CheckCircle2 size={20} color={colors.primary} />
                <span style={{ fontSize: '1rem' }}>{feature}</span>
              </div>
            ))}
          </div>

          <button style={{ padding: '1rem 2rem', backgroundColor: colors.primary, color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 600, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', transition: 'transform 0.2s ease', transform: 'scale(1)' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
            Plan een vrijblijvende intake
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: `1px solid ${colors.border}`, padding: '4rem 2rem', backgroundColor: colors.bgAlt }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '4rem', '@media (minWidth: 768px)': { flexDirection: 'row', justifyContent: 'space-between' } }}>
          <div style={{ maxWidth: '300px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <div style={{ width: '24px', height: '24px', backgroundColor: colors.text, borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 700, fontFamily: '"JetBrains Mono", monospace' }}>V</span>
              </div>
              <span style={{ fontWeight: 700, letterSpacing: '-0.02em', fontSize: '1.125rem' }}>V4U</span>
            </div>
            <p style={{ color: colors.textMuted, fontSize: '0.875rem', lineHeight: 1.6 }}>
              V for Unity. Een systematische benadering van lifestyle, gezondheid en prestatie.
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '4rem' }}>
            <div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: colors.text, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', fontWeight: 600 }}>Platform</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <a href="#" style={{ color: colors.textMuted, textDecoration: 'none', fontSize: '0.875rem' }}>Methode</a>
                <a href="#" style={{ color: colors.textMuted, textDecoration: 'none', fontSize: '0.875rem' }}>Over V4U</a>
                <a href="#" style={{ color: colors.textMuted, textDecoration: 'none', fontSize: '0.875rem' }}>Prijzen</a>
              </div>
            </div>
            <div>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', color: colors.text, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', fontWeight: 600 }}>Contact</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <a href="https://vforunity.be" style={{ color: colors.textMuted, textDecoration: 'none', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>vforunity.be <ArrowUpRight size={12} /></a>
                <a href="#" style={{ color: colors.textMuted, textDecoration: 'none', fontSize: '0.875rem' }}>Instagram</a>
                <a href="#" style={{ color: colors.textMuted, textDecoration: 'none', fontSize: '0.875rem' }}>LinkedIn</a>
              </div>
            </div>
          </div>
        </div>
        
        <div style={{ maxWidth: '1200px', margin: '4rem auto 0', paddingTop: '2rem', borderTop: `1px solid ${colors.border}`, display: 'flex', flexDirection: 'column', gap: '1rem', color: colors.textMuted, fontSize: '0.75rem', '@media (minWidth: 768px)': { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' } }}>
          <div>© {new Date().getFullYear()} V for Unity. Alle rechten voorbehouden.</div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Voorwaarden</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
