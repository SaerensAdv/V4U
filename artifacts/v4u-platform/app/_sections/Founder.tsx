import React from 'react';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { c } from '../_lib/tokens';
import { SectionHeader, Accent } from './_SectionHeader';

export function Founder() {
  return (
    <>
      <section className="v4urau-section">
        <div className="v4urau-stack-2-tight" style={{ maxWidth: 980, margin: '0 auto' }}>
          <figure style={{ aspectRatio: '4/5', borderRadius: 18, position: 'relative', overflow: 'hidden', maxWidth: 360, margin: '0 auto', width: '100%', background: c.ink }}>
            <img
              src="/founder-geert-presenting.jpg"
              alt="Geert Verween, oprichter van V4U"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,24,56,0) 50%, rgba(10,24,56,0.75) 100%)' }} />
            <figcaption style={{ position: 'absolute', bottom: 20, left: 20, right: 20, color: c.bone, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span className="v4urau-mono" style={{ fontSize: 10, letterSpacing: '0.22em', color: c.blueTint }}>OPRICHTER</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1.1, letterSpacing: '-0.01em' }}>Geert Verween</span>
            </figcaption>
          </figure>
          <div style={{ minWidth: 0 }}>
            <SectionHeader
              eyebrow="02 / Waarom dit bestaat"
              title={<>&ldquo;Ik bouw <Accent>het platform</Accent> dat ik zelf miste in mijn donkerste periode.&rdquo;</>}
              size="md"
              tight
            />
            <p style={{ fontSize: 'clamp(15px, 1.4vw, 17px)', lineHeight: 1.65, color: c.warm, marginBottom: 16 }}>
              Eén uurtje praten per maand werkte niet voor mij. Niet bij de huisarts, niet bij een psycholoog, niet bij een online cursus. Wat ik nodig had was iets <em>verweven</em> — mentaal, fysiek, voeding, gemeenschap, betaalbaarheid. Allemaal in één plek, allemaal in hetzelfde ritme.
            </p>
            <p style={{ fontSize: 'clamp(15px, 1.4vw, 17px)', lineHeight: 1.65, color: c.warm, marginBottom: 28 }}>
              Vforunity.be is dat antwoord. Geen elitaire wellness, geen quick-fix coaching. Een beweging die met je meegroeit en met de jaren voller wordt.
            </p>
            <a href="#" className="v4urau-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14 }}>
              Lees het volledige founder-verhaal <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(20px, 4vw, 32px)' }}>
        <div className="v4urau-divider" />
      </div>
    </>
  );
}
