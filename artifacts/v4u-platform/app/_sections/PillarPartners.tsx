import React from 'react';
import { ArrowRight } from 'lucide-react';
import { c } from '../_lib/tokens';
import { partnerRoles } from '../_lib/data';

export function PillarPartners() {
  return (
    <section id="partners" className="v4urau-section" style={{ background: c.ink, color: c.bone }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ marginBottom: 64, maxWidth: 800 }}>
          <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blueTint, marginBottom: 16 }}>
            PIJLER 04 · Q4 2026
          </div>
          <h2 className="v4urau-display v4urau-h2-xl" style={{ marginBottom: 24 }}>
            De <span className="v4urau-italic" style={{ color: c.blueTint }}>Partners</span>.
          </h2>
          <p style={{ fontSize: 'clamp(16px, 1.5vw, 18px)', lineHeight: 1.6, color: c.bone + 'CC' }}>
            Winkels, webshops, voedingsconsulenten en studio&apos;s die mee-bouwen aan het weefsel. Eén netwerk dat de community bereikt — en mee-deelt in de groei.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {partnerRoles.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.role}
                style={{
                  background: 'transparent',
                  border: `1px solid rgba(244,241,234,0.18)`,
                  borderRadius: 18,
                  padding: 32,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 20,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: c.blue,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={22} color={c.surface} strokeWidth={1.7} />
                </div>
                <div className="v4urau-display" style={{ fontSize: 32 }}>{r.role}</div>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: c.bone + 'BB', flex: 1 }}>{r.desc}</p>
                <a
                  href="#"
                  className="v4urau-link"
                  style={{ color: c.blueTint, display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14 }}
                >
                  {r.cta} <ArrowRight size={14} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
