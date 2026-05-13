import React from 'react';
import { motion } from 'framer-motion';

export function EditorialThreeAct() {
  return (
    <section className="v4u-editorial-3act-section">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400&display=swap');

        .v4u-editorial-3act-section {
          width: 100%;
          min-height: 100vh;
          background: 
            radial-gradient(ellipse 70% 40% at 15% 8%, rgba(168,192,255,0.55), transparent 65%),
            radial-gradient(ellipse 60% 45% at 85% 22%, rgba(107,91,217,0.30), transparent 60%),
            linear-gradient(180deg, #EEF3FF 0%, #DDE7FF 30%, #C9DBFF 60%, #DDE7FF 100%);
          color: #0A1838;
          font-family: 'Inter', sans-serif;
          padding: 8rem 2rem;
          overflow: hidden;
          position: relative;
          box-sizing: border-box;
        }

        .v4u-editorial-3act-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .v4u-editorial-3act-header {
          text-align: center;
          margin-bottom: 10rem;
        }

        .v4u-editorial-3act-eyebrow {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.22em;
          color: #2E5BE6;
          margin-bottom: 1.5rem;
          display: block;
        }

        .v4u-editorial-3act-title {
          font-family: 'Instrument Serif', serif;
          font-size: clamp(4rem, 8vw, 7rem);
          line-height: 1;
          margin: 0;
          font-weight: 400;
        }

        .v4u-editorial-3act-chapter {
          border-top: 1px solid rgba(46, 91, 230, 0.12);
          padding-top: 4rem;
          padding-bottom: 8rem;
          display: grid;
          gap: 4rem;
          align-items: start;
        }

        .v4u-editorial-3act-chapter:last-child {
          padding-bottom: 0;
          border-bottom: none;
        }

        .v4u-editorial-3act-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          color: #3A4768;
        }

        .v4u-editorial-3act-big-letter {
          font-family: 'Instrument Serif', serif;
          font-size: clamp(8rem, 20vw, 18rem);
          line-height: 0.8;
          color: #0A1838;
          margin: 0;
          font-weight: 400;
        }

        .v4u-editorial-3act-big-letter i {
          color: #2E5BE6;
          font-style: italic;
        }

        .v4u-editorial-3act-meaning {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.875rem;
          color: #3A4768;
          margin-bottom: 1.5rem;
          letter-spacing: 0.05em;
        }

        .v4u-editorial-3act-body {
          font-size: 1.25rem;
          line-height: 1.6;
          color: #0A1838;
          font-weight: 300;
          max-width: 480px;
        }

        .v4u-editorial-3act-pull {
          color: #2E5BE6;
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-size: 1.5rem;
        }

        /* Layout Variations */
        
        /* Act 1: Letter Left, Text Right */
        .v4u-editorial-3act-ch1 {
          grid-template-columns: 1fr;
        }
        @media (min-width: 768px) {
          .v4u-editorial-3act-ch1 {
            grid-template-columns: 1fr 1fr;
          }
        }
        .v4u-editorial-3act-ch1 .v4u-editorial-3act-content {
          padding-top: 2rem;
        }

        /* Act 2: Text Left, Letter Right */
        .v4u-editorial-3act-ch2 {
          grid-template-columns: 1fr;
        }
        @media (min-width: 768px) {
          .v4u-editorial-3act-ch2 {
            grid-template-columns: 1fr 1fr;
          }
          .v4u-editorial-3act-ch2 .v4u-editorial-3act-letter-col {
            order: 2;
            text-align: right;
          }
          .v4u-editorial-3act-ch2 .v4u-editorial-3act-content {
            order: 1;
            padding-top: 4rem;
          }
        }

        /* Act 3: Dropcap / Overlap */
        .v4u-editorial-3act-ch3 {
          grid-template-columns: 1fr;
          position: relative;
        }
        @media (min-width: 768px) {
          .v4u-editorial-3act-ch3 {
            grid-template-columns: 1fr;
          }
          .v4u-editorial-3act-ch3 .v4u-editorial-3act-letter-col {
            position: absolute;
            top: 0;
            left: 0;
            opacity: 0.05;
            z-index: 0;
            pointer-events: none;
          }
          .v4u-editorial-3act-ch3 .v4u-editorial-3act-big-letter {
            font-size: 35rem;
            line-height: 0.7;
          }
          .v4u-editorial-3act-ch3 .v4u-editorial-3act-content {
            position: relative;
            z-index: 1;
            max-width: 600px;
            margin-left: auto;
            margin-right: 10%;
            padding-top: 6rem;
          }
        }
      `}} />

      <div className="v4u-editorial-3act-container">
        <motion.div 
          className="v4u-editorial-3act-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="v4u-editorial-3act-eyebrow">00 / De Filosofie</span>
          <h2 className="v4u-editorial-3act-title">V · 4 · Unity</h2>
        </motion.div>

        {/* Chapter 1: V */}
        <motion.div 
          className="v4u-editorial-3act-chapter v4u-editorial-3act-ch1"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <div className="v4u-editorial-3act-letter-col">
            <div className="v4u-editorial-3act-label mb-8">Hoofdstuk 01 · V</div>
            <h3 className="v4u-editorial-3act-big-letter"><i>V</i></h3>
          </div>
          <div className="v4u-editorial-3act-content">
            <div className="v4u-editorial-3act-meaning">Verweven · Victory · Vigilance · Veritas</div>
            <p className="v4u-editorial-3act-body">
              De vier waarden waar het platform op rust. <span className="v4u-editorial-3act-pull">Eerlijkheid</span> eerst, daarna pas de vorm.
            </p>
          </div>
        </motion.div>

        {/* Chapter 2: 4 */}
        <motion.div 
          className="v4u-editorial-3act-chapter v4u-editorial-3act-ch2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <div className="v4u-editorial-3act-letter-col">
            <div className="v4u-editorial-3act-label mb-8">Hoofdstuk 02 · 4</div>
            <h3 className="v4u-editorial-3act-big-letter">4</h3>
          </div>
          <div className="v4u-editorial-3act-content">
            <div className="v4u-editorial-3act-meaning">Stabiliteit · Structuur · Discipline · Aarding</div>
            <p className="v4u-editorial-3act-body">
              Het cijfer dat in astrologie en tarot voor <span className="v4u-editorial-3act-pull">solide fundament</span> staat. Geen quick fixes — een huis dat blijft staan.
            </p>
          </div>
        </motion.div>

        {/* Chapter 3: Unity */}
        <motion.div 
          className="v4u-editorial-3act-chapter v4u-editorial-3act-ch3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <div className="v4u-editorial-3act-letter-col">
            <h3 className="v4u-editorial-3act-big-letter">Unity</h3>
          </div>
          <div className="v4u-editorial-3act-content">
            <div className="v4u-editorial-3act-label" style={{ marginBottom: '2rem' }}>Hoofdstuk 03 · Unity</div>
            <div className="v4u-editorial-3act-meaning">Eendracht · Samen sterker · Tegen inflatie</div>
            <p className="v4u-editorial-3act-body">
              Een netwerk dat samen koopt, samen leert, samen de prijs van gezond leven <span className="v4u-editorial-3act-pull">omlaag drukt</span>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default EditorialThreeAct;
