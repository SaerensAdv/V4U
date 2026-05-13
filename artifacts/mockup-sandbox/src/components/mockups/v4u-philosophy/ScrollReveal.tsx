import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const content = [
  {
    id: 'v',
    title: 'V',
    meaning: 'Verweven · Victory · Vigilance · Veritas',
    body: 'De vier waarden waar het platform op rust. Eerlijkheid eerst, daarna pas de vorm.',
  },
  {
    id: '4',
    title: '4',
    meaning: 'Stabiliteit · Structuur · Discipline · Aarding',
    body: 'Het cijfer dat in astrologie en tarot voor solide fundament staat. Geen quick fixes — een huis dat blijft staan.',
  },
  {
    id: 'unity',
    title: 'Unity',
    meaning: 'Eendracht · Samen sterker · Tegen inflatie',
    body: 'Een netwerk dat samen koopt, samen leert, samen de prijs van gezond leven omlaag drukt.',
  }
];

export default function ScrollReveal() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % content.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section className="scroll-reveal-container">
      <style dangerouslySetInnerHTML={{
        __html: `
          @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

          .scroll-reveal-container {
            --ink: #0A1838;
            --bone: #EEF3FF;
            --surface: #FFFFFF;
            --cobalt: #2E5BE6;
            --blueDeep: #1E47C7;
            --blueTint: #A8C0FF;
            --warm: #3A4768;
            --border: rgba(46, 91, 230, 0.12);
            
            background: linear-gradient(180deg, #EEF3FF 0%, #DDE7FF 30%, #C9DBFF 60%, #DDE7FF 100%);
            position: relative;
            min-height: 900px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            color: var(--ink);
            padding: 4rem 2rem;
            font-family: 'Inter', sans-serif;
          }

          .scroll-reveal-container::before {
            content: '';
            position: absolute;
            inset: 0;
            background: 
              radial-gradient(ellipse 70% 40% at 15% 8%, rgba(168,192,255,0.55), transparent 65%), 
              radial-gradient(ellipse 60% 45% at 85% 22%, rgba(107,91,217,0.30), transparent 60%);
            pointer-events: none;
            z-index: 0;
          }

          .scroll-reveal-inner {
            position: relative;
            z-index: 1;
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            gap: 4rem;
          }

          .scroll-reveal-header {
            text-align: center;
            display: flex;
            flex-direction: column;
            gap: 1rem;
            align-items: center;
          }

          .scroll-reveal-eyebrow {
            font-family: 'JetBrains Mono', monospace;
            text-transform: uppercase;
            letter-spacing: 0.2em;
            font-size: 0.75rem;
            color: var(--cobalt);
            font-weight: 500;
          }

          .scroll-reveal-title {
            font-family: 'Instrument Serif', serif;
            font-size: clamp(3rem, 6vw, 5rem);
            line-height: 1;
            margin: 0;
            color: var(--ink);
          }

          .scroll-reveal-tabs {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid var(--border);
            position: relative;
            width: 100%;
          }

          .scroll-reveal-tab {
            flex: 1;
            text-align: center;
            padding: 2rem 1rem;
            cursor: pointer;
            position: relative;
            background: transparent;
            border: none;
            color: var(--warm);
            transition: color 0.4s ease;
          }
          
          .scroll-reveal-tab:hover {
            color: var(--ink);
          }

          .scroll-reveal-tab.active {
            color: var(--ink);
          }

          .scroll-reveal-tab-text {
            font-family: 'Instrument Serif', serif;
            font-size: clamp(2rem, 4vw, 4rem);
            line-height: 1;
            display: inline-block;
            transition: transform 0.4s ease;
          }

          .scroll-reveal-tab.active .scroll-reveal-tab-text {
            transform: scale(1.1);
            font-style: italic;
            color: var(--cobalt);
          }

          .scroll-reveal-indicator {
            position: absolute;
            bottom: -1px;
            height: 2px;
            background: var(--cobalt);
            transform-origin: left center;
          }

          .scroll-reveal-content-area {
            position: relative;
            min-height: 300px;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .scroll-reveal-panel {
            position: absolute;
            width: 100%;
            max-width: 800px;
            text-align: center;
            display: flex;
            flex-direction: column;
            gap: 2rem;
            align-items: center;
          }

          .scroll-reveal-meaning {
            font-family: 'JetBrains Mono', monospace;
            text-transform: uppercase;
            letter-spacing: 0.18em;
            font-size: 0.875rem;
            color: var(--cobalt);
            padding: 0.75rem 1.5rem;
            border: 1px solid var(--border);
            border-radius: 100px;
            background: rgba(255,255,255,0.4);
            backdrop-filter: blur(8px);
          }

          .scroll-reveal-body {
            font-family: 'Inter', sans-serif;
            font-size: clamp(1.25rem, 2vw, 1.75rem);
            line-height: 1.5;
            color: var(--ink);
            font-weight: 300;
            max-width: 36ch;
          }

          .scroll-reveal-body strong {
            font-weight: 500;
          }
          
          .scroll-reveal-decorative-line {
            width: 1px;
            height: 60px;
            background: var(--border);
            margin: 0 auto;
          }
        `
      }} />

      <div className="scroll-reveal-inner">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-reveal-header"
        >
          <span className="scroll-reveal-eyebrow">00 / De Filosofie</span>
          <h2 className="scroll-reveal-title">V · 4 · Unity</h2>
        </motion.div>

        <div 
          className="scroll-reveal-tabs-wrapper"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="scroll-reveal-tabs">
            {content.map((item, index) => (
              <button
                key={item.id}
                className={`scroll-reveal-tab ${activeIndex === index ? 'active' : ''}`}
                onClick={() => setActiveIndex(index)}
                aria-selected={activeIndex === index}
              >
                <span className="scroll-reveal-tab-text">{item.title}</span>
              </button>
            ))}
            <motion.div 
              className="scroll-reveal-indicator"
              initial={false}
              animate={{
                left: `${(activeIndex * 100) / 3}%`,
                width: `${100 / 3}%`
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          </div>

          <div className="scroll-reveal-content-area">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="scroll-reveal-panel"
              >
                <div className="scroll-reveal-decorative-line" />
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="scroll-reveal-meaning"
                >
                  {content[activeIndex].meaning}
                </motion.div>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="scroll-reveal-body"
                >
                  {content[activeIndex].body}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
