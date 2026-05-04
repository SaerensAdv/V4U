import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Circle, Activity, Brain, Apple, Leaf, FlaskConical, Wheat, Sparkles, BookOpen, ShoppingBag } from 'lucide-react';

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

      {/* V · 4 · Unity Intro */}
      <section style={{ padding: '6rem 5%', borderTop: `1px solid ${colors.divider}`, textAlign: 'center' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ maxWidth: '720px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', alignItems: 'center', marginBottom: '2rem', color: colors.accent, fontFamily: '"Fraunces", serif', fontSize: '1.4rem', letterSpacing: '0.2em' }}>
            <span>V</span>
            <span style={{ width: '24px', height: '1px', backgroundColor: colors.accent, opacity: 0.6 }} />
            <span>4</span>
            <span style={{ width: '24px', height: '1px', backgroundColor: colors.accent, opacity: 0.6 }} />
            <span>UNITY</span>
          </div>
          <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '1.3rem', lineHeight: 1.6, opacity: 0.85 }}>
            Verweven met waarheid, geworteld in stabiliteit, gedragen door eendracht — een platform dat zachter staat dan een merk en dieper dan een dienst.
          </p>
        </motion.div>
      </section>

      {/* Sectie A — De Webshop */}
      <section style={{ backgroundColor: colors.bgLight, color: colors.textLight, padding: '10rem 5%', borderTop: `1px solid ${colors.divider}` }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <div style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: colors.accent, fontSize: '1.2rem', marginBottom: '1rem' }}>
              De Webshop
            </div>
            <h2 style={{ fontFamily: '"Fraunces", serif', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 300, marginBottom: '1.5rem' }}>
              Een <span style={{ fontStyle: 'italic', color: colors.accent }}>zorgvuldig samengestelde</span> collectie
            </h2>
            <div style={{ width: '60px', height: '1px', backgroundColor: colors.accent, margin: '0 auto' }} />
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1px', backgroundColor: colors.divider, border: `1px solid ${colors.divider}` }}>
            {[
              { icon: <Leaf size={22} strokeWidth={1} />, title: "Gezondheid", desc: "Producten die de basis van welzijn ondersteunen, dagelijks en zonder ruis." },
              { icon: <FlaskConical size={22} strokeWidth={1} />, title: "Supplementen", desc: "Doelgericht aangevuld waar voeding alleen niet meer toereikend is." },
              { icon: <Wheat size={22} strokeWidth={1} />, title: "Voeding", desc: "Sport, dieet en herstel — brandstof afgestemd op je tempo." },
              { icon: <Sparkles size={22} strokeWidth={1} />, title: "Wellness", desc: "Lichaamsverzorging die rituelen vormt rondom rust en aandacht." },
              { icon: <BookOpen size={22} strokeWidth={1} />, title: "Programma's", desc: "Coaching-trajecten en voedingsadvies in helder gedoseerde modules." },
              { icon: <ShoppingBag size={22} strokeWidth={1} />, title: "Selecties", desc: "Gecureerde bundels rond een thema — slaap, focus, herstel." }
            ].map((cat, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ backgroundColor: i % 2 === 0 ? colors.bgLight : '#EDE6D8', padding: '3rem 2.5rem' }}>
                <div style={{ color: colors.accent, marginBottom: '1.5rem' }}>{cat.icon}</div>
                <h3 style={{ fontFamily: '"Fraunces", serif', fontSize: '1.4rem', fontWeight: 400, marginBottom: '0.75rem' }}>{cat.title}</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.75 }}>{cat.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginTop: '4rem' }}>
            <button style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', backgroundColor: 'transparent', border: `1px solid ${colors.accent}`, color: colors.textLight, padding: '1rem 2.5rem', fontSize: '0.9rem', letterSpacing: '0.05em', cursor: 'pointer', borderRadius: '2px' }}>
              <span>Ontdek de shop</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Sectie B — Unity Cashback */}
      <section style={{ backgroundColor: colors.bgLight, color: colors.textLight, padding: '10rem 5%', borderTop: `1px solid ${colors.divider}` }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <div style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: colors.accent, fontSize: '1.2rem', marginBottom: '1rem' }}>
              Unity Cashback
            </div>
            <h2 style={{ fontFamily: '"Fraunces", serif', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 300, marginBottom: '1.5rem' }}>
              Eendracht <span style={{ fontStyle: 'italic', color: colors.accent }}>tegen inflatie</span>
            </h2>
            <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '1.15rem', opacity: 0.8, maxWidth: '560px', margin: '0 auto' }}>
              Wat je in jezelf investeert, draagt iets terug. Een puntensysteem dat je trouw beloont, stil maar consistent.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '4rem' }}>
            {[
              { num: 'I', title: 'Koop', desc: 'Producten of programma\u2019s via univibes.nl, met dezelfde aandacht als ons coaching-werk.' },
              { num: 'II', title: 'Spaar', desc: 'Punten worden toegekend op basis van het aankoopbedrag — automatisch, zonder kleine letters.' },
              { num: 'III', title: 'Verzilver', desc: 'Gebruik je punten als korting op een volgende aankoop, of laat ze cashback worden.' }
            ].map((step, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ borderTop: `1px solid ${colors.accent}`, paddingTop: '2rem' }}>
                <div style={{ fontFamily: '"Fraunces", serif', fontSize: '2.5rem', color: colors.accent, fontWeight: 300, marginBottom: '1.5rem', letterSpacing: '0.05em' }}>{step.num}</div>
                <h3 style={{ fontFamily: '"Fraunces", serif', fontSize: '1.4rem', fontWeight: 400, marginBottom: '1rem' }}>{step.title}</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.75 }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectie C — Het Netwerk */}
      <section style={{ padding: '10rem 5%', borderTop: `1px solid ${colors.divider}` }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <div style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: colors.accent, fontSize: '1.2rem', marginBottom: '1rem' }}>
              Het Netwerk
            </div>
            <h2 style={{ fontFamily: '"Fraunces", serif', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 300 }}>
              Eén weefsel, <span style={{ fontStyle: 'italic', color: colors.accent }}>drie rollen</span>
            </h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem' }}>
            {[
              { label: 'Partner', desc: '"Winkels, webshops, voedingsconsulenten, yoga-studio\u2019s, sportcentra — ondernemers die hun vak delen met onze gemeenschap."' },
              { label: 'Consulent', desc: '"Coaches en specialisten die zelfstandig werken, maar onder de V4U-vlag dezelfde toon en zorg dragen."' },
              { label: 'Ambassador', desc: '"Leden die leden aanbrengen, en samen meedelen in de groei. Het netwerk dat zichzelf draagt."' }
            ].map((role, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ borderLeft: `1px solid ${colors.accent}`, paddingLeft: '2rem' }}>
                <div style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: colors.accent, fontSize: '1.3rem', marginBottom: '1.5rem', letterSpacing: '0.05em' }}>{role.label}</div>
                <p style={{ fontFamily: '"Fraunces", serif', fontStyle: 'italic', fontSize: '1.15rem', lineHeight: 1.6, fontWeight: 300, opacity: 0.85 }}>{role.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginTop: '5rem' }}>
            <button style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', background: 'none', border: 'none', color: colors.accent, fontSize: '1rem', cursor: 'pointer', padding: 0 }}>
              <span>Word partner, consulent of ambassador</span>
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Sectie D — Events & Catering */}
      <section style={{ backgroundColor: colors.bgLight, color: colors.textLight, padding: '10rem 5%', borderTop: `1px solid ${colors.divider}` }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <div style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: colors.accent, fontSize: '1.2rem', marginBottom: '1rem' }}>
              Events & Catering
            </div>
            <h2 style={{ fontFamily: '"Fraunces", serif', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 300 }}>
              Momenten van <span style={{ fontStyle: 'italic', color: colors.accent }}>samenkomst</span>
            </h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
            {[
              { date: '12.06', place: 'Antwerpen', type: 'Stilte-retreat', sub: 'Een weekend zonder schermen, met aandacht voor adem en voeding.' },
              { date: '04.10', place: 'Gent', type: 'Seminar — Longevity', sub: 'Over duurzame energie, herstel en het lange spel met je lichaam.' },
              { date: '22.11', place: 'Brugge', type: 'Community-avond', sub: 'Een open tafel voor leden, partners en wie ons werk wil leren kennen.' }
            ].map((ev, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ border: `1px solid ${colors.divider}`, padding: '2.5rem 2rem', borderRadius: '2px' }}>
                <div style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: colors.accent, fontSize: '1rem', marginBottom: '1rem', letterSpacing: '0.1em' }}>
                  {ev.date} · {ev.place}
                </div>
                <h3 style={{ fontFamily: '"Fraunces", serif', fontSize: '1.4rem', fontWeight: 400, marginBottom: '1rem' }}>{ev.type}</h3>
                <p style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '1rem', lineHeight: 1.6, opacity: 0.75 }}>{ev.sub}</p>
              </motion.div>
            ))}
          </div>

          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '1.1rem', opacity: 0.75, maxWidth: '640px', margin: '0 auto' }}>
            Onze eigen catering — KBO-geregistreerd — verzorgt de tafel. Voor onze evenementen, en op aanvraag voor feesten en traiteur.
          </motion.p>
        </div>
      </section>

      {/* Sectie E — De Reis Vooruit */}
      <section style={{ padding: '10rem 5%', borderTop: `1px solid ${colors.divider}` }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '6rem' }}>
            <div style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: colors.accent, fontSize: '1.2rem', marginBottom: '1rem' }}>
              De Reis Vooruit
            </div>
            <h2 style={{ fontFamily: '"Fraunces", serif', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 300 }}>
              Een platform dat <span style={{ fontStyle: 'italic', color: colors.accent }}>geduldig groeit</span>
            </h2>
          </motion.div>

          <div style={{ position: 'relative', paddingLeft: '3rem' }}>
            <div style={{ position: 'absolute', left: '0.5rem', top: '0.5rem', bottom: '0.5rem', width: '1px', backgroundColor: colors.accent, opacity: 0.4 }} />
            {[
              { phase: 'Fase 1', label: 'Nu live', title: 'Lifestyle Coaching', desc: 'Mentaal, fysiek, voeding, sport en longevity — de kern, aanwezig en consistent.' },
              { phase: 'Fase 2', label: 'Q3 2026', title: 'Webshop & Unity Cashback', desc: 'De gecureerde collectie en het puntensysteem komen samen in één plek.' },
              { phase: 'Fase 3', label: 'Q4 2026', title: 'Partner-, Consulenten- & Affiliate-netwerk', desc: 'Het weefsel breidt uit — onder één vlag, met meerdere stemmen.' },
              { phase: 'Fase 4', label: '2027', title: 'Events, seminars & catering', desc: 'Fysieke samenkomsten, retraites en de eigen catering-tak.' },
              { phase: 'Fase 5', label: 'Later', title: 'Tools, app, podcast & community', desc: 'Een digitaal platform dat het ritueel verlengt tussen sessies door.' }
            ].map((p, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ position: 'relative', paddingBottom: '3.5rem' }}>
                <div style={{ position: 'absolute', left: '-2.55rem', top: '0.6rem', width: '10px', height: '10px', borderRadius: '50%', border: `1px solid ${colors.accent}`, backgroundColor: colors.bgDark }} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'baseline', marginBottom: '0.75rem' }}>
                  <span style={{ fontFamily: '"Fraunces", serif', fontSize: '1.4rem', fontWeight: 400 }}>{p.phase}</span>
                  <span style={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: colors.accent, fontSize: '1rem' }}>· {p.label}</span>
                </div>
                <h3 style={{ fontFamily: '"Fraunces", serif', fontSize: '1.2rem', fontWeight: 300, fontStyle: 'italic', marginBottom: '0.75rem', opacity: 0.95 }}>{p.title}</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.7, fontWeight: 300, opacity: 0.7 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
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
        <div>univibes.nl</div>
        <div>© {new Date().getFullYear()} V4U</div>
      </footer>
      
    </div>
  );
}
