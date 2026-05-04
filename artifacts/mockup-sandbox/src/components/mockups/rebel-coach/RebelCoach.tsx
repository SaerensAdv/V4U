import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, ArrowRight, X, Check } from 'lucide-react';

export function RebelCoach() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;600;900&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const colors = {
    bg: '#0A0A0A',
    red: '#E8002D',
    white: '#FFFFFF',
    darkGray: '#1A1A1A'
  };

  const fonts = {
    heading: '"Bebas Neue", sans-serif',
    body: '"Inter", sans-serif'
  };

  const transitionSharp = {
    duration: 0.4,
    ease: [0.8, 0, 0.2, 1] // Sharp easeInOut
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: transitionSharp }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <div style={{ backgroundColor: colors.bg, color: colors.white, fontFamily: fonts.body, minHeight: '100vh', overflowX: 'hidden' }}>
      {/* Navigation */}
      <nav className="flex justify-between items-center px-6 py-8 md:px-12 relative z-10 border-b border-[#222]">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={transitionSharp}
          style={{ fontFamily: fonts.heading, fontSize: '2rem', letterSpacing: '0.05em' }}
        >
          ALEX <span style={{ color: colors.red }}>MERCER</span>
        </motion.div>
        <motion.button 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={transitionSharp}
          style={{ backgroundColor: colors.red, color: colors.white, fontFamily: fonts.heading, fontSize: '1.25rem', padding: '0.5rem 1.5rem', textTransform: 'uppercase' }}
          className="hover:bg-white hover:text-black transition-colors duration-200"
        >
          Work With Me
        </motion.button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-12 py-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img src={`${import.meta.env.BASE_URL}rebel-hero.png`} alt="Rebel Coach" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 0%, ${colors.bg} 100%)` }}></div>
          <div className="absolute inset-0" style={{ background: `linear-gradient(to right, ${colors.bg} 0%, transparent 100%)` }}></div>
        </div>

        <div className="relative z-10 max-w-5xl">
          <motion.h1 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transitionSharp, duration: 0.6 }}
            style={{ fontFamily: fonts.heading, fontSize: 'clamp(5rem, 15vw, 12rem)', lineHeight: 0.85, color: colors.white }}
            className="mb-8 uppercase tracking-tight"
          >
            Stop Playing <br/><span style={{ color: colors.red }}>Small.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, ...transitionSharp }}
            className="text-xl md:text-2xl max-w-2xl mb-12 border-l-4 pl-6"
            style={{ borderColor: colors.red, fontWeight: 600 }}
          >
            You outgrew their rules years ago. Stop pretending their ladder is your destination. Let's build your empire.
          </motion.p>

          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, ...transitionSharp }}
            style={{ backgroundColor: colors.red, color: colors.white, fontFamily: fonts.heading, fontSize: '1.5rem', padding: '1rem 3rem' }}
            className="flex items-center gap-3 hover:bg-white hover:text-black transition-colors duration-300 group uppercase tracking-widest"
          >
            Start The Riot <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </motion.button>
        </div>
      </section>

      {/* What I'm Not */}
      <section className="px-6 md:px-12 py-32 border-t border-b border-[#222]" style={{ backgroundColor: colors.darkGray }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(4rem, 8vw, 6rem)', lineHeight: 0.9 }} className="mb-6 uppercase">
              What I'm <span style={{ color: colors.red }}>Not.</span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl font-medium max-w-md">
              If you want a cheerleader to tell you your mediocrity is "perfectly fine", close this tab. I don't do soft.
            </p>
          </motion.div>

          <motion.ul 
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {[
              "Not a corporate yes-man.",
              "Not going to validate your excuses.",
              "Not a soft, fluffy life coach.",
              "Not selling you a generic 5-step blueprint."
            ].map((item, i) => (
              <motion.li key={i} variants={fadeInUp} className="flex items-start gap-4 text-xl md:text-2xl font-bold uppercase tracking-wide">
                <X style={{ color: colors.red }} className="w-8 h-8 shrink-0" strokeWidth={3} />
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* What You'll Get */}
      <section className="px-6 md:px-12 py-32">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-20">
            <Zap style={{ color: colors.red }} className="w-16 h-16 mx-auto mb-6" strokeWidth={1.5} />
            <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(4rem, 8vw, 6rem)', lineHeight: 0.9 }} className="uppercase">
              What You'll <span style={{ color: colors.red }}>Get.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Brutal Honesty", desc: "The truth you've been avoiding. We tear down the lies you tell yourself about why you aren't where you want to be." },
              { num: "02", title: "Strategic Violence", desc: "We kill the projects, habits, and people-pleasing tendencies that are bleeding your energy dry." },
              { num: "03", title: "Absolute Autonomy", desc: "A custom roadmap to build leverage, wealth, and power on your exact terms. No compromise." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="p-8 border-2 relative overflow-hidden group hover:border-[#E8002D] transition-colors duration-300"
                style={{ borderColor: '#333' }}
              >
                <div style={{ color: colors.red, fontFamily: fonts.heading, fontSize: '5rem', lineHeight: 1, opacity: 0.2 }} className="absolute top-4 right-4 group-hover:opacity-100 transition-opacity">
                  {item.num}
                </div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '2.5rem' }} className="mb-4 mt-12 relative z-10 uppercase">{item.title}</h3>
                <p className="text-gray-400 font-medium relative z-10">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 md:px-12 py-32" style={{ backgroundColor: colors.red }}>
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            style={{ fontFamily: fonts.heading, fontSize: 'clamp(3rem, 6vw, 5rem)', color: colors.bg }} 
            className="uppercase text-center mb-16"
          >
            Words from the Frontline
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="p-8 md:p-12 transform -rotate-2 shadow-2xl"
              style={{ backgroundColor: colors.bg }}
            >
              <p className="text-2xl font-bold mb-8 uppercase leading-snug">"Alex destroyed my 5-year plan in 10 minutes. By month three, I made double my corporate salary doing what I actually want."</p>
              <div className="flex items-center gap-4 border-t border-[#333] pt-6">
                <div className="w-12 h-12 bg-white rounded-none" />
                <div>
                  <div className="font-bold uppercase tracking-wider" style={{ fontFamily: fonts.heading, fontSize: '1.5rem', color: colors.red }}>Sarah J.</div>
                  <div className="text-sm text-gray-500 font-bold uppercase">Ex-Director, Now Founder</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="p-8 md:p-12 transform rotate-1 shadow-2xl"
              style={{ backgroundColor: colors.bg, color: colors.white }}
            >
              <p className="text-2xl font-bold mb-8 uppercase leading-snug">"Not for the weak. If you want to be coddled, go elsewhere. If you want to take over your industry, hire Alex."</p>
              <div className="flex items-center gap-4 border-t border-[#333] pt-6">
                <div className="w-12 h-12 bg-white rounded-none" />
                <div>
                  <div className="font-bold uppercase tracking-wider" style={{ fontFamily: fonts.heading, fontSize: '1.5rem', color: colors.red }}>Marcus T.</div>
                  <div className="text-sm text-gray-500 font-bold uppercase">Agency Owner</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-40 text-center relative overflow-hidden">
        {/* Diagonal background element */}
        <div className="absolute inset-0 z-0 transform -skew-y-3 origin-bottom-left" style={{ backgroundColor: '#111' }}></div>
        
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            style={{ fontFamily: fonts.heading, fontSize: 'clamp(5rem, 12vw, 10rem)', lineHeight: 0.8 }} 
            className="uppercase mb-12"
          >
            Ready?<br/><span style={{ color: colors.red }}>Or Not.</span>
          </motion.h2>
          
          <motion.button 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            style={{ backgroundColor: colors.red, color: colors.white, fontFamily: fonts.heading, fontSize: '2rem', padding: '1.5rem 4rem' }}
            className="hover:bg-white hover:text-black transition-colors duration-300 uppercase tracking-widest hover:scale-105 transform shadow-[10px_10px_0px_rgba(255,255,255,0.1)] hover:shadow-none"
          >
            Apply Now
          </motion.button>
          
          <motion.p 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="mt-8 text-gray-500 font-bold uppercase tracking-widest text-sm"
          >
            Spaces limited. No guarantees.
          </motion.p>
        </div>
      </section>
      
      <footer className="px-6 py-8 text-center border-t border-[#222]" style={{ backgroundColor: colors.bg }}>
        <p className="text-sm font-bold uppercase text-gray-600 tracking-widest">© {new Date().getFullYear()} Alex Mercer Coaching. Burn the boats.</p>
      </footer>
    </div>
  );
}
