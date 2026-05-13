import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Brain, ShoppingBag, Users, Handshake, Calendar, Compass, Menu } from "lucide-react";

const c = {
  ink: '#0A1838',
  bone: '#EEF3FF',
  surface: '#FFFFFF',
  blue: '#2E5BE6',
  blueDeep: '#1E47C7',
  blueTint: '#A8C0FF',
  warm: '#3A4768',
  border: 'rgba(46, 91, 230, 0.12)',
  borderStrong: 'rgba(46, 91, 230, 0.22)',
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
.v4unavA { font-family: 'Inter', system-ui, sans-serif; color: ${c.ink}; -webkit-font-smoothing: antialiased; }
.v4unavA-display { font-family: 'Instrument Serif', serif; font-weight: 400; letter-spacing: -0.01em; }
.v4unavA-mono { font-family: 'JetBrains Mono', monospace; }
.v4unavA-link { color: ${c.ink}; text-decoration: none; position: relative; font-size: 14px; display: inline-flex; align-items: center; gap: 6px; cursor: pointer; background: transparent; border: 0; padding: 0; font-family: inherit; }
.v4unavA-link::after { content: ''; position: absolute; left: 0; bottom: -4px; width: 0; height: 1px; background: currentColor; transition: width 0.3s cubic-bezier(0.22,1,0.36,1); }
.v4unavA-link:hover::after { width: 100%; }
.v4unavA-trigger[data-open="true"]::after { width: 100%; }
.v4unavA-caret { transition: transform 0.25s cubic-bezier(0.22,1,0.36,1); }
.v4unavA-trigger[data-open="true"] .v4unavA-caret { transform: rotate(180deg); }
.v4unavA-btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border-radius: 999px; font-weight: 500; font-size: 13px; background: ${c.blue}; color: ${c.surface}; text-decoration: none; transition: background 0.2s, transform 0.2s; border: 0; cursor: pointer; }
.v4unavA-btn:hover { background: ${c.blueDeep}; transform: translateY(-1px); }
.v4unavA-aurora { position: absolute; inset: 0; z-index: 0; pointer-events: none; background:
  radial-gradient(ellipse 70% 40% at 15% 8%, rgba(168, 192, 255, 0.55), transparent 65%),
  radial-gradient(ellipse 60% 45% at 85% 22%, rgba(107, 91, 217, 0.30), transparent 60%),
  radial-gradient(ellipse 80% 50% at 50% 70%, rgba(46, 91, 230, 0.18), transparent 65%);
  filter: blur(1px); }
