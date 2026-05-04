import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Activity, Apple, Moon, Smile, ArrowRight, ShieldCheck, Users } from 'lucide-react';

const colors = {
  primary: '#F5EFE6', // Warm sand
  accent: '#7A9CB5', // Soft dusty blue
  highlight: '#C4734A', // Terracotta
  text: '#2A2520', // Deep ink
  cream: '#FBF7F0', // Soft cream
};

const easing = [0.34, 1.56, 0.64, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easing } }
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export function V4UTogether() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Outfit:wght@300;400;500;600&family=Caveat:wght@500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div style={{ backgroundColor: colors.primary, color: colors.text, fontFamily: '"Outfit", sans-serif', minHeight: '100vh', overflowX: 'hidden' }}>
      
      {/* Background blobs */}
      <div style={{ position: 'fixed', top: '-10%', left: '-10%', width: '50vw', height: '50vw', borderRadius: '50%', backgroundColor: colors.accent, opacity: 0.05, filter: 'blur(80px)', zIndex: 0, pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', bottom: '-20%', right: '-10%', width: '60vw', height: '60vw', borderRadius: '50%', backgroundColor: colors.highlight, opacity: 0.03, filter: 'blur(100px)', zIndex: 0, pointerEvents: 'none' }} />

      {/* Nav */}
      <nav style={{ position: 'relative', zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 5%', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: colors.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: '"DM Serif Display", serif', fontSize: '1.2rem' }}>
            V
          </div>
          <span style={{ fontWeight: 500, fontSize: '1.1rem' }}>V4U <span style={{ opacity: 0.5, fontWeight: 400 }}>| V for Unity</span></span>
        </div>
        <button style={{ backgroundColor: 'transparent', border: 'none', fontFamily: '"Outfit", sans-serif', fontSize: '1rem', fontWeight: 500, color: colors.text, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          Start je reis <ArrowRight size={16} color={colors.highlight} />
        </button>
      </nav>

      {/* Hero */}
      <section style={{ position: 'relative', zIndex: 1, padding: '4rem 5% 6rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
          
          <motion.div initial="hidden" animate="visible" variants={fadeUp} style={{ flex: '1 1 400px', position: 'relative' }}>
            <div style={{ position: 'relative', borderRadius: '32px', overflow: 'hidden', boxShadow: `0 30px 60px -30px ${colors.accent}40`, aspectRatio: '3/4' }}>
              <img src={`${import.meta.env.BASE_URL}/v4u-founder.png`} alt="Founder" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            {/* Soft decorative element */}
            <div style={{ position: 'absolute', bottom: '-1.5rem', right: '-1.5rem', backgroundColor: colors.cream, padding: '1rem 1.5rem', borderRadius: '24px', boxShadow: `0 10px 30px -10px ${colors.text}20`, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: colors.accent }} />
              <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Je bent niet alleen.</span>
            </div>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={stagger} style={{ flex: '1 1 500px' }}>
            <motion.h1 variants={fadeUp} style={{ fontFamily: '"DM Serif Display", serif', fontSize: 'clamp(3rem, 5vw, 4.5rem)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
              Ik weet hoe het voelt om <span style={{ position: 'relative', display: 'inline-block' }}>
                vast te zitten.
                <svg width="100%" height="12" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', bottom: '-4px', left: 0, width: '100%', height: '12px', zIndex: -1 }}>
                  <path d="M2 9.5C20.5 3.5 45 -1.5 68 3.5C91 8.5 110.5 11.5 135 7.5C159.5 3.5 185 2 198 8.5" stroke={colors.highlight} strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
            </motion.h1>
            <motion.p variants={fadeUp} style={{ fontSize: '1.2rem', lineHeight: 1.6, opacity: 0.8, marginBottom: '2.5rem', fontWeight: 300 }}>
              Traditionele therapie werkte niet voor mij. Een uurtje praten per maand is vaak niet genoeg als je hele levensstijl om aandacht roept. V4U is de constante, warme support die ik zelf miste.
            </motion.p>
            <motion.div variants={fadeUp} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button style={{ backgroundColor: colors.highlight, color: '#fff', border: 'none', padding: '1rem 2rem', borderRadius: '999px', fontSize: '1rem', fontWeight: 500, cursor: 'pointer', boxShadow: `0 10px 20px -10px ${colors.highlight}80`, transition: 'transform 0.2s' }}>
                Plan een kennismaking
              </button>
              <button style={{ backgroundColor: 'transparent', color: colors.text, border: `1.5px solid ${colors.text}30`, padding: '1rem 2rem', borderRadius: '999px', fontSize: '1rem', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Ontdek onze aanpak
              </button>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* Waarom V4U bestaat */}
      <section style={{ backgroundColor: colors.cream, padding: '8rem 5%', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <motion.div variants={fadeUp} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: colors.accent }}>
              <Heart size={20} />
              <span style={{ fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.85rem' }}>Mijn verhaal</span>
            </motion.div>
            <motion.p variants={fadeUp} style={{ fontFamily: '"DM Serif Display", serif', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', lineHeight: 1.4, marginBottom: '3rem', color: colors.text }}>
              "Na een donkere periode zocht ik naar iets dat verder keek dan alleen mijn gedachten. Ik ontdekte dat mentale rust, fysieke gezondheid, slaap en voeding één geheel vormen. V4U is gebouwd op dat besef: we pakken je hele levensstijl aan, samen, stap voor stap."
            </motion.p>
            <motion.div variants={fadeUp} style={{ fontFamily: '"Caveat", cursive', fontSize: '2.5rem', color: colors.highlight, transform: 'rotate(-2deg)' }}>
              De Oprichter
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Hoe we samenwerken */}
      <section style={{ padding: '8rem 5%', position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '3rem', marginBottom: '1rem' }}>Hoe we samenwerken</h2>
          <p style={{ fontSize: '1.1rem', opacity: 0.7, maxWidth: '600px', margin: '0 auto' }}>Geen kille wachtkamers of afstandelijke intakes. Gewoon menselijk, toegankelijk en consistent.</p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {[
            { icon: <Users size={28} />, title: "Structurele Support", desc: "Meer dan één sessie per maand. We bieden doorlopende begeleiding omdat echte verandering tijd en ritme nodig heeft." },
            { icon: <Activity size={28} />, title: "1-op-1 & Community", desc: "Persoonlijke diepgang gecombineerd met de kracht van een groep. Je deelt je reis met mensen die jou begrijpen." },
            { icon: <ShieldCheck size={28} />, title: "De Hele Levensstijl", desc: "We kijken naar het complete plaatje: van je mind tot je beweging, voeding en rust. Alles is verbonden." }
          ].map((card, i) => (
            <motion.div key={i} variants={fadeUp} style={{ backgroundColor: '#fff', borderRadius: '24px', padding: '2.5rem', boxShadow: `0 20px 40px -20px ${colors.accent}15`, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '16px', backgroundColor: `${colors.accent}15`, color: colors.accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {card.icon}
              </div>
              <h3 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.6rem' }}>{card.title}</h3>
              <p style={{ fontSize: '1rem', lineHeight: 1.6, opacity: 0.75, fontWeight: 300 }}>{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Wat we samen aanpakken */}
      <section style={{ backgroundColor: colors.accent, color: '#fff', padding: '8rem 5%', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ fontFamily: '"DM Serif Display", serif', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: '3rem' }}>
            Alles is verbonden.
          </motion.h2>
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            {['Mentale Rust', 'Fysieke Training', 'Slaapritme', 'Voeding', 'Zelfvertrouwen', 'Longevity', 'Stress Management', 'Body Care', 'Focus', 'Balans'].map((tag, i) => (
              <motion.div key={i} variants={fadeUp} style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', padding: '0.75rem 1.5rem', borderRadius: '999px', fontSize: '1.05rem', fontWeight: 400 }}>
                {tag}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonial */}
      <section style={{ padding: '8rem 5%', position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ flex: '1 1 400px' }}>
            <div style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', aspectRatio: '4/3', boxShadow: `0 30px 60px -30px ${colors.text}30` }}>
              <img src={`${import.meta.env.BASE_URL}/v4u-tea.png`} alt="Warm tea" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ flex: '1 1 500px' }}>
            <motion.div variants={fadeUp} style={{ backgroundColor: '#fff', padding: '3rem', borderRadius: '24px', boxShadow: `0 20px 40px -20px ${colors.accent}20`, position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-1.5rem', left: '3rem', color: colors.highlight, opacity: 0.2 }}>
                <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" />
                </svg>
              </div>
              <p style={{ fontSize: '1.2rem', lineHeight: 1.6, fontStyle: 'italic', marginBottom: '2rem', opacity: 0.8 }}>
                "Voor het eerst voelde ik me echt gehoord. Geen klinische benadering, maar iemand die naast me stond en naar mijn hele leven keek. Het is niet zomaar coaching, het is een veilige haven om weer op te laden."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: colors.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.accent, fontWeight: 500, fontSize: '1.2rem' }}>
                  L
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>Lisa, 32</div>
                  <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>Vond haar rust terug</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: colors.cream, padding: '8rem 5%', textAlign: 'center', position: 'relative' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} style={{ maxWidth: '600px', margin: '0 auto' }}>
          <motion.h2 variants={fadeUp} style={{ fontFamily: '"DM Serif Display", serif', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: '1.5rem' }}>
            Klaar om samen te beginnen?
          </motion.h2>
          <motion.p variants={fadeUp} style={{ fontSize: '1.1rem', opacity: 0.8, marginBottom: '3rem', lineHeight: 1.6 }}>
            Geen verplichtingen, gewoon een goed en open gesprek. Laten we kijken of V4U is wat je nodig hebt.
          </motion.p>
          <motion.button variants={fadeUp} style={{ backgroundColor: colors.highlight, color: '#fff', border: 'none', padding: '1.25rem 3rem', borderRadius: '999px', fontSize: '1.1rem', fontWeight: 500, cursor: 'pointer', boxShadow: `0 10px 25px -10px ${colors.highlight}80`, transition: 'transform 0.2s' }}>
            Plan je gratis intake
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '3rem 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem', borderTop: `1px solid ${colors.text}10`, fontSize: '0.9rem', opacity: 0.7 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
          <span style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.2rem' }}>V4U</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>vforunity.be</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Instagram</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</a>
        </div>
      </footer>

    </div>
  );
}
