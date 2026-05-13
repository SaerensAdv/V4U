import { ArrowRight } from "lucide-react";

const c = {
  ink: '#0A1838',
  bone: '#EEF3FF',
  surface: '#FFFFFF',
  blue: '#2E5BE6',
  blueDeep: '#1E47C7',
  border: 'rgba(46, 91, 230, 0.12)',
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
.v4unav { font-family: 'Inter', system-ui, sans-serif; color: ${c.ink}; -webkit-font-smoothing: antialiased; }
.v4unav-mono { font-family: 'JetBrains Mono', monospace; }
.v4unav-link { color: ${c.ink}; text-decoration: none; position: relative; font-size: 14px; }
.v4unav-link::after { content: ''; position: absolute; left: 0; bottom: -2px; width: 0; height: 1px; background: currentColor; transition: width 0.3s cubic-bezier(0.22,1,0.36,1); }
.v4unav-link:hover::after { width: 100%; }
.v4unav-btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 18px; border-radius: 999px; font-weight: 500; font-size: 13px; background: ${c.blue}; color: ${c.surface}; text-decoration: none; transition: background 0.2s, transform 0.2s; border: 0; cursor: pointer; }
.v4unav-btn:hover { background: ${c.blueDeep}; transform: translateY(-1px); }
.v4unav-aurora { position: absolute; inset: 0; z-index: 0; pointer-events: none; background:
  radial-gradient(ellipse 70% 40% at 15% 8%, rgba(168, 192, 255, 0.55), transparent 65%),
  radial-gradient(ellipse 60% 45% at 85% 22%, rgba(107, 91, 217, 0.30), transparent 60%);
  filter: blur(1px); }
@media (max-width: 760px) { .v4unav-hide-mobile { display: none !important; } }
`;

const navLinks = ['Lifestyle Coaching', 'Shop', 'Members/Affiliates', 'Partners', 'Events', 'Tools & Extra'];

export function Current() {
  return (
    <div className="v4unav" style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #EEF3FF 0%, #DDE7FF 30%, #C9DBFF 60%, #DDE7FF 100%)', position: 'relative' }}>
      <style dangerouslySetInnerHTML={{ __html: FONTS }} />
      <div className="v4unav-aurora" />
      <nav style={{
        position: 'sticky', top: 0, zIndex: 50, background: c.bone + 'EE', backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${c.border}`, position: 'relative'
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '18px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: c.ink }} aria-label="V4U — V for Unity">
            <img src="/__mockup/v4u-logo.png" alt="V4U" style={{ height: 32, width: 'auto', display: 'block' }} />
            <span className="v4unav-mono v4unav-hide-mobile" style={{ fontSize: 10, letterSpacing: '0.2em', color: c.blue }}>V FOR UNITY · VFORUNITY.BE</span>
          </a>
          <div className="v4unav-hide-mobile" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
            {navLinks.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="v4unav-link">{l}</a>
            ))}
            <a href="/v4u-bevestiging/" className="v4unav-btn">
              Word lid <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </nav>
      <div style={{ position: 'relative', padding: '120px 32px', textAlign: 'center', color: '#3A4768', fontSize: 13, fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.18em' }}>
        ↑ NAVBAR — sticky boven aurora-achtergrond
      </div>
    </div>
  );
}
