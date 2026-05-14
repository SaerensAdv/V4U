import React from 'react';
import { c } from '../_lib/tokens';
import { footerCols } from '../_lib/data';

export function Footer() {
  return (
    <footer style={{ background: c.inkDeep, color: c.bone, padding: 'clamp(56px, 8vw, 80px) clamp(20px, 4vw, 32px) 40px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 40, marginBottom: 56 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <img src="/v4u-badge-white.png" alt="" aria-hidden="true" style={{ width: 36, height: 36, display: 'block' }} />
              <img
                src="/v4u-logo.png"
                alt="V4U"
                style={{ height: 28, width: 'auto', display: 'block', filter: 'invert(1) brightness(2)' }}
              />
            </div>
            <p style={{ fontSize: 13, color: c.bone + '99', lineHeight: 1.6 }}>
              Een lifestyle-platform voor wie de cyclus wil doorbreken. Coaching, shop, members/affiliates, partners en events op één plek.
            </p>
          </div>
          {footerCols.map((col) => (
            <div key={col.title}>
              <div
                className="v4urau-mono"
                style={{ fontSize: 11, letterSpacing: '0.18em', color: c.secMuted, marginBottom: 16 }}
              >
                {col.title.toUpperCase()}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" style={{ color: c.bone + 'CC', textDecoration: 'none', fontSize: 14 }}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          style={{
            paddingTop: 32,
            borderTop: `1px solid rgba(244,241,234,0.1)`,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
            fontSize: 12,
            color: c.bone + '88',
          }}
        >
          <span>© 2026 V for Unity · vforunity.be · Alle rechten voorbehouden</span>
          <span className="v4urau-mono" style={{ letterSpacing: '0.15em' }}>VERWEVEN · STABIEL · SAMEN</span>
        </div>
      </div>
    </footer>
  );
}
