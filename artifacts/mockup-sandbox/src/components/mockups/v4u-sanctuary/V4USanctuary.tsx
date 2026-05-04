import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Circle, Activity, Brain, Apple } from 'lucide-react';

// Palette
const colors = {
  bgDark: '#0A1628',
  bgLight: '#F4EFE6',
  textDark: '#F4EFE6',
  textLight: '#0A1628',
  accent: '#B8876B', // Brushed bronze
  divider: 'rgba(176, 141, 87, 0.2)'
};

const easing = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easing } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export function V4USanctuary() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,400;1,600&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300;1,9..144,400&family=Manrope:wght@300;400;500&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div style={{ backgroundColor: colors.bgDark, color: colors.textDark, fontFamily: '"Manrope", sans-serif', minHeight: '100vh', overflowX: 'hidden' }}>
      
      {/* Noise overlay */}
      <div style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 50,
        opacity: 0.03,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} />

      {/* Nav */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2rem 5%', position: 'absolute', top: 0, width: '100%', zIndex: 10 }}>
        <div style={{ fontFamily: '"Fraunces", serif', fontSize: '1.5rem', fontWeight: 400, letterSpacing: '0.02em' }}>V4U</div>
        <button style={{ backgroundColor: 'transparent', border: `1px solid ${colors.accent}`, padding: '0.75rem 2rem', color: colors.textDark, fontSize: '0.85rem', letterSpacing: '0.05em', cursor: 'pointer', transition: 'all 0.3s ease', borderRadius: '2px' }}>
          Maak kennis
        </button>
      </nav>

      {/* Hero */}
      <section style={{ padding: '12rem 5% 8rem', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%', display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
          
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} style={{ flex: '1 1 500px' }}>
            <motion.div variants={fadeUp} style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: colors.accent, fontSize: '1.2rem', marginBottom: '1.5rem' }}>
              V for Unity
            </motion.div>
            <motion.h1 variants={fadeUp} style={{ fontFamily: '"Fraunces", serif', fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 300, lineHeight: 1.1, marginBottom: '2rem' }}>
              Een rustig huis voor wie <span style={{ fontStyle: 'italic', color: colors.accent }}>verloren liep.</span>
            </motion.h1>
            <motion.div variants={fadeUp} style={{ width: '60px', height: '1px', backgroundColor: colors.accent, marginBottom: '2rem' }} />
            <motion.p variants={fadeUp} style={{ fontSize: '1.1rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.8, maxWidth: '450px', marginBottom: '3rem' }}>
              Lifestyle coaching die verder kijkt dan een wekelijks gesprek. Een consistente begeleiding voor geest, lichaam, voeding en rust. Toegankelijk, aanwezig, en gebouwd op echte ervaring.
            </motion.p>
            <motion.button variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'none', border: 'none', color: colors.accent, fontSize: '1rem', cursor: 'pointer', padding: 0 }}>
              <span>Start je reis</span>
              <ArrowRight size={18} strokeWidth={1.5} />
            </motion.button>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: easing }} style={{ flex: '1 1 500px', height: '70vh', position: 'relative' }}>
            <img src={`${import.meta.env.BASE_URL}/v4u-hero.png`} alt="V4U Sanctuary" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} />
          </motion.div>

        </div>
      </section>

      {/* Founder Story */}
      <section style={{ backgroundColor: colors.bgLight, color: colors.textLight, padding: '10rem 5%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexWrap: 'wrap-reverse', gap: '6rem', alignItems: 'center' }}>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} style={{ flex: '1 1 400px' }}>
            <div style={{ position: 'relative', paddingBottom: '120%' }}>
              <img src={`${import.meta.env.BASE_URL}/v4u-founder.png`} alt="Founder" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} />
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} style={{ flex: '1 1 500px' }}>
            <motion.div variants={fadeUp} style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: colors.accent, fontSize: '1.2rem', marginBottom: '2rem' }}>
              Het Ontstaan
            </motion.div>
            <motion.p variants={fadeUp} style={{ fontFamily: '"Fraunces", serif', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontStyle: 'italic', fontWeight: 300, lineHeight: 1.4, marginBottom: '2rem' }}>
              "Na jaren in het donker te hebben gelopen, merkte ik dat één therapiesessie per maand niet genoeg was om mijn leven écht te kantelen. Ik miste een basis, een doorlopende steunlijn."
            </motion.p>
            <motion.p variants={fadeUp} style={{ fontSize: '1.05rem', lineHeight: 1.7, fontWeight: 400, opacity: 0.8, maxWidth: '500px' }}>
              V4U is ontstaan vanuit die leegte. We bouwen aan een ecosysteem dat er voor je is op de momenten dat je het echt nodig hebt, niet enkel op afspraak. Het is een fundering voor een compleet leven: mentaal, fysiek en emotioneel. We hebben dezelfde weg bewandeld.
            </motion.p>
          </motion.div>

        </div>
      </section>

      {/* Disciplines */}
      <section style={{ padding: '10rem 5%', borderTop: `1px solid ${colors.divider}` }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '6rem' }}>
            <div style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: colors.accent, fontSize: '1.2rem', marginBottom: '1rem' }}>
              Onze Pijlers
            </div>
            <h2 style={{ fontFamily: '"Fraunces", serif', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 300 }}>Wat we doen</h2>
          </motion.div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
            {[
              { icon: <Brain size={24} strokeWidth={1} />, title: "Geest", desc: "Mentale rust, focus en veerkracht. Diepgaande gesprekken gecombineerd met dagelijkse tools." },
              { icon: <Circle size={24} strokeWidth={1} />, title: "Lichaam", desc: "Bewustzijn en herstel. Leren luisteren naar de signalen die je fysieke voertuig je geeft." },
              { icon: <Apple size={24} strokeWidth={1} />, title: "Voeding", desc: "Geen diëten, maar brandstof. Begrijpen hoe wat je eet je stemming en energiepeil beïnvloedt." },
              { icon: <Activity size={24} strokeWidth={1} />, title: "Beweging", desc: "Duurzame activiteit en longevity. Een ritme vinden dat je lichaam versterkt zonder het te breken." }
            ].map((pillar, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ borderLeft: `1px solid ${colors.divider}`, paddingLeft: '2rem' }}>
                <div style={{ color: colors.accent, marginBottom: '2rem' }}>{pillar.icon}</div>
                <h3 style={{ fontFamily: '"Fraunces", serif', fontSize: '1.5rem', fontWeight: 400, marginBottom: '1rem' }}>{pillar.title}</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.6, opacity: 0.7, fontWeight: 300 }}>{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
          
        </div>
      </section>

      {/* Testimonial Pull-quote */}
      <section style={{ padding: '8rem 5%', backgroundColor: colors.bgDark }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontFamily: '"Fraunces", serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontStyle: 'italic', fontWeight: 300, lineHeight: 1.3, marginBottom: '2rem' }}>
            "Het voelt niet als een verplichting, maar als thuiskomen. Voor het eerst in jaren sta ik niet meer alleen in de storm."
          </p>
          <div style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: colors.accent, fontSize: '1.2rem' }}>
            — Een reisgenoot
          </div>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section style={{ backgroundColor: colors.bgLight, color: colors.textLight, padding: '12rem 5%', textAlign: 'center' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ maxWidth: '600px', margin: '0 auto' }}>
          <motion.h2 variants={fadeUp} style={{ fontFamily: '"Fraunces", serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, marginBottom: '1.5rem' }}>
            Begin <span style={{ fontStyle: 'italic', color: colors.accent }}>hier.</span>
          </motion.h2>
          <motion.p variants={fadeUp} style={{ fontSize: '1.1rem', lineHeight: 1.7, fontWeight: 400, opacity: 0.8, marginBottom: '3rem' }}>
            Geen drempels, geen oordeel. Plan een vrijblijvend intakegesprek en ontdek of onze aanpak bij jouw pad past.
          </motion.p>
          <motion.button variants={fadeUp} style={{ backgroundColor: colors.textLight, color: colors.bgLight, border: 'none', padding: '1.2rem 3rem', fontSize: '0.9rem', letterSpacing: '0.05em', cursor: 'pointer', borderRadius: '2px', transition: 'all 0.3s ease' }}>
            Plan je intake
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: colors.bgDark, color: colors.textDark, padding: '4rem 5%', borderTop: `1px solid ${colors.divider}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', opacity: 0.6, fontWeight: 300 }}>
        <div style={{ fontFamily: '"Fraunces", serif', fontSize: '1.2rem' }}>V4U</div>
        <div>vforunity.be</div>
        <div>© {new Date().getFullYear()} V4U</div>
      </footer>
      
    </div>
  );
}
