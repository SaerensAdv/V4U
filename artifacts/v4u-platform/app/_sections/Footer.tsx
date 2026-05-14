import React from 'react';
import { c } from '../_lib/tokens';
import { footerCols } from '../_lib/data';

export function Footer() {
  return (
    <footer className="v4urau-footer" style={{ background: c.inkDeep, color: c.bone }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div className="v4urau-footer-grid">
          <div className="v4urau-footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <img
                src="/v4u-logo.png"
                alt="V4U"
                style={{ height: 28, width: 'auto', display: 'block', filter: 'invert(1) brightness(2)' }}
              />
            </div>
            <p className="v4urau-footer-tagline" style={{ color: c.bone + '99' }}>
              Een lifestyle-platform voor wie de cyclus wil doorbreken. Coaching, shop, members/affiliates, partners en events op één plek.
            </p>
          </div>
          {footerCols.map((col) => (
            <div key={col.title} className="v4urau-footer-col">
              <div className="v4urau-mono v4urau-footer-coltitle" style={{ color: c.secMuted }}>
                {col.title.toUpperCase()}
              </div>
              <ul className="v4urau-footer-list">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href ? (
                      <a href={l.href} className="v4urau-footer-link" style={{ color: c.bone + 'CC' }}>
                        {l.label}
                      </a>
                    ) : (
                      <span className="v4urau-footer-link" style={{ color: c.bone + '99' }}>
                        {l.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="v4urau-footer-base" style={{ borderTop: `1px solid rgba(244,241,234,0.1)`, color: c.bone + '88' }}>
          <span>© 2026 V for Unity · vforunity.be · Alle rechten voorbehouden</span>
          <span className="v4urau-mono v4urau-footer-motto" style={{ letterSpacing: '0.15em' }}>VERWEVEN · STABIEL · SAMEN</span>
          <a
            href="https://saerensadvertising.com"
            target="_blank"
            rel="noopener noreferrer"
            className="v4urau-footer-credit"
            aria-label="Website door Saerens Advertising"
            title="Website by Saerens Advertising"
          >
            <span className="v4urau-mono v4urau-footer-credit-label">Website by</span>
            <img
              src="/saerens-advertising-logo.webp"
              alt="Saerens Advertising"
              loading="lazy"
              decoding="async"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
