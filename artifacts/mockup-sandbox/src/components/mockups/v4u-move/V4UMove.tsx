import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MoveRight, ChevronRight, Activity, Heart, Shield, Battery, ShoppingBag, Pill, Apple, Sparkles, Dumbbell, BookOpen, Coins, Users, Store, Megaphone, CalendarDays, MapPin, Utensils } from 'lucide-react';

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
      .v4u-btn-lime {
        box-shadow: 4px 4px 0px ${colors.lime};
        transition: transform 0.2s, box-shadow 0.2s;
      }
      .v4u-btn-lime:hover {
        transform: translate(2px, 2px);
        box-shadow: 2px 2px 0px ${colors.lime};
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
        <div style={{ display: 'flex', gap: '1.75rem', alignItems: 'center' }}>
          {['DE METHODE', 'SHOP', 'NETWERK', 'EVENTS', 'FAQ'].map(linkLabel => (
            <a key={linkLabel} href="#" style={{ color: colors.white, textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.05em' }}>
              {linkLabel}
            </a>
          ))}
        </div>
        <button className="v4u-btn" style={{ backgroundColor: colors.lime, color: colors.black, border: `2px solid ${colors.black}`, padding: '0.75rem 1.5rem', fontFamily: '"Public Sans", sans-serif', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '0.05em', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          BEGIN NU <MoveRight size={18} strokeWidth={3} />
        </button>
      </nav>

      {/* Hero */}
      <section style={{ backgroundColor: colors.blue, color: colors.white, position: 'relative', overflow: 'hidden', padding: '12rem 5% 6rem' }}>
        <div style={{ position: 'absolute', right: 0, bottom: 0, width: '50%', height: '100%', zIndex: 0, opacity: 0.8, mixBlendMode: 'luminosity' }}>
          <img src={`${import.meta.env.BASE_URL}/v4u-hero.png`} alt="Momentum" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left center' }} />
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to right, ${colors.blue} 0%, transparent 100%)` }} />
        </div>

        <motion.div initial="hidden" animate="visible" variants={staggerContainer} style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
          <motion.h1 variants={slideUp} style={{ fontFamily: '"Anton", sans-serif', fontSize: 'clamp(80px, 12vw, 220px)', lineHeight: 0.85, textTransform: 'uppercase', margin: '0 0 2rem -0.05em', letterSpacing: '0.01em', wordBreak: 'break-word' }}>
            STOP<br />WACHTEN.<br />BEGIN<br />VANDAAG.
          </motion.h1>
          <motion.p variants={slideUp} style={{ fontSize: 'clamp(1.2rem, 2vw, 1.8rem)', fontWeight: 600, maxWidth: '600px', marginBottom: '3rem', lineHeight: 1.4 }}>
            Geen 1-uur sessies per maand. Een volledige lifestyle transformatie: Mentaal, fysiek, voeding en focus. Consistent, toegankelijk, rauw.
          </motion.p>
          <motion.div variants={slideUp}>
            <button className="v4u-btn" style={{ backgroundColor: colors.lime, color: colors.black, border: `3px solid ${colors.black}`, padding: '1.25rem 2.5rem', fontFamily: '"Public Sans", sans-serif', fontWeight: 800, textTransform: 'uppercase', fontSize: '1.2rem', letterSpacing: '0.05em', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
              PLAN JE INTAKE <ArrowRight strokeWidth={3} />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Marquee */}
      <div style={{ backgroundColor: colors.black, color: colors.white, padding: '1.5rem 0', overflow: 'hidden', display: 'flex', borderTop: `4px solid ${colors.lime}`, borderBottom: `4px solid ${colors.lime}` }}>
        <div className="v4u-marquee" style={{ fontFamily: '"Anton", sans-serif', fontSize: '3rem', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
          <div className="v4u-marquee-content">
            {Array(4).fill("MENTAAL · LICHAAM · VOEDING · LONGEVITY · SLAAP · FOCUS · ENERGIE · ").map((text, i) => (
              <span key={i} style={{ paddingRight: '1rem' }}>{text}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <section style={{ backgroundColor: colors.lime, color: colors.black, padding: '4rem 5%', borderBottom: `8px solid ${colors.black}` }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
          {[
            { stat: "1 OP 1", label: "PERSOONLIJKE COACHING" },
            { stat: "24/7", label: "TOEGANG TOT COMMUNITY" },
            { stat: "0", label: "WACHTLIJST" },
            { stat: "7", label: "DAGEN TOT START" }
          ].map((item, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ borderLeft: `4px solid ${colors.black}`, paddingLeft: '1.5rem' }}>
              <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '3.5rem', fontWeight: 800, lineHeight: 1, marginBottom: '0.5rem', letterSpacing: '-0.05em' }}>{item.stat}</div>
              <div style={{ fontFamily: '"Public Sans", sans-serif', fontWeight: 800, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{item.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: '8rem 5%', backgroundColor: colors.white }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6rem', alignItems: 'center' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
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
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ backgroundColor: colors.black, padding: '3rem', position: 'relative' }}>
             <div style={{ position: 'absolute', top: '-1rem', left: '-1rem', right: '1rem', bottom: '1rem', border: `4px solid ${colors.blue}`, zIndex: 0 }} />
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
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ backgroundColor: colors.black, padding: '3rem 2rem', border: `1px solid rgba(250, 250, 247, 0.2)` }}>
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

      {/* V · 4 · UNITY stripe */}
      <div style={{ backgroundColor: colors.lime, color: colors.black, padding: '1.25rem 0', overflow: 'hidden', display: 'flex', borderTop: `4px solid ${colors.black}`, borderBottom: `4px solid ${colors.black}`, justifyContent: 'center' }}>
        <div style={{ fontFamily: '"Anton", sans-serif', fontSize: 'clamp(2rem, 4vw, 3rem)', textTransform: 'uppercase', letterSpacing: '0.15em', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <span>V</span>
          <span style={{ color: colors.blue }}>·</span>
          <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>4</span>
          <span style={{ color: colors.blue }}>·</span>
          <span>UNITY</span>
          <span style={{ color: colors.blue }}>·</span>
          <span>VERWEVEN</span>
          <span style={{ color: colors.blue }}>·</span>
          <span>STABIEL</span>
          <span style={{ color: colors.blue }}>·</span>
          <span>SAMEN</span>
        </div>
      </div>

      {/* Section A — Webshop */}
      <section style={{ backgroundColor: colors.white, color: colors.black, padding: '10rem 5%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ marginBottom: '5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem' }}>
            <div>
              <motion.div variants={slideUp} style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', fontWeight: 800, color: colors.blue, marginBottom: '1rem', letterSpacing: '0.1em' }}>
                05 / DE WEBSHOP
              </motion.div>
              <motion.h2 variants={slideUp} style={{ fontFamily: '"Anton", sans-serif', fontSize: 'clamp(3.5rem, 7vw, 6.5rem)', lineHeight: 0.9, textTransform: 'uppercase', margin: 0 }}>
                SHOP <span style={{ color: colors.blue }}>UNIVIBES</span>.
              </motion.h2>
            </div>
            <motion.p variants={slideUp} style={{ fontSize: '1.1rem', fontWeight: 600, maxWidth: '380px', lineHeight: 1.5, margin: 0 }}>
              Alles wat je nodig hebt om je traject te voeden. Geen marketing-rommel. Eerlijke producten, scherpe prijzen.
            </motion.p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            {[
              { icon: <Heart size={32} strokeWidth={2.5} />, title: "GEZONDHEID", desc: "Producten die je lijf écht ondersteunt." },
              { icon: <Pill size={32} strokeWidth={2.5} />, title: "SUPPLEMENTEN", desc: "Pure stacks. Geen gimmicks." },
              { icon: <Apple size={32} strokeWidth={2.5} />, title: "VOEDING", desc: "Sport- en dieetvoeding voor momentum." },
              { icon: <Sparkles size={32} strokeWidth={2.5} />, title: "WELLNESS", desc: "Lichaamsverzorging zonder bullshit." },
              { icon: <Dumbbell size={32} strokeWidth={2.5} />, title: "PROGRAMMA'S", desc: "Coaching-trajecten in één pakket." },
              { icon: <BookOpen size={32} strokeWidth={2.5} />, title: "VOEDINGSADVIES", desc: "Plannen op maat van jouw doel." },
            ].map((cat, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ backgroundColor: colors.black, color: colors.white, padding: '2.5rem 2rem', border: `4px solid ${colors.lime}`, position: 'relative', cursor: 'pointer' }}>
                <div style={{ color: colors.lime, marginBottom: '2rem' }}>{cat.icon}</div>
                <h3 style={{ fontFamily: '"Anton", sans-serif', fontSize: '2rem', textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.02em', lineHeight: 1 }}>{cat.title}</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.5, color: '#B0B0B0', marginBottom: '1.5rem' }}>{cat.desc}</p>
                <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.85rem', fontWeight: 800, color: colors.lime, textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  BEKIJK <ArrowRight size={16} strokeWidth={3} />
                </div>
              </motion.div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button className="v4u-btn" style={{ backgroundColor: colors.lime, color: colors.black, border: `3px solid ${colors.black}`, padding: '1.25rem 2.5rem', fontFamily: '"Public Sans", sans-serif', fontWeight: 800, textTransform: 'uppercase', fontSize: '1.1rem', letterSpacing: '0.05em', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
              SHOP NU <ArrowRight strokeWidth={3} />
            </button>
          </div>
        </div>
      </section>

      {/* Section B — Cashback */}
      <section style={{ backgroundColor: colors.black, color: colors.white, padding: '10rem 5%', borderTop: `8px solid ${colors.lime}`, borderBottom: `8px solid ${colors.lime}` }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ marginBottom: '5rem' }}>
            <motion.div variants={slideUp} style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', fontWeight: 800, color: colors.lime, marginBottom: '1rem', letterSpacing: '0.1em' }}>
              06 / UNITY CASHBACK
            </motion.div>
            <motion.h2 variants={slideUp} style={{ fontFamily: '"Anton", sans-serif', fontSize: 'clamp(3.5rem, 7vw, 6.5rem)', lineHeight: 0.9, textTransform: 'uppercase', margin: '0 0 1.5rem 0' }}>
              EENDRACHT <span style={{ color: colors.lime }}>TEGEN</span> INFLATIE.
            </motion.h2>
            <motion.p variants={slideUp} style={{ fontSize: '1.2rem', fontWeight: 600, maxWidth: '700px', lineHeight: 1.5 }}>
              Wat je investeert in jezelf, krijgt iets terug. Spaar punten bij elke aankoop. Verzilver als korting of cashback.
            </motion.p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2px', backgroundColor: colors.lime }}>
            {[
              { num: "01", title: "KOOP", desc: "Bestel producten of programma's via univibes.nl. Elk bedrag telt mee.", icon: <ShoppingBag size={36} strokeWidth={2.5} /> },
              { num: "02", title: "SPAAR", desc: "Verdien punten op basis van je aankoopbedrag. Automatisch.", icon: <Coins size={36} strokeWidth={2.5} /> },
              { num: "03", title: "VERZILVER", desc: "Gebruik je punten als korting bij je volgende order — of laat uitbetalen.", icon: <Sparkles size={36} strokeWidth={2.5} /> },
            ].map((step, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ backgroundColor: colors.black, padding: '4rem 3rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 'clamp(5rem, 10vw, 8rem)', fontWeight: 800, color: colors.lime, lineHeight: 0.8, letterSpacing: '-0.05em' }}>{step.num}</div>
                  <div style={{ color: colors.blue }}>{step.icon}</div>
                </div>
                <h3 style={{ fontFamily: '"Anton", sans-serif', fontSize: '2.75rem', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.02em', lineHeight: 1 }}>{step.title}</h3>
                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#B0B0B0', textTransform: 'uppercase', letterSpacing: '0.02em' }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ marginTop: '4rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ backgroundColor: colors.lime, color: colors.black, padding: '0.5rem 1rem', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800, fontSize: '1.1rem', border: `3px solid ${colors.white}` }}>+50 PUNTEN</div>
            <div style={{ flex: 1, minWidth: '200px', height: '1.25rem', backgroundColor: '#1a1a1a', border: `2px solid ${colors.lime}`, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: '68%', backgroundColor: colors.lime }} />
            </div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1rem', color: colors.white, fontWeight: 800 }}>340 / 500 PT</div>
          </motion.div>
        </div>
      </section>

      {/* Section C — Netwerk */}
      <section style={{ backgroundColor: colors.blue, color: colors.white, padding: '10rem 5%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ marginBottom: '5rem' }}>
            <motion.div variants={slideUp} style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', fontWeight: 800, color: colors.lime, marginBottom: '1rem', letterSpacing: '0.1em' }}>
              07 / HET NETWERK
            </motion.div>
            <motion.h2 variants={slideUp} style={{ fontFamily: '"Anton", sans-serif', fontSize: 'clamp(3.5rem, 7vw, 6.5rem)', lineHeight: 0.9, textTransform: 'uppercase', margin: '0 0 1.5rem 0' }}>
              SAMEN <span style={{ color: colors.lime }}>STERKER</span>.
            </motion.h2>
            <motion.p variants={slideUp} style={{ fontSize: '1.2rem', fontWeight: 600, maxWidth: '700px', lineHeight: 1.5 }}>
              Drie manieren om mee te bouwen aan de V4U-beweging. Eén netwerk. Eén missie.
            </motion.p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              { icon: <Store size={36} strokeWidth={2.5} />, label: "PARTNER", title: "WORD PARTNER", desc: "Winkels, webshops, voedingsconsulenten, yoga, sport, ondernemers — sluit aan en bereik onze community." },
              { icon: <Users size={36} strokeWidth={2.5} />, label: "CONSULENT", title: "WORD CONSULENT", desc: "Zelfstandige coach of specialist? Werk onder de V4U-vlag, met onze tools en bereik." },
              { icon: <Megaphone size={36} strokeWidth={2.5} />, label: "AMBASSADOR", title: "WORD AMBASSADOR", desc: "Breng leden aan, deel mee in de groei. Affiliate-programma met eerlijke vergoedingen." },
            ].map((tile, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ backgroundColor: colors.black, padding: '3rem 2.5rem', border: `4px solid ${colors.lime}`, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                  <div style={{ color: colors.lime }}>{tile.icon}</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem', fontWeight: 800, color: colors.blue, letterSpacing: '0.1em', backgroundColor: colors.lime, padding: '0.35rem 0.75rem' }}>{tile.label}</div>
                </div>
                <h3 style={{ fontFamily: '"Anton", sans-serif', fontSize: '2rem', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.02em', lineHeight: 1, color: colors.white }}>{tile.title}</h3>
                <p style={{ fontSize: '1rem', lineHeight: 1.6, color: '#B0B0B0', marginBottom: '2rem', flex: 1 }}>{tile.desc}</p>
                <button className="v4u-btn" style={{ backgroundColor: colors.lime, color: colors.black, border: `2px solid ${colors.white}`, padding: '0.85rem 1.5rem', fontFamily: '"Public Sans", sans-serif', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '0.05em', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', alignSelf: 'flex-start' }}>
                  AANMELDEN <ArrowRight size={16} strokeWidth={3} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section D — Events & Catering */}
      <section style={{ backgroundColor: colors.white, color: colors.black, padding: '10rem 5%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ marginBottom: '5rem' }}>
            <motion.div variants={slideUp} style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', fontWeight: 800, color: colors.blue, marginBottom: '1rem', letterSpacing: '0.1em' }}>
              08 / EVENTS &amp; CATERING
            </motion.div>
            <motion.h2 variants={slideUp} style={{ fontFamily: '"Anton", sans-serif', fontSize: 'clamp(3.5rem, 7vw, 6.5rem)', lineHeight: 0.9, textTransform: 'uppercase', margin: '0 0 1.5rem 0' }}>
              KOM <span style={{ color: colors.blue }}>SAMEN</span>.
            </motion.h2>
            <motion.p variants={slideUp} style={{ fontSize: '1.2rem', fontWeight: 600, maxWidth: '700px', lineHeight: 1.5 }}>
              Seminars, workshops, retreats. Live elkaar leren kennen. Plus eigen catering — KBO geregistreerd.
            </motion.p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
            {[
              { date: "12.06.26", city: "ANTWERPEN", title: "MOMENTUM SEMINAR", type: "SEMINAR", desc: "Een dag over mindset, training en voeding. Geen fluff." },
              { date: "20.07.26", city: "GENT", title: "FYSIEKE WORKSHOP", type: "WORKSHOP", desc: "Hands-on training. Bouw je fundament — onder begeleiding." },
              { date: "15.09.26", city: "ARDENNEN", title: "HEALTH RETREAT", type: "RETREAT", desc: "Drie dagen offline. Mentaal, fysiek en voeding gereset." },
            ].map((event, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ backgroundColor: colors.black, color: colors.white, padding: '2.5rem 2rem', border: `4px solid ${colors.lime}`, position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.4rem', fontWeight: 800, color: colors.lime, letterSpacing: '0.05em' }}>{event.date}</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.75rem', fontWeight: 800, color: colors.black, backgroundColor: colors.lime, padding: '0.35rem 0.75rem', letterSpacing: '0.1em' }}>{event.type}</div>
                </div>
                <h3 style={{ fontFamily: '"Anton", sans-serif', fontSize: '2rem', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.02em', lineHeight: 1 }}>{event.title}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.85rem', color: colors.lime, letterSpacing: '0.05em' }}>
                  <MapPin size={14} strokeWidth={3} /> {event.city}
                </div>
                <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: '#B0B0B0' }}>{event.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Catering marquee */}
          <div style={{ backgroundColor: colors.lime, color: colors.black, padding: '1.25rem 0', overflow: 'hidden', display: 'flex', border: `4px solid ${colors.black}` }}>
            <div className="v4u-marquee" style={{ fontFamily: '"Anton", sans-serif', fontSize: '1.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>
              <div className="v4u-marquee-content">
                {Array(4).fill("TRAITEUR · SEMINARS · WORKSHOPS · RETREATS · CATERING · KBO · ").map((text, i) => (
                  <span key={i} style={{ paddingRight: '1rem' }}>{text}</span>
                ))}
              </div>
            </div>
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', justifyContent: 'center', fontSize: '1rem', color: colors.black, fontWeight: 600 }}>
            <Utensils size={20} strokeWidth={2.5} /> Eigen catering &amp; traiteur — beschikbaar voor feesten en events.
          </motion.div>
        </div>
      </section>

      {/* Section E — Roadmap */}
      <section style={{ backgroundColor: colors.black, color: colors.white, padding: '10rem 5%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} style={{ marginBottom: '5rem' }}>
            <motion.div variants={slideUp} style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', fontWeight: 800, color: colors.lime, marginBottom: '1rem', letterSpacing: '0.1em' }}>
              09 / DE REIS VOORUIT
            </motion.div>
            <motion.h2 variants={slideUp} style={{ fontFamily: '"Anton", sans-serif', fontSize: 'clamp(3.5rem, 7vw, 6.5rem)', lineHeight: 0.9, textTransform: 'uppercase', margin: '0 0 1.5rem 0' }}>
              ROADMAP <span style={{ color: colors.lime }}>2026 →</span>
            </motion.h2>
            <motion.p variants={slideUp} style={{ fontSize: '1.2rem', fontWeight: 600, maxWidth: '700px', lineHeight: 1.5 }}>
              Hoe het platform groeit. Stap voor stap. Geen beloftes — een plan.
            </motion.p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {[
              { phase: "FASE 1", date: "NU LIVE", title: "COACHING", desc: "Lifestyle: mentaal, fysiek, voeding, sport, longevity.", color: colors.lime },
              { phase: "FASE 2", date: "Q3 2026", title: "SHOP", desc: "Webshop + Unity Cashback puntensysteem.", color: colors.white },
              { phase: "FASE 3", date: "Q4 2026", title: "NETWERK", desc: "Partners, consulenten, affiliate-programma.", color: colors.white },
              { phase: "FASE 4", date: "2027", title: "EVENTS", desc: "Seminars, retreats, catering & traiteur.", color: colors.white },
              { phase: "FASE 5", date: "LATER", title: "PLATFORM", desc: "Tools, app, podcast & community-platform.", color: colors.white },
            ].map((stage, i, arr) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUp} style={{ position: 'relative' }}>
                <div style={{ backgroundColor: i === 0 ? colors.lime : colors.black, color: i === 0 ? colors.black : colors.white, padding: '2rem 1.5rem', border: `4px solid ${colors.lime}`, height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.85rem', fontWeight: 800, color: i === 0 ? colors.black : colors.lime, letterSpacing: '0.1em', marginBottom: '0.5rem' }}>{stage.phase}</div>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '0.05em' }}>{stage.date}</div>
                  <h3 style={{ fontFamily: '"Anton", sans-serif', fontSize: '2rem', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.02em', lineHeight: 1 }}>{stage.title}</h3>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.5, color: i === 0 ? colors.black : '#B0B0B0', flex: 1 }}>{stage.desc}</p>
                </div>
                {i < arr.length - 1 && (
                  <div style={{ position: 'absolute', top: '50%', right: '-1.25rem', transform: 'translateY(-50%)', color: colors.lime, fontFamily: '"Anton", sans-serif', fontSize: '2rem', zIndex: 2, display: 'none' }} className="v4u-arrow">►</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: colors.blue, color: colors.white, padding: '12rem 5%', textAlign: 'center', borderTop: `4px solid ${colors.black}` }}>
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
      <footer style={{ backgroundColor: colors.black, color: colors.white, padding: '4rem 5%', borderTop: `1px solid ${colors.white}` }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
            <div style={{ fontFamily: '"Anton", sans-serif', fontSize: '3rem', color: colors.white, lineHeight: 1 }}>
              V4U
            </div>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontFamily: '"Public Sans", sans-serif', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {['SHOP', 'NETWERK', 'EVENTS', 'CASHBACK', 'ROADMAP'].map(item => (
                <a key={item} href="#" style={{ color: colors.white, textDecoration: 'none' }}>{item}</a>
              ))}
            </div>
          </div>
          <div style={{ height: '1px', backgroundColor: '#222' }} />
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.9rem', color: '#888', display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>© {new Date().getFullYear()} V FOR UNITY</span>
            <a href="https://univibes.nl" target="_blank" rel="noreferrer" style={{ color: colors.lime, textDecoration: 'none' }}>univibes.nl</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
