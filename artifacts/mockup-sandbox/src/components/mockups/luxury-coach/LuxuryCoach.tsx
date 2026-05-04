import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Star, ArrowRight } from 'lucide-react';

// Palette
const colors = {
  bg: '#FAF0EB',
  accent: '#B8876B',
  text: '#3D2B1F',
  white: '#FFFFFF',
  lightBg: '#FDF8F5',
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export function LuxuryCoach() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Raleway:wght@300;400;500&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  return (
    <div style={{ backgroundColor: colors.bg, color: colors.text, fontFamily: '"Raleway", sans-serif', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Nav */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2rem 5%', position: 'absolute', top: 0, width: '100%', zIndex: 10 }}>
        <div style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.5rem', fontWeight: 600, letterSpacing: '0.05em' }}>Elara</div>
        <button style={{ backgroundColor: 'transparent', border: `1px solid ${colors.text}`, padding: '0.75rem 2rem', color: colors.text, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em', cursor: 'pointer', transition: 'all 0.3s ease' }}>
          Inquire
        </button>
      </nav>

      {/* Hero */}
      <section style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img src={`${import.meta.env.BASE_URL}luxury-hero.png`} alt="Luxury Wellness" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }} />
          <div style={{ position: 'absolute', inset: 0, backgroundColor: colors.bg, opacity: 0.6, mixBlendMode: 'multiply' }} />
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to bottom, transparent 0%, ${colors.bg} 100%)`, opacity: 0.8 }} />
        </div>
        
        <motion.div 
          initial="hidden" animate="visible" variants={staggerContainer}
          style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 5%', maxWidth: '800px', marginTop: '10vh' }}
        >
          <motion.h1 variants={fadeUp} style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(4rem, 8vw, 7rem)', fontStyle: 'italic', fontWeight: 400, lineHeight: 1.1, marginBottom: '1.5rem', color: colors.text }}>
            Become Undeniable.
          </motion.h1>
          <motion.p variants={fadeUp} style={{ fontSize: '1.1rem', lineHeight: 1.6, fontWeight: 300, letterSpacing: '0.05em', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            High-end life and leadership coaching for the woman who refuses to settle for anything less than extraordinary.
          </motion.p>
          <motion.button variants={fadeUp} style={{ backgroundColor: colors.text, color: colors.bg, border: 'none', padding: '1rem 3rem', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.1em', display: 'inline-flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}>
            Begin The Journey <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </section>

      {/* Who This Is For */}
      <section style={{ padding: '10rem 5%', backgroundColor: colors.bg, textAlign: 'center' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} style={{ maxWidth: '800px', margin: '0 auto' }}>
          <motion.div variants={fadeUp} style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem', color: colors.accent }}>
            <Sparkles size={24} strokeWidth={1} />
          </motion.div>
          <motion.h2 variants={fadeUp} style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2.5rem', fontStyle: 'italic', marginBottom: '3rem' }}>
            You've built the beautiful life.<br/>Now it's time to build the extraordinary one.
          </motion.h2>
          <motion.p variants={fadeUp} style={{ fontSize: '1.1rem', lineHeight: 1.8, fontWeight: 300, color: colors.text, opacity: 0.8 }}>
            You are a successful, driven woman. From the outside, you have it all. But inside, you feel a quiet stirring—a pull toward a next level that requires more than just strategy. It requires a shedding of old skins, a deepening of your personal power, and a commitment to your most authentic desires. 
          </motion.p>
        </motion.div>
      </section>

      {/* Signature Programme */}
      <section style={{ padding: '8rem 5%', backgroundColor: colors.lightBg }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '6rem' }}>
            <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '3rem', fontStyle: 'italic' }}>The Signature Path</h2>
            <div style={{ width: '40px', height: '1px', backgroundColor: colors.accent, margin: '2rem auto' }} />
          </motion.div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
            {[
              { icon: <Heart size={28} strokeWidth={1} />, title: "Radical Embodiment", desc: "Return to your feminine essence. Lead from a place of deep knowing rather than constant doing." },
              { icon: <Star size={28} strokeWidth={1} />, title: "Visionary Leadership", desc: "Command rooms and boardrooms not with force, but with an undeniable magnetic presence." },
              { icon: <Sparkles size={28} strokeWidth={1} />, title: "Sensual Wealth", desc: "Create and receive abundance that feels as good as it looks. A luxurious approach to impact." }
            ].map((pillar, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center' }}>
                <div style={{ color: colors.accent, marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>{pillar.icon}</div>
                <h3 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.8rem', marginBottom: '1rem' }}>{pillar.title}</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.7, opacity: 0.8, fontWeight: 300 }}>{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section style={{ padding: '10rem 5%', backgroundColor: colors.bg }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontStyle: 'italic', lineHeight: 1.3, color: colors.text, marginBottom: '3rem' }}>
            "Working with her didn't just change my business; it changed how I exist in the world. I am softer, yet infinitely more powerful."
          </p>
          <div style={{ textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em', color: colors.accent }}>— Sarah M., CEO & Founder</div>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '0', backgroundColor: colors.lightBg, display: 'flex', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 500px', minHeight: '600px', position: 'relative' }}>
          <img src={`${import.meta.env.BASE_URL}luxury-portrait.png`} alt="Coach Portrait" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
        </div>
        <div style={{ flex: '1 1 500px', padding: '8rem 5%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ maxWidth: '500px', margin: '0 auto' }}>
            <motion.h2 variants={fadeUp} style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '3rem', fontStyle: 'italic', marginBottom: '2rem' }}>Meet Elara</motion.h2>
            <motion.p variants={fadeUp} style={{ fontSize: '1rem', lineHeight: 1.8, fontWeight: 300, marginBottom: '2rem', opacity: 0.8 }}>
              After a decade in high-stakes corporate leadership, I realized the women at the top were starving for something real. We had the accolades, but lacked the deep, rich fulfillment we were promised.
            </motion.p>
            <motion.p variants={fadeUp} style={{ fontSize: '1rem', lineHeight: 1.8, fontWeight: 300, marginBottom: '3rem', opacity: 0.8 }}>
              I created this space for the woman who wants it all—the wealth, the impact, the deep love, and the exquisite joy of simply being alive. 
            </motion.p>
            <motion.div variants={fadeUp} style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2rem', fontStyle: 'italic', color: colors.accent }}>
              Warmly, Elara
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Apply CTA */}
      <section style={{ padding: '12rem 5%', backgroundColor: colors.bg, textAlign: 'center' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ maxWidth: '600px', margin: '0 auto' }}>
          <motion.h2 variants={fadeUp} style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '3.5rem', fontStyle: 'italic', marginBottom: '1.5rem' }}>An Invitation</motion.h2>
          <motion.p variants={fadeUp} style={{ fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, marginBottom: '4rem', opacity: 0.8 }}>
            My private coaching practice is highly intimate and strictly by application. If you feel the pull, I invite you to step forward.
          </motion.p>
          <motion.button variants={fadeUp} style={{ backgroundColor: colors.text, color: colors.bg, border: 'none', padding: '1.25rem 4rem', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '0.15em', cursor: 'pointer', transition: 'all 0.3s ease' }}>
            Apply for Private Coaching
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '3rem 5%', borderTop: `1px solid ${colors.accent}40`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.6 }}>
        <div>© 2024 Elara Coaching</div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <span style={{ cursor: 'pointer' }}>Instagram</span>
          <span style={{ cursor: 'pointer' }}>Terms</span>
        </div>
      </footer>
    </div>
  );
}
