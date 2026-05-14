import React from 'react';
import { c } from '../_lib/tokens';
import { roadmap } from '../_lib/data';

export function Roadmap() {
  return (
    <section id="roadmap" style={{ background: c.boneDeep, padding: '120px 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 80, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue, marginBottom: 16 }}>
              HET OVERZICHT · DE TIJDLIJN
            </div>
            <h2 className="v4urau-display" style={{ fontSize: 64 }}>De Reis Vooruit.</h2>
          </div>
          <p style={{ maxWidth: 360, color: c.warm, fontSize: 16, lineHeight: 1.55 }}>
            Hoe het platform groeit. Geen vapor-roadmap — elke fase wordt publiek opgebouwd, met de community.
          </p>
        </div>

        <div style={{ position: 'relative' }}>
          <div
            style={{
              position: 'absolute',
              top: 22,
              left: 0,
              right: 0,
              height: 2,
              background: `repeating-linear-gradient(to right, ${c.borderStrong}, ${c.borderStrong} 6px, transparent 6px, transparent 12px)`,
            }}
            className="v4urau-hide-mobile"
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 28, position: 'relative' }}>
            {roadmap.map((r) => (
              <div key={r.phase} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    background: r.status === 'live' ? c.blue : c.surface,
                    border: `2px solid ${r.status === 'live' ? c.blue : c.borderStrong}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: r.status === 'live' ? c.surface : c.ink,
                    fontFamily: 'var(--font-display), serif',
                    fontSize: 20,
                    boxShadow: r.status === 'live' ? `0 0 0 8px ${c.blueTint}` : 'none',
                  }}
                >
                  {r.phase}
                </div>
                <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: r.status === 'live' ? c.blue : c.sec }}>
                  {r.label.toUpperCase()}
                </div>
                <div style={{ fontSize: 19, fontWeight: 500, lineHeight: 1.3 }}>{r.title}</div>
                <p style={{ fontSize: 14, color: c.warm, lineHeight: 1.55 }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