.v4unavA-panel { position: absolute; left: 32px; right: 32px; top: calc(100% + 1px); max-width: 1216px; margin: 0 auto; background: ${c.surface}; border: 1px solid ${c.border}; border-radius: 18px; box-shadow: 0 24px 60px -24px rgba(11, 26, 46, 0.25), 0 0 0 1px rgba(46,91,230,0.04); padding: 28px; z-index: 60; opacity: 0; transform: translateY(-6px); pointer-events: none; transition: opacity 0.2s ease, transform 0.25s cubic-bezier(0.22,1,0.36,1); }
.v4unavA-panel[data-open="true"] { opacity: 1; transform: translateY(0); pointer-events: auto; }
.v4unavA-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.v4unavA-card { display: flex; flex-direction: column; gap: 10px; padding: 18px; border-radius: 14px; border: 1px solid ${c.border}; background: ${c.surface}; text-decoration: none; color: ${c.ink}; transition: border-color 0.2s, transform 0.25s cubic-bezier(0.22,1,0.36,1), background 0.2s; cursor: pointer; }
.v4unavA-card:hover { border-color: ${c.borderStrong}; background: ${c.bone}; transform: translateY(-2px); }
.v4unavA-iconbox { width: 38px; height: 38px; border-radius: 10px; background: ${c.ink}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.v4unavA-pip { display: inline-flex; align-items: center; gap: 6px; font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.14em; padding: 3px 8px; border-radius: 999px; border: 1px solid ${c.border}; color: ${c.warm}; }
.v4unavA-pip[data-live="true"] { color: ${c.blue}; border-color: rgba(46,91,230,0.25); }
.v4unavA-pip-dot { width: 5px; height: 5px; border-radius: 999px; background: currentColor; }
.v4unavA-mobile-btn { display: none; background: transparent; border: 1px solid ${c.border}; border-radius: 10px; padding: 8px; cursor: pointer; color: ${c.ink}; }
@media (max-width: 880px) {
  .v4unavA-hide-mobile { display: none !important; }
  .v4unavA-mobile-btn { display: inline-flex; }
  .v4unavA-panel { left: 16px; right: 16px; padding: 18px; }
  .v4unavA-grid { grid-template-columns: 1fr; }
}
`;

const pillars = [
  { icon: Brain, title: 'Lifestyle Coaching', desc: 'Mentaal, fysiek, voeding, slaap, sport.', tag: 'Live', live: true },
  { icon: ShoppingBag, title: 'Shop', desc: 'Supplementen, sport- en wellness — geselecteerd.', tag: 'Q3 2026', live: false },
  { icon: Users, title: 'Members/Affiliates', desc: 'Eén lidmaatschap, cashback en ambassador-programma.', tag: 'Q4 2026', live: false },
  { icon: Handshake, title: 'Partners', desc: 'Winkels, consulenten en studio\'s in het netwerk.', tag: '2027', live: false },
  { icon: Calendar, title: 'Events', desc: 'Seminars, retreats en eigen catering-tak.', tag: '2027', live: false },
  { icon: Compass, title: 'Tools & Extra', desc: 'App, podcast en community-platform.', tag: 'Soon', live: false },
];

export function MegaMenu() {
  const [open, setOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="v4unavA" style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #EEF3FF 0%, #DDE7FF 30%, #C9DBFF 60%, #DDE7FF 100%)', position: 'relative' }}>
      <style dangerouslySetInnerHTML={{ __html: FONTS }} />
      <div className="v4unavA-aurora" />
      <nav
        style={{
          position: 'sticky', top: 0, zIndex: 50, background: c.bone + 'EE', backdropFilter: 'blur(10px)',
          borderBottom: `1px solid ${c.border}`,
        }}
        onMouseLeave={() => setOpen(false)}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '18px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: c.ink }} aria-label="V4U — V for Unity">
            <img src="/__mockup/v4u-logo.png" alt="V4U" style={{ height: 32, width: 'auto', display: 'block' }} />
            <span className="v4unavA-mono v4unavA-hide-mobile" style={{ fontSize: 10, letterSpacing: '0.2em', color: c.blue }}>V FOR UNITY · VFORUNITY.BE</span>
          </a>

          <div className="v4unavA-hide-mobile" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
            <button
              type="button"
              className="v4unavA-link v4unavA-trigger"
              data-open={open}
              aria-expanded={open}
              aria-haspopup="true"
              onMouseEnter={() => setOpen(true)}
              onClick={() => setOpen((v) => !v)}
            >
              Platform <ChevronDown size={14} className="v4unavA-caret" />
            </button>
            <a href="#manifest" className="v4unavA-link" onMouseEnter={() => setOpen(false)}>Manifest</a>
            <a href="#founder" className="v4unavA-link" onMouseEnter={() => setOpen(false)}>Founder</a>
            <a href="/v4u-bevestiging/" className="v4unavA-btn" onMouseEnter={() => setOpen(false)}>
              Word lid <ArrowRight size={14} />
            </a>
          </div>

          <button
            type="button"
            className="v4unavA-mobile-btn"
            aria-label="Open menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <Menu size={18} />
          </button>
        </div>

        {/* Mega panel */}
        <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto' }}>
          <div
            className="v4unavA-panel"
            data-open={open}
            role="region"
            aria-label="Platform pijlers"
            onMouseEnter={() => setOpen(true)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18, gap: 16, flexWrap: 'wrap' }}>
              <div>
                <div className="v4unavA-mono" style={{ fontSize: 10, letterSpacing: '0.2em', color: c.blue, marginBottom: 4 }}>HET ECOSYSTEEM · 6 PIJLERS</div>
                <div className="v4unavA-display" style={{ fontSize: 22, color: c.ink }}>Eén lidmaatschap, <span style={{ fontStyle: 'italic', color: c.blue }}>zes pijlers</span> die elkaar dragen.</div>
              </div>
              <a href="#platform" className="v4unavA-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.warm, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                BEKIJK ALLES <ArrowUpRight size={12} />
              </a>
            </div>
            <div className="v4unavA-grid">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <a key={p.title} href={`#${p.title.toLowerCase()}`} className="v4unavA-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                      <div className="v4unavA-iconbox">
                        <Icon size={18} color={c.bone} strokeWidth={1.6} />
                      </div>
                      <span className="v4unavA-pip" data-live={p.live}>
                        <span className="v4unavA-pip-dot" />
                        {p.tag.toUpperCase()}
                      </span>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 500, color: c.ink }}>{p.title}</div>
                    <div style={{ fontSize: 13, lineHeight: 1.45, color: c.warm }}>{p.desc}</div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div style={{ borderTop: `1px solid ${c.border}`, background: c.surface, padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="v4unavA-mono" style={{ fontSize: 10, letterSpacing: '0.2em', color: c.blue }}>PLATFORM</div>
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <a key={p.title} href={`#${p.title.toLowerCase()}`} style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: c.ink, fontSize: 14 }}>
                  <Icon size={16} color={c.blue} strokeWidth={1.8} />
                  <span style={{ flex: 1 }}>{p.title}</span>
                  <span className="v4unavA-pip" data-live={p.live}>{p.tag.toUpperCase()}</span>
                </a>
              );
            })}
            <div style={{ height: 1, background: c.border, margin: '4px 0' }} />
            <a href="#manifest" style={{ color: c.ink, textDecoration: 'none', fontSize: 14 }}>Manifest</a>
            <a href="#founder" style={{ color: c.ink, textDecoration: 'none', fontSize: 14 }}>Founder</a>
            <a href="/v4u-bevestiging/" className="v4unavA-btn" style={{ alignSelf: 'flex-start', marginTop: 4 }}>
              Word lid <ArrowRight size={14} />
            </a>
          </div>
        )}
      </nav>

      <div style={{ position: 'relative', padding: '120px 32px', textAlign: 'center', color: c.warm, fontSize: 12, fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.18em' }}>
        ↑ NAVBAR — Platform mega-menu (open by default)
      </div>
    </div>
  );
}
