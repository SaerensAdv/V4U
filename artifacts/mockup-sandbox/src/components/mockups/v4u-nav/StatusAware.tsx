import { ArrowRight, Menu } from "lucide-react";
import { useState } from "react";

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
.v4unavC { font-family: 'Inter', system-ui, sans-serif; color: ${c.ink}; -webkit-font-smoothing: antialiased; }
.v4unavC-mono { font-family: 'JetBrains Mono', monospace; }
.v4unavC-aurora { position: absolute; inset: 0; z-index: 0; pointer-events: none; background:
  radial-gradient(ellipse 70% 40% at 15% 8%, rgba(168, 192, 255, 0.55), transparent 65%),
  radial-gradient(ellipse 60% 45% at 85% 22%, rgba(107, 91, 217, 0.30), transparent 60%);
  filter: blur(1px); }

.v4unavC-link { display: flex; flex-direction: column; align-items: flex-start; gap: 3px; padding: 0 16px; text-decoration: none; color: ${c.ink}; position: relative; min-width: 0; }
.v4unavC-link + .v4unavC-link { border-left: 1px solid ${c.border}; }
.v4unavC-title { font-size: 14px; font-weight: 500; line-height: 1.1; display: inline-flex; align-items: center; gap: 7px; position: relative; }
.v4unavC-title::after { content: ''; position: absolute; left: 0; bottom: -2px; width: 0; height: 1px; background: currentColor; transition: width 0.3s cubic-bezier(0.22,1,0.36,1); }
.v4unavC-link:hover .v4unavC-title::after { width: 100%; }
.v4unavC-status { font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.15em; color: ${c.warm}; text-transform: uppercase; transition: color 0.2s; }
.v4unavC-status-live { color: ${c.blue}; }
.v4unavC-link:hover .v4unavC-status { color: ${c.ink}; }
.v4unavC-link:hover .v4unavC-status-live { color: ${c.blueDeep}; }

.v4unavC-dot { width: 6px; height: 6px; border-radius: 999px; background: ${c.blue}; display: inline-block; box-shadow: 0 0 0 0 rgba(46,91,230,0.6); animation: v4unavC-pulse 1.8s cubic-bezier(0.22,1,0.36,1) infinite; }
@keyframes v4unavC-pulse {
  0% { box-shadow: 0 0 0 0 rgba(46,91,230,0.55); }
  70% { box-shadow: 0 0 0 8px rgba(46,91,230,0); }
  100% { box-shadow: 0 0 0 0 rgba(46,91,230,0); }
}

.v4unavC-btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border-radius: 999px; font-weight: 500; font-size: 13px; background: ${c.blue}; color: ${c.surface}; text-decoration: none; transition: background 0.2s, transform 0.2s; border: 0; cursor: pointer; }
.v4unavC-btn:hover { background: ${c.blueDeep}; transform: translateY(-1px); }

.v4unavC-burger { display: none; background: transparent; border: 1px solid ${c.border}; border-radius: 10px; padding: 8px; color: ${c.ink}; cursor: pointer; }

.v4unavC-mobile { display: none; }

@media (max-width: 960px) {
  .v4unavC-desktop { display: none !important; }
  .v4unavC-burger { display: inline-flex; }
  .v4unavC-mobile.open { display: block; }
}
@media (max-width: 520px) {
  .v4unavC-wordmark { display: none; }
}
`;

type Pillar = { label: string; status: string; live?: boolean };
const pillars: Pillar[] = [
  { label: 'Lifestyle Coaching', status: 'Live', live: true },
  { label: 'Shop', status: 'Q3 2026' },
  { label: 'Members/Affiliates', status: 'Q4 2026' },
  { label: 'Partners', status: '2027' },
  { label: 'Events', status: '2027' },
  { label: 'Tools & Extra', status: 'Soon' },
];

export function StatusAware() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="v4unavC"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #EEF3FF 0%, #DDE7FF 30%, #C9DBFF 60%, #DDE7FF 100%)',
        position: 'relative',
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: FONTS }} />
      <div className="v4unavC-aurora" />

      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: c.bone + 'EE',
          backdropFilter: 'blur(10px)',
          borderBottom: `1px solid ${c.border}`,
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            padding: '12px 32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: 68,
            gap: 24,
          }}
        >
          <a
            href="#"
            style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: c.ink, flexShrink: 0 }}
            aria-label="V4U — V for Unity"
          >
            <img src="/__mockup/v4u-logo.png" alt="V4U" style={{ height: 32, width: 'auto', display: 'block' }} />
            <span
              className="v4unavC-mono v4unavC-wordmark"
              style={{ fontSize: 10, letterSpacing: '0.2em', color: c.blue }}
            >
              V FOR UNITY · VFORUNITY.BE
            </span>
          </a>

          <div className="v4unavC-desktop" style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
            {pillars.map((p) => (
              <a key={p.label} href={`#${p.label.toLowerCase()}`} className="v4unavC-link">
                <span className="v4unavC-title">
                  {p.live && <span className="v4unavC-dot" aria-hidden="true" />}
                  {p.label}
                </span>
                <span className={`v4unavC-status ${p.live ? 'v4unavC-status-live' : ''}`}>{p.status}</span>
              </a>
            ))}
          </div>

          <div className="v4unavC-desktop" style={{ flexShrink: 0 }}>
            <a href="/v4u-bevestiging/" className="v4unavC-btn">
              Word lid <ArrowRight size={14} />
            </a>
          </div>

          <button
            className="v4unavC-burger"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <Menu size={20} />
          </button>
        </div>

        <div
          className={`v4unavC-mobile ${open ? 'open' : ''}`}
          style={{
            borderTop: `1px solid ${c.border}`,
            background: c.bone + 'F4',
            padding: '12px 24px 18px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {pillars.map((p) => (
              <a
                key={p.label}
                href={`#${p.label.toLowerCase()}`}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 4px',
                  borderBottom: `1px solid ${c.border}`,
                  textDecoration: 'none',
                  color: c.ink,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 500 }}>
                  {p.live && <span className="v4unavC-dot" aria-hidden="true" />}
                  {p.label}
                </span>
                <span
                  className="v4unavC-mono"
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.15em',
                    color: p.live ? c.blue : c.warm,
                    textTransform: 'uppercase',
                  }}
                >
                  {p.status}
                </span>
              </a>
            ))}
            <a href="/v4u-bevestiging/" className="v4unavC-btn" style={{ marginTop: 16, alignSelf: 'flex-start' }}>
              Word lid <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </nav>

      <div
        style={{
          position: 'relative',
          padding: '120px 32px',
          textAlign: 'center',
          color: c.warm,
          fontSize: 13,
          fontFamily: 'JetBrains Mono, monospace',
          letterSpacing: '0.18em',
        }}
      >
        ↑ NAVBAR — STATUS-AWARE LINKS · STICKY BOVEN AURORA
      </div>
    </div>
  );
}
