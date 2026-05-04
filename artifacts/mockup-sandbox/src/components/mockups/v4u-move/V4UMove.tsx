import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MoveRight, ChevronRight, Activity, Heart, Shield, Battery } from 'lucide-react';

const colors = {
  blue: '#0023F5',
  black: '#0A0A0A',
  white: '#FAFAF7',
  lime: '#D4FF00',
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const slideUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
};

export function V4UMove() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@700;800&family=Public+Sans:wght@400;600;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    // Add custom styles for the button offset shadow
    const style = document.createElement('style');
    style.innerHTML = `
      .v4u-btn {
        box-shadow: 4px 4px 0px ${colors.black};
        transition: transform 0.2s, box-shadow 0.2s;
      }
      .v4u-btn:hover {
        transform: translate(2px, 2px);
        box-shadow: 2px 2px 0px ${colors.black};
      }
      .v4u-btn-dark {
        box-shadow: 4px 4px 0px ${colors.blue};
        transition: transform 0.2s, box-shadow 0.2s;
      }
      .v4u-btn-dark:hover {
        transform: translate(2px, 2px);
        box-shadow: 2px 2px 0px ${colors.blue};
      }
      .v4u-marquee {
        white-space: nowrap;
        overflow: hidden;
        display: inline-block;
        animation: marquee 20s linear infinite;
      }
      .v4u-marquee-content {
        display: inline-block;
      }
      @keyframes marquee {
        0% { transform: translate3d(0, 0, 0); }
        100% { transform: translate3d(-50%, 0, 0); }
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(link);
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div style={{ backgroundColor: colors.white, color: colors.black, fontFamily: '"Public Sans", sans-serif', minHeight: '100vh', overflowX: 'hidden' }}>
      
      {/* Nav */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 5%', position: 'absolute', top: 0, width: '100%', zIndex: 10, borderBottom: `1px solid rgba(250, 250, 247, 0.2)` }}>
        <div style={{ fontFamily: '"Anton", sans-serif', fontSize: '2.5rem', color: colors.white, letterSpacing: '0.02em', lineHeight: 1 }}>
          V4U
        </div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', display: 'none', '@media (min-width: 768px)': { display: 'flex' } }}>
          {['DE METHODE', 'AANPAK', 'OVER MIJ', 'FAQ'].map(link => (
            <a key={link} href="#" style={{ color: colors.white, textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.05em' }}>
              {link}
            </a>
          ))}
        </div>
        <button className="v4u-btn" style={{ backgroundColor: colors.lime, color: colors.black, border: `2px solid \${colors.black}`, padding: '0.75rem 1.5rem', fontFamily: '"Public Sans", sans-serif', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '0.05em', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          BEGIN NU <MoveRight size={18} strokeWidth={3} />
        </button>
      </nav>

      {/* Hero */}
      <section style={{ backgroundColor: colors.blue, color: colors.white, position: 'relative', overflow: 'hidden', padding: '12rem 5% 6rem' }}>
        <div style={{ position: 'absolute', right: 0, bottom: 0, width: '50%', height: '100%', zIndex: 0, opacity: 0.8, mixBlendMode: 'luminosity' }}>
          <img src={`\${import.meta.env.BASE_URL}v4u-hero.png`} alt="Momentum" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left center' }} />
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to right, \${colors.blue} 0%, transparent 100%)` }} />
        </div>

        <motion.div initial="hidden" animate="visible" variants={staggerContainer} style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
          <motion.h1 variants={slideUp} style={{ fontFamily: '"Anton", sans-serif', fontSize: 'clamp(80px, 12vw, 220px)', lineHeight: 0.85, textTransform: 'uppercase', margin: '0 0 2rem -0.05em', letterSpacing: '0.01em', wordBreak: 'break-word' }}>
            STOP<br />WACHTEN.<br />BEGIN<br />VANDAAG.
          </motion.h1>
          <motion.p variants={slideUp} style={{ fontSize: 'clamp(1.2rem, 2vw, 1.8rem)', fontWeight: 600, maxWidth: '600px', marginBottom: '3rem', lineHeight: 1.4 }}>
            Geen 1-uur sessies per maand. Een volledige lifestyle transformatie: Mentaal, fysiek, voeding en focus. Consistent, toegankelijk, rauw.
          </motion.p>
          <motion.div variants={slideUp}>
            <button className="v4u-btn" style={{ backgroundColor: colors.lime, color: colors.black, border: `3px solid \${colors.black}`, padding: '1.25rem 2.5rem', fontFamily: '"Public Sans", sans-serif', fontWeight: 800, textTransform: 'uppercase', fontSize: '1.2rem', letterSpacing: '0.05em', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
              PLAN JE INTAKE <ArrowRight strokeWidth={3} />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Marquee */}
      <div style={{ backgroundColor: colors.black, color: colors.white, padding: '1.5rem 0', overflow: 'hidden', display: 'flex', borderTop: `4px solid \${colors.lime}`, borderBottom: `4px solid \${colors.lime}` }}>
        <div className="v4u-marquee" style={{ fontFamily: '"Anton", sans-serif', fontSize: '3rem', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
          <div className="v4u-marquee-content">
            {Array(4).fill("MENTAAL · LICHAAM · VOEDING · LONGEVITY · SLAAP · FOCUS · ENERGIE · ").map((text, i) => (
              <span key={i} style={{ paddingRight: '1rem' }}>{text}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <section style={{ backgroundColor: colors.lime, color: colors.black, padding: '4rem 5%', borderBottom: `8px solid \${colors.black}` }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
          {[
            { stat: "1 OP 1", label: "PERSOONLIJKE COACHING" },
            { stat: "24/7", label: "TOEGANG TOT COMMUNITY" },
            { stat: "0", label: "WACHTLIJST" },
            { stat: "7", label: "DAGEN TOT START" }
          ].map((item, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ borderLeft: `4px solid \${colors.black}`, paddingLeft: '1.5rem' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3.5rem', fontWeight: 800, lineHeight: 1, marginBottom: '0.5rem', letterSpacing: '-0.05em' }}>{item.stat}</div>
              <div style={{ fontFamily: '"Public Sans", sans-serif', fontWeight: 800, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{item.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: '8rem 5%', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ order: 2, '@media (max-width: 768px)': { order: 1 } }}>
            <motion.div variants={slideUp} style={{ width: '60px', height: '12px', backgroundColor: colors.blue, transform: 'rotate(-12deg)', marginBottom: '2rem' }} />
            <motion.h2 variants={slideUp} style={{ fontFamily: '"Anton", sans-serif', fontSize: 'clamp(3rem, 5vw, 5rem)', lineHeight: 1, marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
              IK BEN DAAR GEWEEST. JIJ HOEFT HET NIET ALLEEN TE DOEN.
            </motion.h2>
            <motion.p variants={slideUp} style={{ fontSize: '1.2rem', lineHeight: 1.6, fontWeight: 400, marginBottom: '1.5rem' }}>
              Jarenlang zat ik vast in een donkere periode. De traditionele therapie werkte niet voor mij — één keer per maand praten was niet genoeg om een leven te veranderen. Het miste de actie, de fysieke component, de echte drive.
            </motion.p>
            <motion.p variants={slideUp} style={{ fontSize: '1.2rem', lineHeight: 1.6, fontWeight: 400, marginBottom: '2.5rem' }}>
              Daarom ben ik V4U gestart. V for Unity. Een beweging. We pakken niet alleen je mindset aan, we bouwen aan je lichaam, je voeding, je slaap en je focus. Elke week. Consistent. Betaalbaar. Geen elitaire bullshit, gewoon hard werken aan jezelf.
            </motion.p>
            <motion.div variants={slideUp}>
              <div style={{ fontFamily: '"Public Sans", sans-serif', fontWeight: 800, fontSize: '1.5rem', color: colors.blue }}>— OPRICHTER, V4U</div>
            </motion.div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ order: 1, backgroundColor: colors.black, padding: '3rem', position: 'relative' }}>
             <div style={{ position: 'absolute', top: '-1rem', left: '-1rem', right: '1rem', bottom: '1rem', border: `4px solid \${colors.blue}`, zIndex: 0 }} />
             <div style={{ position: 'relative', zIndex: 1 }}>
               <div style={{ fontFamily: '"Anton", sans-serif', fontSize: '10rem', color: colors.blue, lineHeight: 0.5, marginBottom: '2rem' }}>"</div>
               <p style={{ fontFamily: '"Public Sans", sans-serif', fontSize: '2rem', fontWeight: 800, color: colors.white, lineHeight: 1.2, textTransform: 'uppercase' }}>
                 "DE KLASSIEKE AANPAK IS GEBROKEN. WIJ BOUWEN IETS WAT WEL WERKT."
               </p>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Method */}
      <section style={{ backgroundColor: colors.black, color: colors.white, padding: '10rem 5%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ marginBottom: '6rem' }}>
            <h2 style={{ fontFamily: '"Anton", sans-serif', fontSize: 'clamp(4rem, 8vw, 8rem)', lineHeight: 0.9, textTransform: 'uppercase', color: colors.white }}>
              DE <span style={{ color: colors.lime }}>METHODE</span>
            </h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2px', backgroundColor: colors.white }}>
            {[
              { num: "01", title: "MINDSET", icon: <Activity size={32} />, desc: "Doorbreek patronen. Bouw mentale weerbaarheid die tegen een stootje kan." },
              { num: "02", title: "LICHAAM", icon: <Heart size={32} />, desc: "Trainen is niet optioneel. We bouwen een fysiek fundament voor je leven." },
              { num: "03", title: "VOEDING", icon: <Battery size={32} />, desc: "Brandstof voor momentum. Geen diëten, maar een duurzame levensstijl." },
              { num: "04", title: "RUST", icon: <Shield size={32} />, desc: "Slaap en longevity. Herstel net zo hard als dat je werkt." }
            ].map((block, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ backgroundColor: colors.black, padding: '3rem 2rem', border: `1px solid \${colors.white}`, borderOpacity: 0.2 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4rem' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3rem', fontWeight: 800, color: colors.blue, lineHeight: 1 }}>{block.num}</div>
                  <div style={{ color: colors.lime }}>{block.icon}</div>
                </div>
                <h3 style={{ fontFamily: '"Anton", sans-serif', fontSize: '2.5rem', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.02em' }}>{block.title}</h3>
                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#A0A0A0' }}>{block.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: colors.blue, color: colors.white, padding: '12rem 5%', textAlign: 'center', borderTop: `4px solid \${colors.black}` }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ maxWidth: '800px', margin: '0 auto' }}>
          <motion.div variants={slideUp} style={{ width: '80px', height: '16px', backgroundColor: colors.lime, transform: 'rotate(-12deg)', margin: '0 auto 3rem' }} />
          <motion.h2 variants={slideUp} style={{ fontFamily: '"Anton", sans-serif', fontSize: 'clamp(4rem, 8vw, 7rem)', lineHeight: 0.9, textTransform: 'uppercase', marginBottom: '2rem' }}>
            JOUW NIEUWE STANDAARD BEGINT HIER.
          </motion.h2>
          <motion.p variants={slideUp} style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '4rem' }}>
            Geen excuses meer. Doe mee met de beweging.
          </motion.p>
          <motion.div variants={slideUp}>
            <button className="v4u-btn-dark" style={{ backgroundColor: colors.black, color: colors.lime, border: 'none', padding: '1.5rem 3rem', fontFamily: '"Public Sans", sans-serif', fontWeight: 800, textTransform: 'uppercase', fontSize: '1.4rem', letterSpacing: '0.05em', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '1rem' }}>
              START JOUW TRAJECT <ChevronRight size={28} strokeWidth={4} />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: colors.black, color: colors.white, padding: '4rem 5%', borderTop: `1px solid \${colors.white}` }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem', '@media (min-width: 768px)': { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' } }}>
          <div style={{ fontFamily: '"Anton", sans-serif', fontSize: '3rem', color: colors.white, lineHeight: 1 }}>
            V4U
          </div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: '#888', display: 'flex', gap: '2rem' }}>
            <span>© {new Date().getFullYear()} V FOR UNITY</span>
            <a href="https://vforunity.be" target="_blank" rel="noreferrer" style={{ color: colors.lime, textDecoration: 'none' }}>vforunity.be</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
