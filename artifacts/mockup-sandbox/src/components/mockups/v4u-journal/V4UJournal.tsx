import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MoveRight } from 'lucide-react';

const colors = {
  bone: '#F2EDE3',
  navy: '#1B2A4E',
  blush: '#D9B5A5',
  charcoal: '#1E1A17',
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
};

const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.5, ease: "easeOut" } }
};

export function V4UJournal() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200;0,300;0,400;0,500;0,600;1,200;1,300;1,400&family=Karla:wght@400;500;600&family=Lora:ital,wght@0,400;0,500;1,400&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div style={{ backgroundColor: colors.bone, color: colors.charcoal, fontFamily: '"Lora", serif', minHeight: '100vh', overflowX: 'hidden' }}>
      
      {/* Editorial Nav */}
      <nav style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        padding: '1.5rem 4%', 
        position: 'fixed', 
        top: 0, 
        width: '100%', 
        zIndex: 50,
        mixBlendMode: 'difference',
        color: colors.bone,
        fontFamily: '"Karla", sans-serif',
        textTransform: 'uppercase',
        letterSpacing: '0.2em',
        fontSize: '0.7rem',
        fontWeight: 500
      }}>
        <div style={{ display: 'flex', gap: '3rem' }}>
          <span>UITGAVE 01</span>
          <span className="hidden md:inline">VERHALEN</span>
        </div>
        <div style={{ fontSize: '1rem', fontFamily: '"Crimson Pro", serif', letterSpacing: '0', textTransform: 'none', fontStyle: 'italic' }}>
          V for Unity
        </div>
        <div style={{ display: 'flex', gap: '3rem' }}>
          <span className="hidden md:inline">DE METHODE</span>
          <span>INSCHRIJVEN</span>
        </div>
      </nav>

      {/* COVER */}
      <section style={{ height: '100vh', position: 'relative', display: 'flex', alignItems: 'center', padding: '0 4%' }}>
        <motion.div 
          initial="hidden" animate="visible" variants={fade}
          style={{ position: 'absolute', right: '5%', top: '15vh', width: '45vw', height: '70vh', zIndex: 1 }}
        >
          <img 
            src={`${import.meta.env.BASE_URL}/v4u-cover.png`} 
            alt="V for Unity Cover" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        </motion.div>

        <div style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: '1400px', margin: '0 auto' }}>
          <motion.div initial="hidden" animate="visible" variants={fadeUp} style={{ marginBottom: '2rem' }}>
            <span style={{ fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.75rem' }}>
              UITGAVE 01 · LENTE 2026
            </span>
          </motion.div>
          <motion.h1 
            initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.2 }}
            style={{ 
              fontFamily: '"Crimson Pro", serif', 
              fontSize: 'clamp(5rem, 12vw, 11rem)', 
              lineHeight: 0.85, 
              fontWeight: 300, 
              letterSpacing: '-0.02em',
              color: colors.navy,
              marginLeft: '-0.05em'
            }}
          >
            V for Unity
          </motion.h1>
          <motion.div 
            initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.4 }}
            style={{ marginTop: '2rem', maxWidth: '400px' }}
          >
            <p style={{ fontSize: '1.2rem', fontStyle: 'italic', lineHeight: 1.6 }}>
              Een Nieuwe Uitgave Over Hoe We Onszelf Dragen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* VAN DE OPRICHTER */}
      <section style={{ padding: '15vh 4%', position: 'relative' }}>
        <div style={{ position: 'absolute', left: '2rem', top: '15vh', fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.65rem', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
          01 / VAN DE OPRICHTER
        </div>
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '6rem' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} style={{ flex: '1 1 400px' }}>
            <img src={`${import.meta.env.BASE_URL}/v4u-founder.png`} alt="Founder" style={{ width: '100%', height: 'auto', aspectRatio: '3/4', objectFit: 'cover' }} />
            <div style={{ marginTop: '1rem', borderTop: `1px solid ${colors.charcoal}40`, paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontFamily: '"Karla", sans-serif', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              <span>Oprichter, V4U</span>
              <span style={{ fontStyle: 'italic', fontFamily: '"Lora", serif', textTransform: 'none', fontSize: '0.8rem' }}>Antwerpen</span>
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} style={{ flex: '1.5 1 500px', maxWidth: '650px' }}>
            <h2 style={{ fontFamily: '"Crimson Pro", serif', fontSize: '3rem', fontWeight: 300, marginBottom: '3rem', lineHeight: 1.1, color: colors.navy }}>
              Ik zocht een plek die niet bestond. <br/>Dus bouwde ik hem.
            </h2>
            
            <div style={{ 
              fontSize: '1.1rem', 
              lineHeight: 1.8, 
              textAlign: 'justify', 
              hyphens: 'auto',
              color: colors.charcoal
            }}>
              <p style={{ marginBottom: '1.5rem' }}>
                <span style={{ 
                  float: 'left', 
                  fontFamily: '"Crimson Pro", serif', 
                  fontSize: '4.5rem', 
                  lineHeight: 0.8, 
                  paddingTop: '0.2rem', 
                  paddingRight: '0.5rem', 
                  color: colors.navy 
                }}>E</span>
                en paar jaar geleden ging het licht uit. Niet metaforisch, maar letterlijk. Ik zat in een donkere periode en probeerde de klassieke route: therapie, één uur per week, praten op een stoel. Maar de uren daartussen — de andere 167 uren in een week — stond ik er alleen voor. Het klikte niet. Het voelde te fragmentarisch.
              </p>
              <p style={{ marginBottom: '1.5rem' }}>
                Traditionele begeleiding focust zich vaak op het hoofd, terwijl het lichaam, de voeding, de beweging en de slaap net zo hard schreeuwen om aandacht. Ik had geen behoefte aan een wekelijkse transactie; ik had behoefte aan een beweging. Een holistische aanpak die niet stopt bij de deur van de praktijk.
              </p>
              <p style={{ marginBottom: '2rem' }}>
                V4U is ontstaan vanuit die leegte. Een platform dat toegankelijker en consistenter is. We kijken naar het hele leven: mentale veerkracht, fysieke training, voeding en body care. Geen elitaire wellness, maar nuchtere, continue begeleiding voor iedereen die zichzelf beter wil dragen.
              </p>
              
              <div style={{ marginTop: '4rem', fontFamily: '"Crimson Pro", serif', fontStyle: 'italic', fontSize: '1.5rem', color: colors.navy }}>
                Oprichter
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* DE PIJLERS */}
      <section style={{ backgroundColor: colors.navy, color: colors.bone, padding: '15vh 4%', position: 'relative' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.75rem', marginBottom: '6rem', borderBottom: `1px solid ${colors.bone}40`, paddingBottom: '1rem' }}>
            02 / DE METHODE
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem 2rem' }}>
            {[
              { num: "I", title: "Mentale Ruimte", desc: "Niet alleen praten, maar systemen bouwen voor innerlijke rust." },
              { num: "II", title: "Fysieke Integriteit", desc: "Beweging als basis, niet als straf. Kracht voor de lange termijn." },
              { num: "III", title: "Voedend Leven", desc: "Wat je consumeert bepaalt hoe je denkt. Eenvoudige, krachtige voeding." },
              { num: "IV", title: "Consistentie", desc: "Toegankelijke support, verweven in je wekelijkse ritme. Geen losse sessies." }
            ].map((pillar, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <div style={{ fontFamily: '"Crimson Pro", serif', fontSize: '2.5rem', fontStyle: 'italic', color: colors.blush, marginBottom: '1rem' }}>
                  {pillar.num}.
                </div>
                <h3 style={{ fontFamily: '"Crimson Pro", serif', fontSize: '1.8rem', fontWeight: 400, marginBottom: '1rem' }}>
                  {pillar.title}
                </h3>
                <p style={{ fontFamily: '"Lora", serif', fontSize: '1rem', lineHeight: 1.6, opacity: 0.8 }}>
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO ESSAY */}
      <section style={{ padding: '15vh 4%' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem', alignItems: 'center' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ gridColumn: '1 / span 5' }}>
              <img src={`${import.meta.env.BASE_URL}/v4u-essay-1.png`} alt="Forest" style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }} />
              <div style={{ marginTop: '1rem', borderTop: `1px solid ${colors.charcoal}20`, paddingTop: '0.5rem', fontFamily: '"Karla", sans-serif', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Fig. 1 — De ruimte opzoeken.
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ gridColumn: '7 / span 6' }}>
              <img src={`${import.meta.env.BASE_URL}/v4u-essay-2.png`} alt="Journal" style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }} />
              <div style={{ marginTop: '1rem', borderTop: `1px solid ${colors.charcoal}20`, paddingTop: '0.5rem', fontFamily: '"Karla", sans-serif', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Fig. 2 — Reflectie als praktijk.
              </div>
            </motion.div>
          </div>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ width: '50%', margin: '8rem auto 0 auto' }}>
            <img src={`${import.meta.env.BASE_URL}/v4u-essay-3.png`} alt="Window" style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover' }} />
            <div style={{ marginTop: '1rem', borderTop: `1px solid ${colors.charcoal}20`, paddingTop: '0.5rem', fontFamily: '"Karla", sans-serif', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Fig. 3 — Een nieuw perspectief.
            </div>
          </motion.div>
        </div>
      </section>

      {/* PULL QUOTE */}
      <section style={{ backgroundColor: colors.blush, padding: '15vh 4%', textAlign: 'center' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{ width: '60px', height: '1px', backgroundColor: colors.navy, margin: '0 auto 3rem auto' }} />
          <h2 style={{ fontFamily: '"Crimson Pro", serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontStyle: 'italic', fontWeight: 300, lineHeight: 1.2, color: colors.navy }}>
            "Het gaat niet om de ene zware sessie, maar om de honderden kleine keuzes daarna."
          </h2>
          <div style={{ width: '60px', height: '1px', backgroundColor: colors.navy, margin: '3rem auto' }} />
          <div style={{ fontFamily: '"Karla", sans-serif', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: colors.navy }}>
            De Filosofie
          </div>
        </motion.div>
      </section>

      {/* DEELNEMEN (RSVP / Form) */}
      <section style={{ padding: '15vh 4%' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontFamily: '"Crimson Pro", serif', fontSize: '3.5rem', fontWeight: 300, color: colors.navy }}>Deelnemen</h2>
            <p style={{ fontFamily: '"Lora", serif', fontStyle: 'italic', fontSize: '1.2rem', marginTop: '1rem' }}>We starten de reis samen.</p>
          </div>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} onSubmit={(e) => e.preventDefault()}>
            <div style={{ borderBottom: `1px solid ${colors.charcoal}40`, paddingBottom: '0.5rem' }}>
              <input type="text" placeholder="Naam" style={{ width: '100%', background: 'transparent', border: 'none', fontFamily: '"Lora", serif', fontSize: '1.2rem', color: colors.charcoal, outline: 'none' }} />
            </div>
            <div style={{ borderBottom: `1px solid ${colors.charcoal}40`, paddingBottom: '0.5rem' }}>
              <input type="email" placeholder="E-mailadres" style={{ width: '100%', background: 'transparent', border: 'none', fontFamily: '"Lora", serif', fontSize: '1.2rem', color: colors.charcoal, outline: 'none' }} />
            </div>
            <div style={{ borderBottom: `1px solid ${colors.charcoal}40`, paddingBottom: '0.5rem' }}>
              <textarea placeholder="Waarom nu?" rows={3} style={{ width: '100%', background: 'transparent', border: 'none', fontFamily: '"Lora", serif', fontSize: '1.2rem', color: colors.charcoal, outline: 'none', resize: 'none' }} />
            </div>
            
            <button style={{ 
              marginTop: '2rem', 
              backgroundColor: colors.navy, 
              color: colors.bone, 
              border: 'none', 
              padding: '1.5rem', 
              fontFamily: '"Karla", sans-serif', 
              textTransform: 'uppercase', 
              letterSpacing: '0.2em', 
              fontSize: '0.8rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '1rem',
              cursor: 'pointer'
            }}>
              Intake Aanvragen <MoveRight size={16} />
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '4rem 4%', borderTop: `1px solid ${colors.charcoal}20`, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: '2rem' }}>
        <div>
          <div style={{ fontFamily: '"Crimson Pro", serif', fontSize: '2rem', fontStyle: 'italic', color: colors.navy }}>V for Unity</div>
          <div style={{ fontFamily: '"Karla", sans-serif', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.5rem' }}>© 2026 Lifestyle Coaching</div>
        </div>
        <div style={{ display: 'flex', gap: '3rem', fontFamily: '"Lora", serif', fontSize: '0.9rem', fontStyle: 'italic' }}>
          <a href="#" style={{ color: colors.charcoal, textDecoration: 'none' }}>vforunity.be</a>
          <a href="#" style={{ color: colors.charcoal, textDecoration: 'none' }}>Instagram</a>
          <a href="#" style={{ color: colors.charcoal, textDecoration: 'none' }}>Contact</a>
        </div>
      </footer>

    </div>
  );
}
