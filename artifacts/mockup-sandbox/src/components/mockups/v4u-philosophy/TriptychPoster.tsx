import React from 'react';
import { motion } from 'framer-motion';

export default function TriptychPoster() {
  return (
    <section className="v4u-triptych-section">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        .v4u-triptych-section {
          --ink: #0A1838;
          --bone: #EEF3FF;
          --surface: #FFFFFF;
          --cobalt: #2E5BE6;
          --blueDeep: #1E47C7;
          --blueTint: #A8C0FF;
          --warm: #3A4768;
          --border: rgba(46, 91, 230, 0.12);

          background: var(--surface);
          color: var(--ink);
          font-family: 'Inter', sans-serif;
          min-height: 100dvh;
          width: 100%;
          display: flex;
          flex-direction: column;
          padding: 4rem 2rem;
          box-sizing: border-box;
          position: relative;
          overflow: hidden;
        }

        /* Faint global aurora wash for the section itself */
        .v4u-triptych-section::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(180deg, var(--surface) 0%, #FAFCFF 100%);
          z-index: 0;
        }

        .v4u-triptych-header {
          position: relative;
          z-index: 10;
          text-align: center;
          margin-bottom: 4rem;
        }

        .v4u-triptych-eyebrow {
          font-family: 'JetBrains Mono', monospace;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          font-size: 0.75rem;
          color: var(--cobalt);
          margin-bottom: 1rem;
          display: block;
        }

        .v4u-triptych-title {
          font-family: 'Instrument Serif', serif;
          font-size: 4.5rem;
          line-height: 1;
          color: var(--ink);
          margin: 0;
          font-weight: 400;
        }

        .v4u-triptych-grid {
          position: relative;
          z-index: 10;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          max-width: 1400px;
          margin: 0 auto;
          flex: 1;
          align-items: stretch;
        }

        .v4u-panel {
          position: relative;
          background: var(--bone);
          border: 1px solid var(--border);
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          min-height: 600px;
          box-shadow: 0 20px 40px rgba(10, 24, 56, 0.03);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease;
        }

        .v4u-panel:hover {
          transform: translateY(-8px);
          box-shadow: 0 30px 60px rgba(10, 24, 56, 0.08);
        }

        /* Panel Aurora wash */
        .v4u-panel::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(180deg, rgba(238,243,255,0) 0%, rgba(221,231,255,0.4) 100%),
                      radial-gradient(ellipse 80% 50% at 50% 100%, rgba(168,192,255,0.2), transparent 70%);
          z-index: 1;
          pointer-events: none;
        }

        .v4u-panel-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          position: relative;
          z-index: 10;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          color: var(--cobalt);
          letter-spacing: 0.1em;
          border-bottom: 1px solid var(--border);
          padding-bottom: 1.5rem;
          margin-bottom: auto;
        }

        .v4u-panel-mark {
          display: flex;
          gap: 0.25rem;
        }
        
        .v4u-panel-mark span {
          width: 4px;
          height: 4px;
          background: var(--cobalt);
          display: inline-block;
        }

        .v4u-panel-ghost {
          position: absolute;
          top: 45%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-family: 'Instrument Serif', serif;
          font-size: 28rem;
          line-height: 0.8;
          color: rgba(46, 91, 230, 0.04);
          z-index: 2;
          pointer-events: none;
          user-select: none;
        }

        .v4u-panel-content {
          position: relative;
          z-index: 10;
          margin-top: 4rem;
        }

        .v4u-panel-letter {
          font-family: 'Instrument Serif', serif;
          font-size: 3rem;
          color: var(--ink);
          margin-bottom: 1.5rem;
          line-height: 1;
        }

        .v4u-panel-meaning {
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-size: 1.1rem;
          color: var(--cobalt);
          margin-bottom: 1rem;
          line-height: 1.4;
        }

        .v4u-panel-body {
          font-family: 'Inter', sans-serif;
          font-weight: 300;
          font-size: 0.95rem;
          color: var(--warm);
          line-height: 1.6;
          max-width: 90%;
        }

        @media (max-width: 1024px) {
          .v4u-triptych-grid {
            grid-template-columns: 1fr;
          }
          .v4u-panel {
            min-height: 400px;
          }
          .v4u-panel-ghost {
            font-size: 20rem;
            top: 50%;
          }
        }
      `}} />

      <div className="v4u-triptych-header">
        <span className="v4u-triptych-eyebrow">00 / De Filosofie</span>
        <h2 className="v4u-triptych-title">V · 4 · Unity</h2>
      </div>

      <div className="v4u-triptych-grid">
        {/* Panel 1 */}
        <motion.div 
          className="v4u-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="v4u-panel-top">
            <span>01 / 03</span>
            <div className="v4u-panel-mark">
              <span></span>
              <span style={{ opacity: 0.3 }}></span>
              <span style={{ opacity: 0.3 }}></span>
            </div>
          </div>
          
          <div className="v4u-panel-ghost">V</div>
          
          <div className="v4u-panel-content">
            <div className="v4u-panel-letter">V</div>
            <div className="v4u-panel-meaning">Verweven · Victory · Vigilance · Veritas</div>
            <div className="v4u-panel-body">
              De vier waarden waar het platform op rust. Eerlijkheid eerst, daarna pas de vorm.
            </div>
          </div>
        </motion.div>

        {/* Panel 2 */}
        <motion.div 
          className="v4u-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="v4u-panel-top">
            <span>02 / 03</span>
            <div className="v4u-panel-mark">
              <span style={{ opacity: 0.3 }}></span>
              <span></span>
              <span style={{ opacity: 0.3 }}></span>
            </div>
          </div>
          
          <div className="v4u-panel-ghost">4</div>
          
          <div className="v4u-panel-content">
            <div className="v4u-panel-letter">4</div>
            <div className="v4u-panel-meaning">Stabiliteit · Structuur · Discipline · Aarding</div>
            <div className="v4u-panel-body">
              Het cijfer dat in astrologie en tarot voor solide fundament staat. Geen quick fixes — een huis dat blijft staan.
            </div>
          </div>
        </motion.div>

        {/* Panel 3 */}
        <motion.div 
          className="v4u-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="v4u-panel-top">
            <span>03 / 03</span>
            <div className="v4u-panel-mark">
              <span style={{ opacity: 0.3 }}></span>
              <span style={{ opacity: 0.3 }}></span>
              <span></span>
            </div>
          </div>
          
          <div className="v4u-panel-ghost" style={{ fontSize: '18rem', top: '40%' }}>U</div>
          
          <div className="v4u-panel-content">
            <div className="v4u-panel-letter">Unity</div>
            <div className="v4u-panel-meaning">Eendracht · Samen sterker · Tegen inflatie</div>
            <div className="v4u-panel-body">
              Een netwerk dat samen koopt, samen leert, samen de prijs van gezond leven omlaag drukt.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
