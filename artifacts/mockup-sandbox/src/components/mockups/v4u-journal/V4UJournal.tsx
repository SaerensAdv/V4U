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

      {/* V · 4 · UNITY — ESSAY */}
      <section style={{ padding: '12vh 4%' }}>
        <div style={{ maxWidth: '780px', margin: '0 auto' }}>
          <div style={{ fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.7rem', marginBottom: '2rem', color: colors.navy }}>
            INTERMEZZO · V · 4 · UNITY
          </div>
          <div style={{ fontSize: '1.1rem', lineHeight: 1.8, textAlign: 'justify', hyphens: 'auto', color: colors.charcoal }}>
            <p>
              <span style={{ float: 'left', fontFamily: '"Crimson Pro", serif', fontSize: '4.5rem', lineHeight: 0.8, paddingTop: '0.2rem', paddingRight: '0.5rem', color: colors.navy }}>D</span>
              rie tekens, één gedachte. De <em>V</em> staat voor verweven, victory en veritas — de waarheid waarmee elke verandering begint. De <em>4</em> is het fundament: stabiliteit, structuur, discipline, aarding. En <em>Unity</em> is de overtuiging dat we elkaar nodig hebben om die waarheid en dat fundament vol te houden — een eendracht tegen inflatie van zowel prijs als levenskwaliteit.
            </p>
          </div>
        </div>
      </section>

      {/* SHOP — DE COLLECTIE / 03 */}
      <section style={{ padding: '15vh 4%', position: 'relative' }}>
        <div style={{ position: 'absolute', left: '2rem', top: '15vh', fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.65rem', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
          03 / DE COLLECTIE
        </div>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'flex-end', marginBottom: '5rem' }}>
            <h2 style={{ fontFamily: '"Crimson Pro", serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, lineHeight: 1.05, color: colors.navy, flex: '1 1 400px', margin: 0 }}>
              De Collectie
            </h2>
            <p style={{ flex: '1 1 320px', fontStyle: 'italic', fontFamily: '"Lora", serif', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '420px' }}>
              Een groeiende selectie op <span style={{ color: colors.navy }}>univibes.nl</span> — gecureerd rond mentale rust, fysieke kracht, en de kleine rituelen die een dag dragen.
            </p>
          </div>

          <div style={{ borderTop: `1px solid ${colors.charcoal}30` }}>
            {[
              { cat: "Gezondheid", title: "Dagelijkse essentialia", desc: "Rituelen voor immuniteit, herstel en focus — niets overbodig." },
              { cat: "Supplementen", title: "Voor het lichaam dat denkt", desc: "Eenvoudige formules; magnesium, omega, adaptogenen." },
              { cat: "Voeding", title: "Sport & dieet", desc: "Eerlijke proteïnes, wholefoods en bewust uitgekozen snacks." },
              { cat: "Wellness", title: "Lichaamsverzorging", desc: "Body care zonder de marketing — voor huid, geest en avondrust." },
              { cat: "Programma's", title: "Coaching-trajecten", desc: "Begeleide reeksen voor wie verder wil gaan dan losse sessies." },
              { cat: "Voedingsadvies", title: "Plannen op maat", desc: "Persoonlijk afgestemd, in samenwerking met onze experten." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
                style={{ display: 'grid', gridTemplateColumns: '120px 1fr auto', gap: '2rem', alignItems: 'baseline', padding: '2rem 0', borderBottom: `1px solid ${colors.charcoal}30` }}
              >
                <div style={{ fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.18em', fontSize: '0.65rem', color: colors.navy }}>
                  {item.cat}
                </div>
                <div>
                  <h3 style={{ fontFamily: '"Crimson Pro", serif', fontSize: '1.7rem', fontWeight: 400, color: colors.navy, margin: '0 0 0.4rem 0' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontFamily: '"Lora", serif', fontStyle: 'italic', fontSize: '0.95rem', lineHeight: 1.6, opacity: 0.85, margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
                <div style={{ fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.65rem' }}>
                  No. {String(i + 1).padStart(2, '0')}
                </div>
              </motion.div>
            ))}
          </div>

          <div style={{ marginTop: '4rem', textAlign: 'center' }}>
            <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem', fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.25em', fontSize: '0.75rem', color: colors.navy, textDecoration: 'none', borderBottom: `1px solid ${colors.navy}` }}>
              Ontdek de shop op univibes.nl <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* CASHBACK — UNITY · GELOOFSARTIKEL 04 */}
      <section style={{ backgroundColor: colors.bone, padding: '15vh 4%', position: 'relative', borderTop: `1px solid ${colors.charcoal}20`, borderBottom: `1px solid ${colors.charcoal}20` }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.75rem', marginBottom: '4rem', borderBottom: `1px solid ${colors.charcoal}40`, paddingBottom: '1rem' }}>
            04 / UNITY · GELOOFSARTIKEL
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', marginBottom: '6rem' }}>
            <h2 style={{ flex: '1 1 380px', fontFamily: '"Crimson Pro", serif', fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)', fontWeight: 300, lineHeight: 1.1, color: colors.navy, margin: 0 }}>
              Eendracht <em style={{ color: colors.blush }}>tegen</em> inflatie.
            </h2>
            <p style={{ flex: '1 1 380px', fontFamily: '"Lora", serif', fontSize: '1.05rem', lineHeight: 1.8, fontStyle: 'italic', maxWidth: '480px' }}>
              Wat je in jezelf investeert, geeft iets terug. Het Unity Cashback systeem zet elke aankoop op univibes.nl om in punten — verzilverbaar als korting, of uitbetaalbaar als cashback.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '4rem 3rem' }}>
            {[
              { num: "I", title: "Koop", desc: "Bestel producten of programma's via univibes.nl. Elk artikel telt mee." },
              { num: "II", title: "Spaar", desc: "Punten worden automatisch toegekend, in verhouding tot je aankoopbedrag." },
              { num: "III", title: "Verzilver", desc: "Gebruik ze als korting bij een volgende aankoop, of laat ze uitbetalen." },
            ].map((step, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: '1.5rem', alignItems: 'baseline' }}>
                <div style={{ fontFamily: '"Crimson Pro", serif', fontSize: '5rem', lineHeight: 0.85, fontWeight: 300, color: colors.blush }}>
                  {step.num}
                </div>
                <div>
                  <h3 style={{ fontFamily: '"Crimson Pro", serif', fontSize: '1.6rem', fontWeight: 400, color: colors.navy, margin: '0 0 0.6rem 0' }}>
                    {step.title}
                  </h3>
                  <p style={{ fontFamily: '"Lora", serif', fontSize: '1rem', lineHeight: 1.7, textAlign: 'justify', hyphens: 'auto', margin: 0 }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NETWERK — HET WEEFSEL / 05 */}
      <section style={{ backgroundColor: colors.navy, color: colors.bone, padding: '15vh 4%', position: 'relative' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.75rem', marginBottom: '4rem', borderBottom: `1px solid ${colors.bone}40`, paddingBottom: '1rem' }}>
            05 / HET WEEFSEL
          </div>

          <div style={{ maxWidth: '780px', marginBottom: '6rem' }}>
            <h2 style={{ fontFamily: '"Crimson Pro", serif', fontSize: 'clamp(2.6rem, 5vw, 4rem)', fontWeight: 300, lineHeight: 1.05, margin: 0 }}>
              Eén beweging,<br/><em style={{ color: colors.blush }}>geweven</em> uit drie draden.
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem 3rem' }}>
            {[
              { num: "A", title: "Partners", desc: "Winkels, webshops, voedingsconsulenten, yoga-studio's, sportcentra en ondernemers worden V4U-partner en bereiken dezelfde community.", cta: "Word partner" },
              { num: "B", title: "Consulenten", desc: "Zelfstandige coaches en specialisten kunnen onder de V4U-vlag werken — eigen praktijk, gedeeld weefsel.", cta: "Word consulent" },
              { num: "C", title: "Affiliate", desc: "Leden brengen leden aan en delen mee in de groei. De cirkel die zichzelf voedt zonder dat het transactie wordt.", cta: "Word ambassador" },
            ].map((col, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <div style={{ fontFamily: '"Crimson Pro", serif', fontSize: '2.2rem', fontStyle: 'italic', color: colors.blush, marginBottom: '0.8rem' }}>
                  {col.num}.
                </div>
                <h3 style={{ fontFamily: '"Crimson Pro", serif', fontSize: '1.8rem', fontWeight: 400, marginBottom: '1.2rem' }}>
                  {col.title}
                </h3>
                <p style={{ fontFamily: '"Lora", serif', fontSize: '1rem', lineHeight: 1.75, opacity: 0.85, textAlign: 'justify', hyphens: 'auto' }}>
                  <span style={{ float: 'left', fontFamily: '"Crimson Pro", serif', fontSize: '3rem', lineHeight: 0.8, paddingTop: '0.15rem', paddingRight: '0.4rem', color: colors.blush }}>
                    {col.desc.charAt(0)}
                  </span>
                  {col.desc.slice(1)}
                </p>
                <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', marginTop: '1.5rem', fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.7rem', color: colors.blush, textDecoration: 'none', borderBottom: `1px solid ${colors.blush}80`, paddingBottom: '0.3rem' }}>
                  {col.cta} <ArrowRight size={12} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS — AGENDA / 06 */}
      <section style={{ padding: '15vh 4%', position: 'relative' }}>
        <div style={{ position: 'absolute', left: '2rem', top: '15vh', fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.65rem', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
          06 / AGENDA
        </div>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'flex-end', marginBottom: '4rem' }}>
            <h2 style={{ flex: '1 1 380px', fontFamily: '"Crimson Pro", serif', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, lineHeight: 1.05, color: colors.navy, margin: 0 }}>
              Agenda
            </h2>
            <p style={{ flex: '1 1 320px', fontStyle: 'italic', fontFamily: '"Lora", serif', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '420px' }}>
              Seminars, retreats en bijeenkomsten — opgevoed door onze eigen catering.
            </p>
          </div>

          <div style={{ borderTop: `1px solid ${colors.charcoal}40` }}>
            {[
              { date: "12.06.26", title: "Stilte-retreat", place: "Antwerpen", type: "Retreat · 2 dagen" },
              { date: "04.07.26", title: "Voeding & focus", place: "Gent", type: "Seminar · 1 avond" },
              { date: "21.09.26", title: "Body & breath workshop", place: "Brussel", type: "Workshop · halve dag" },
              { date: "16.11.26", title: "Community-bijeenkomst", place: "Mechelen", type: "Open avond" },
            ].map((ev, i) => (
              <motion.div
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
                style={{ display: 'grid', gridTemplateColumns: '140px 1fr 200px auto', gap: '2rem', alignItems: 'baseline', padding: '1.8rem 0', borderBottom: `1px solid ${colors.charcoal}40` }}
              >
                <div style={{ fontFamily: '"Karla", sans-serif', fontSize: '0.9rem', letterSpacing: '0.1em', color: colors.navy }}>
                  {ev.date}
                </div>
                <div style={{ fontFamily: '"Crimson Pro", serif', fontSize: '1.5rem', fontWeight: 400, color: colors.navy }}>
                  {ev.title}
                </div>
                <div style={{ fontFamily: '"Lora", serif', fontStyle: 'italic', fontSize: '1rem', opacity: 0.85 }}>
                  {ev.place}
                </div>
                <div style={{ fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.18em', fontSize: '0.65rem', opacity: 0.7 }}>
                  {ev.type}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ marginTop: '4rem', maxWidth: '700px' }}>
            <p style={{ fontFamily: '"Lora", serif', fontStyle: 'italic', fontSize: '1.05rem', lineHeight: 1.8, textAlign: 'justify', hyphens: 'auto', color: colors.charcoal }}>
              Elk evenement wordt gedragen door onze eigen catering — KBO-geregistreerd, ook beschikbaar voor feesten en traiteurwerk. Eerlijke gerechten, met dezelfde aandacht waarmee we onze trajecten samenstellen.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ROADMAP — DE REIS / 07 */}
      <section style={{ backgroundColor: colors.bone, padding: '15vh 4%', position: 'relative', borderTop: `1px solid ${colors.charcoal}20` }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.75rem', marginBottom: '4rem', borderBottom: `1px solid ${colors.charcoal}40`, paddingBottom: '1rem' }}>
            07 / DE REIS
          </div>

          <div style={{ marginBottom: '6rem', maxWidth: '720px' }}>
            <h2 style={{ fontFamily: '"Crimson Pro", serif', fontSize: 'clamp(2.6rem, 5vw, 4rem)', fontWeight: 300, lineHeight: 1.05, color: colors.navy, margin: 0 }}>
              Een platform <em style={{ color: colors.blush }}>in</em> beweging.
            </h2>
            <p style={{ fontFamily: '"Lora", serif', fontStyle: 'italic', fontSize: '1.05rem', lineHeight: 1.7, marginTop: '1.5rem' }}>
              We bouwen niet alles tegelijk. Elke fase verdiept de vorige.
            </p>
          </div>

          <div style={{ position: 'relative', paddingLeft: '3rem' }}>
            <div style={{ position: 'absolute', left: '0.7rem', top: '0.5rem', bottom: '0.5rem', width: '1px', backgroundColor: `${colors.navy}60` }} />
            {[
              { num: "I", date: "Nu live", title: "Lifestyle Coaching", desc: "Mentaal, fysiek, voeding, sport en longevity — de kern waar alles uit groeit." },
              { num: "II", date: "Q3 2026", title: "Webshop & Unity Cashback", desc: "De collectie opent, en het puntensysteem begint te draaien." },
              { num: "III", date: "Q4 2026", title: "Partner- & consulentennetwerk", desc: "Het weefsel breidt uit; partners, consulenten en affiliate komen samen." },
              { num: "IV", date: "2027", title: "Events, seminars & catering", desc: "Bijeenkomsten in het echt — gedragen door onze eigen tafel." },
              { num: "V", date: "Later", title: "Tools, app, podcast & community", desc: "Een eigen ruimte waar het verhaal en de praktijk doorgaan." },
            ].map((phase, i) => (
              <motion.div
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
                style={{ position: 'relative', marginBottom: '3.5rem' }}
              >
                <div style={{ position: 'absolute', left: '-3rem', top: '0.6rem', width: '14px', height: '14px', borderRadius: '50%', backgroundColor: colors.bone, border: `1px solid ${colors.navy}` }} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 2rem', alignItems: 'baseline', marginBottom: '0.6rem' }}>
                  <div style={{ fontFamily: '"Crimson Pro", serif', fontSize: '2rem', fontStyle: 'italic', color: colors.blush, lineHeight: 1 }}>
                    {phase.num}.
                  </div>
                  <h3 style={{ fontFamily: '"Crimson Pro", serif', fontSize: '1.7rem', fontWeight: 400, color: colors.navy, margin: 0 }}>
                    {phase.title}
                  </h3>
                  <span style={{ fontFamily: '"Karla", sans-serif', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.65rem', color: colors.navy, opacity: 0.8 }}>
                    {phase.date}
                  </span>
                </div>
                <p style={{ fontFamily: '"Lora", serif', fontStyle: 'italic', fontSize: '1rem', lineHeight: 1.7, opacity: 0.85, margin: 0, maxWidth: '620px' }}>
                  {phase.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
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
          <a href="#" style={{ color: colors.charcoal, textDecoration: 'none' }}>univibes.nl</a>
          <a href="#" style={{ color: colors.charcoal, textDecoration: 'none' }}>Instagram</a>
          <a href="#" style={{ color: colors.charcoal, textDecoration: 'none' }}>Contact</a>
        </div>
      </footer>

    </div>
  );
}
