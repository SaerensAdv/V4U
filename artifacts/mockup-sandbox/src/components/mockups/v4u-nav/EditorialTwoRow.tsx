import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const c = {
  ink: '#0A1838',
  bone: '#EEF3FF',
  surface: '#FFFFFF',
  blue: '#2E5BE6',
  blueDeep: '#1E47C7',
  blueTint: '#A8C0FF',
  warm: '#3A4768',
  border: 'rgba(46, 91, 230, 0.12)',
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
.v4unavB { font-family: 'Inter', system-ui, sans-serif; color: ${c.ink}; -webkit-font-smoothing: antialiased; }
.v4unavB-mono { font-family: 'JetBrains Mono', monospace; }
.v4unavB-serif { font-family: 'Instrument Serif', serif; font-style: italic; }

.v4unavB-utility { background: ${c.ink}; color: ${c.bone}; overflow: hidden; border-bottom: 1px solid rgba(255,255,255,0.06); }
.v4unavB-utility-inner { display: flex; gap: 3rem; white-space: nowrap; padding: 9px 0; animation: v4unavB-scroll 60s linear infinite; }
.v4unavB-utility-item { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; letter-spacing: 0.22em; text-transform: uppercase; color: ${c.bone}; opacity: 0.85; display: inline-flex; align-items: center; gap: 3rem; }
.v4unavB-utility-item span.dot { color: ${c.blueTint}; }
@keyframes v4unavB-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }

.v4unavB-row { background: rgba(238, 243, 255, 0.88); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom: 1px solid ${c.border}; }
.v4unavB-grid { max-width: 1280px; margin: 0 auto; padding: 14px 32px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 24px; }
.v4unavB-side { display: flex; gap: 26px; align-items: center; }
.v4unavB-side-left { justify-content: flex-end; }
.v4unavB-side-right { justify-content: flex-start; }
.v4unavB-link { color: ${c.ink}; text-decoration: none; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; position: relative; padding: 4px 0; transition: color 0.2s; }
.v4unavB-link::after { content: ''; position: absolute; left: 0; bottom: 0; width: 0; height: 1px; background: ${c.blue}; transition: width 0.3s cubic-bezier(0.22,1,0.36,1); }
.v4unavB-link:hover { color: ${c.blue}; }
.v4unavB-link:hover::after { width: 100%; }

.v4unavB-mast { display: flex; flex-direction: column; align-items: center; gap: 2px; text-decoration: none; color: ${c.ink}; }
.v4unavB-mast img { height: 38px; width: auto; display: block; }
.v4unavB-mast-tag { font-family: 'JetBrains Mono', monospace; font-size: 9px; letter-spacing: 0.32em; color: ${c.blue}; text-transform: uppercase; }

