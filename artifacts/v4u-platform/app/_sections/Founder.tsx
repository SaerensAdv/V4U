import React from 'react';
import { ArrowRight } from 'lucide-react';
import { c } from '../_lib/tokens';

export function Founder() {
  return (
    <>
      <section className="v4urau-section">
        <div className="v4urau-stack-2-tight" style={{ maxWidth: 980, margin: '0 auto' }}>
          <div style={{ aspectRatio: '4/5', background: `linear-gradient(135deg, ${c.ink}, ${c.blue})`, borderRadius: 18, position: 'relative', overflow: 'hidden', maxWidth: 360, margin: '0 auto', width: '100%' }}>
            <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 30% 30%, ${c.blueTint}66, transparent 60%)` }} />
            <div style={{ position: 'absolute', bottom: 20, left: 20, color: c.bone, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', opacity: 0.8, color: c.blueTint }}>OPRICHTER</div>
              <img src="/v4u-logo.png" alt="V4U" style={{ height: 28, width: 'auto', display: 'block', filter: 'invert(1) brightness(2)' }} />
            </div>
            <img src="/v4u-badge-white.png" alt="" aria-hidden="true" style={{ position: 'absolute', top: 20, right: 20, width: 56, height: 56, display: 'block' }} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="v4urau-eyebrow" style={{ marginBottom: 16 }}>02 / Waarom dit bestaat</div>
            <h2 className="v4urau-display v4urau-h2-sm" style={{ marginBottom: 24 }}>
              &ldquo;Ik bouw <span className="v4urau-italic" style={{ color: c.blue }}>het platform</span> dat ik zelf miste in mijn donkerste periode.&rdquo;
            </h2>
            <p style={{ fontSize: 'clamp(15px, 1.4vw, 17px)', lineHeight: 1.65, color: c.warm, marginBottom: 16 }}>
              Eén uurtje praten per maand werkte niet voor mij. Niet bij de huisarts, niet bij een psycholoog, niet bij een online cursus. Wat ik nodig had was iets <em>verweven</em> — mentaal, fysiek, voeding, gemeenschap, betaalbaarheid. Allemaal in één plek, allemaal in hetzelfde ritme.
            </p>
            <p style={{ fontSize: 'clamp(15px, 1.4vw, 17px)', lineHeight: 1.65, color: c.warm, marginBottom: 28 }}>
              Vforunity.be is dat antwoord. Geen elitaire wellness, geen quick-fix coaching. Een beweging die met je mee-bouwt — en met de jaren voller wordt.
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
