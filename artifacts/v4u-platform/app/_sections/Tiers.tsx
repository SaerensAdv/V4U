import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { c, BEVESTIGING_URL } from '../_lib/tokens';
import { tiers } from '../_lib/data';

export function Tiers() {
  return (
    <section id="word-lid" className="v4urau-section">
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(48px, 6vw, 72px)' }}>
          <div className="v4urau-eyebrow" style={{ marginBottom: 16 }}>03 / Word lid</div>
          <h2 className="v4urau-display v4urau-h2-xl" style={{ marginBottom: 20 }}>
            Drie manieren om <span className="v4urau-italic" style={{ color: c.blue }}>in te stappen</span>.
          </h2>
          <p style={{ fontSize: 'clamp(15px, 1.4vw, 17px)', color: c.warm, maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
            Of je nu enkel wil meekijken of mee-bouwen — er is een tier die past. Cashback-multiplier loopt mee.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {tiers.map((t) => (
            <div
              key={t.name}
              className={t.featured ? 'v4urau-tier-featured' : ''}
              style={{
                background: t.featured ? c.ink : c.surface,
                color: t.featured ? c.bone : c.ink,
                border: `1px solid ${t.featured ? c.ink : c.borderStrong}`,
                borderRadius: 22,
                padding: 'clamp(28px, 3vw, 40px) clamp(24px, 3vw, 32px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
                position: 'relative',
              }}
            >
              {t.featured && (
                <div
                  style={{
                    position: 'absolute',
                    top: -12,
                    left: 32,
                    background: c.blue,
                    color: c.surface,
                    padding: '4px 12px',
                    borderRadius: 999,
                    fontSize: 11,
                    letterSpacing: '0.12em',
                  }}
                  className="v4urau-mono"
                >
                  MEEST GEKOZEN
                </div>
              )}
              <div>
                <div
                  className="v4urau-mono"
                  style={{ fontSize: 11, letterSpacing: '0.18em', color: t.featured ? c.blueTint : c.blue, marginBottom: 12 }}
                >
                  {t.tagline.toUpperCase()}
                </div>
                <div className="v4urau-display" style={{ fontSize: 'clamp(28px, 3vw, 36px)', marginBottom: 12 }}>{t.name}</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                  <span className="v4urau-display" style={{ fontSize: 'clamp(40px, 5vw, 56px)', fontVariantNumeric: 'tabular-nums' }}>{t.price}</span>
                  <span style={{ fontSize: 14, opacity: 0.6 }}>{t.period}</span>
                </div>
              </div>
              <div className="v4urau-divider" style={{ background: t.featured ? 'rgba(244,241,234,0.18)' : c.border }} />
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                {t.features.map((f) => (
                  <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14 }}>
                    <Check size={16} color={t.featured ? c.blueTint : c.blue} style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={BEVESTIGING_URL}
                className={t.featured ? 'v4urau-btn v4urau-btn-primary' : 'v4urau-btn v4urau-btn-ghost'}
                style={{ justifyContent: 'center' }}
              >
                {t.featured ? 'Word Member' : `Kies ${t.name}`} <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 48, textAlign: 'center', fontSize: 13, color: c.warm }}>
          Alle tiers maandelijks opzegbaar · Eerste maand 7-dagen geld terug · Cashback start vanaf eerste aankoop
        </div>
      </div>
    </section>
  );
}