.v4unavB-cta-strip { background: ${c.surface}; border-bottom: 1px solid ${c.border}; }
.v4unavB-cta-inner { max-width: 1280px; margin: 0 auto; padding: 8px 32px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.v4unavB-cta-meta { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; letter-spacing: 0.2em; color: ${c.warm}; text-transform: uppercase; }
.v4unavB-cta-meta b { color: ${c.blue}; font-weight: 500; }
.v4unavB-btn { display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 999px; font-weight: 500; font-size: 12px; background: ${c.blue}; color: ${c.surface}; text-decoration: none; transition: background 0.2s, transform 0.2s; border: 0; cursor: pointer; font-family: 'Inter', sans-serif; }
.v4unavB-btn:hover { background: ${c.blueDeep}; transform: translateY(-1px); }

.v4unavB-burger { display: none; background: transparent; border: 1px solid ${c.border}; border-radius: 10px; padding: 8px; color: ${c.ink}; cursor: pointer; }
.v4unavB-mobile-row { display: none; }
.v4unavB-mobile-panel { display: none; }

@media (max-width: 880px) {
  .v4unavB-grid { display: none; }
  .v4unavB-cta-strip { display: none; }
  .v4unavB-mobile-row { display: flex; max-width: 1280px; margin: 0 auto; padding: 14px 20px; align-items: center; justify-content: space-between; }
  .v4unavB-burger { display: inline-flex; align-items: center; justify-content: center; }
  .v4unavB-mobile-panel.open { display: block; background: ${c.bone}; border-top: 1px solid ${c.border}; padding: 12px 20px 20px; }
  .v4unavB-mobile-panel.open .v4unavB-link { display: block; padding: 12px 0; font-size: 12px; border-bottom: 1px solid ${c.border}; }
  .v4unavB-mobile-panel.open .v4unavB-btn { margin-top: 16px; width: 100%; justify-content: center; padding: 12px 16px; font-size: 13px; }
}
`;

const navLinks = ['Lifestyle Coaching', 'Shop', 'Members/Affiliates', 'Partners', 'Events', 'Tools & Extra'];
const left = navLinks.slice(0, 3);
const right = navLinks.slice(3);

const utilityItems = [
  'EDITIE 01',
  'MEI 2026',
  'IN OPBOUW',
  'VFORUNITY.BE',
  'ANTWERPEN BE',
  '6 PIJLERS · 1 LIDMAATSCHAP',
  'V · 4 · UNITY',
];

export function EditorialTwoRow() {
  const [open, setOpen] = useState(false);

  const utilityStrip = (
    <span className="v4unavB-utility-item">
      {utilityItems.map((it, i) => (
        <span key={i} style={{ display: 'inline-flex', gap: '3rem', alignItems: 'center' }}>
          {it}
          <span className="dot">·</span>
        </span>
      ))}
    </span>
  );

  return (
    <div
      className="v4unavB"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #EEF3FF 0%, #DDE7FF 30%, #C9DBFF 60%, #DDE7FF 100%)',
        position: 'relative',
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: FONTS }} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse 70% 40% at 15% 8%, rgba(168, 192, 255, 0.55), transparent 65%), radial-gradient(ellipse 60% 45% at 85% 22%, rgba(107, 91, 217, 0.30), transparent 60%), radial-gradient(ellipse 80% 50% at 50% 70%, rgba(46, 91, 230, 0.18), transparent 65%)',
          filter: 'blur(1px)',
        }}
      />

      <div style={{ position: 'sticky', top: 0, zIndex: 50 }}>
        {/* Utility marquee strip */}
        <div className="v4unavB-utility" aria-hidden="true">
          <div className="v4unavB-utility-inner">
            {utilityStrip}
            {utilityStrip}
          </div>
        </div>

        {/* Main editorial nav (desktop) */}
        <div className="v4unavB-row">
          <div className="v4unavB-grid">
            <div className="v4unavB-side v4unavB-side-left">
              {left.map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="v4unavB-link">{l}</a>
              ))}
            </div>

            <a href="#" className="v4unavB-mast" aria-label="V4U — V for Unity">
              <img src="/__mockup/v4u-logo.png" alt="V4U" />
              <span className="v4unavB-mast-tag">V · 4 · Unity</span>
            </a>

            <div className="v4unavB-side v4unavB-side-right">
              {right.map((l) => (
                <a key={l} href={`#${l.toLowerCase()}`} className="v4unavB-link">{l}</a>
              ))}
            </div>
          </div>

          {/* Mobile row */}
          <div className="v4unavB-mobile-row">
            <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
              <img src="/__mockup/v4u-logo.png" alt="V4U" style={{ height: 28, width: 'auto' }} />
            </a>
            <button
              type="button"
              className="v4unavB-burger"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
          <div className={`v4unavB-mobile-panel ${open ? 'open' : ''}`}>
            {navLinks.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="v4unavB-link">{l}</a>
            ))}
            <a href="/v4u-bevestiging/" className="v4unavB-btn">
              Word lid <ArrowRight size={14} />
            </a>
          </div>
        </div>

        {/* Third strip: editorial CTA bar */}
        <div className="v4unavB-cta-strip">
          <div className="v4unavB-cta-inner">
            <span className="v4unavB-cta-meta">
              <b>NU LIVE</b> &nbsp;·&nbsp; Lifestyle Coaching &nbsp;·&nbsp; Shop Q3 2026 &nbsp;·&nbsp; Events 2027
            </span>
            <a href="/v4u-bevestiging/" className="v4unavB-btn">
              Word lid <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Empty aurora to demonstrate sticky */}
      <div
        style={{
          position: 'relative',
          padding: '120px 32px',
          textAlign: 'center',
          color: c.warm,
          fontSize: 12,
          fontFamily: 'JetBrains Mono, monospace',
          letterSpacing: '0.18em',
        }}
      >
        ↑ EDITORIAL MASTHEAD — UTILITY · MAIN · CTA STRIP
      </div>
    </div>
  );
}
