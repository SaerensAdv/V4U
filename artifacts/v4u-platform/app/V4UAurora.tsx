'use client';

import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, Check, Plus,
  Brain, Activity, Apple, Moon, Dumbbell, Sparkles,
  ShoppingBag, Calendar, Compass, Mic,
  Leaf, FlaskConical, Wheat, BookOpen, Heart,
  Users, Handshake, Award, MapPin, Utensils,
  CircleDot
} from 'lucide-react';

const c = {
  ink: '#0A1838',
  inkDeep: '#06122A',
  bone: '#EEF3FF',
  boneDeep: '#DCE5FA',
  surface: '#FFFFFF',
  cardBorder: 'rgba(67, 100, 220, 0.18)',
  blue: '#2E5BE6',
  blueDeep: '#1E47C7',
  blueTint: '#A8C0FF',
  sec: '#6E83B8',
  secMuted: '#9FAED1',
  warm: '#3A4768',
  border: 'rgba(46, 91, 230, 0.12)',
  borderStrong: 'rgba(46, 91, 230, 0.25)'
};

const ease = [0.22, 1, 0.36, 1] as const;

const BEVESTIGING_URL = '/v4u-bevestiging/';

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

.v4urau { font-family: 'Inter', system-ui, sans-serif; color: ${c.ink}; background: linear-gradient(180deg, #EEF3FF 0%, #DDE7FF 30%, #C9DBFF 60%, #DDE7FF 100%); -webkit-font-smoothing: antialiased; font-weight: 400; position: relative; }
.v4urau-aurora-bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; background:
  radial-gradient(ellipse 70% 40% at 15% 8%, rgba(168, 192, 255, 0.55), transparent 65%),
  radial-gradient(ellipse 60% 45% at 85% 22%, rgba(107, 91, 217, 0.30), transparent 60%),
  radial-gradient(ellipse 80% 50% at 50% 70%, rgba(46, 91, 230, 0.18), transparent 65%),
  radial-gradient(ellipse 50% 40% at 95% 95%, rgba(0, 200, 255, 0.22), transparent 60%);
  filter: blur(1px); }
.v4urau > section, .v4urau > nav, .v4urau > footer { position: relative; z-index: 1; }
.v4urau-display { font-family: 'Instrument Serif', serif; font-weight: 400; letter-spacing: -0.02em; line-height: 1.04; }
.v4urau-italic { font-family: 'Instrument Serif', serif; font-style: italic; font-weight: 400; }
.v4urau-mono { font-family: 'JetBrains Mono', monospace; }
.v4urau-eyebrow { font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: ${c.blue}; }
.v4urau-pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border: 1px solid ${c.border}; border-radius: 999px; font-size: 12px; background: ${c.surface}; color: ${c.ink}; }
.v4urau-btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 22px; border-radius: 999px; font-weight: 500; font-size: 14px; transition: transform 0.2s ${ease.join(',')}, background 0.2s, color 0.2s, border-color 0.2s; cursor: pointer; border: 0; font-family: 'Inter', sans-serif; text-decoration: none; }
.v4urau-btn-primary { background: ${c.blue}; color: ${c.surface}; }
.v4urau-btn-primary:hover { background: ${c.blueDeep}; transform: translateY(-1px); }
.v4urau-btn-ghost { background: transparent; color: ${c.ink}; border: 1px solid rgba(11, 26, 46, 0.25); }
.v4urau-btn-ghost:hover { background: ${c.ink}; color: ${c.bone}; border-color: ${c.ink}; }
.v4urau-card { background: ${c.surface}; border: 1px solid ${c.cardBorder}; border-radius: 18px; padding: 28px; transition: transform 0.4s ${ease.join(',')}, border-color 0.3s, box-shadow 0.3s; }
.v4urau-card:hover { transform: translateY(-3px); border-color: rgba(42, 95, 191, 0.30); box-shadow: 0 12px 30px -18px rgba(42, 95, 191, 0.35), 0 0 0 4px rgba(215, 226, 242, 0.45); }
.v4urau-divider { height: 1px; background: ${c.border}; width: 100%; }
.v4urau-marquee { overflow: hidden; }
.v4urau-marquee-track { display: inline-flex; gap: 3rem; animation: v4urau-scroll 40s linear infinite; }
@keyframes v4urau-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.v4urau-link { color: ${c.ink}; text-decoration: none; position: relative; }
.v4urau-link::after { content: ''; position: absolute; left: 0; bottom: -2px; width: 0; height: 1px; background: currentColor; transition: width 0.3s ${ease.join(',')}; }
.v4urau-link:hover::after { width: 100%; }
.v4urau-ring { animation: v4urau-spin 60s linear infinite; transform-origin: center; }
@keyframes v4urau-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.v4urau-orbit { animation: v4urau-spin 80s linear infinite reverse; transform-origin: center; }
.v4urau details > summary::-webkit-details-marker { display: none; }

/* ── Editorial two-row nav ── */
.v4urau-ed-utility { background: ${c.ink}; color: ${c.bone}; overflow: hidden; border-bottom: 1px solid rgba(255,255,255,0.06); }
.v4urau-ed-utility-inner { display: flex; gap: 3rem; white-space: nowrap; padding: 9px 0; animation: v4urau-ed-scroll 60s linear infinite; }
.v4urau-ed-utility-item { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; letter-spacing: 0.22em; text-transform: uppercase; color: ${c.bone}; opacity: 0.85; display: inline-flex; align-items: center; gap: 3rem; }
.v4urau-ed-utility-item span.dot { color: ${c.blueTint}; }
@keyframes v4urau-ed-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.v4urau-ed-row { background: rgba(238, 243, 255, 0.88); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom: 1px solid ${c.border}; position: relative; }
.v4urau-ed-grid { max-width: 1280px; margin: 0 auto; padding: 16px 32px 16px 32px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 24px; padding-right: 160px; padding-left: 160px; }
.v4urau-ed-cta-anchor { position: absolute; right: 32px; top: 50%; transform: translateY(-50%); }
.v4urau-ed-side { display: flex; gap: 26px; align-items: center; }
.v4urau-ed-side-left { justify-content: flex-end; }
.v4urau-ed-side-right { justify-content: flex-start; }
.v4urau-ed-link { color: ${c.ink}; text-decoration: none; font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; position: relative; padding: 4px 0; transition: color 0.2s; cursor: pointer; }
.v4urau-ed-link::after { content: ''; position: absolute; left: 0; bottom: 0; width: 0; height: 1px; background: ${c.blue}; transition: width 0.3s cubic-bezier(0.22,1,0.36,1); }
.v4urau-ed-link:hover { color: ${c.blue}; }
.v4urau-ed-link:hover::after { width: 100%; }
.v4urau-ed-link[data-soon="true"] { color: ${c.warm}; cursor: help; }
.v4urau-ed-link[data-soon="true"]:hover { color: ${c.blue}; }
.v4urau-ed-link[data-soon="true"]::before { content: attr(data-tip); position: absolute; left: 50%; top: calc(100% + 12px); transform: translateX(-50%) translateY(-4px); background: ${c.ink}; color: ${c.bone}; font-family: 'JetBrains Mono', monospace; font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; padding: 7px 12px; border-radius: 6px; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity 0.18s, transform 0.18s; z-index: 60; box-shadow: 0 10px 24px -10px rgba(11,26,46,0.45); }
.v4urau-ed-link[data-soon="true"]:hover::before,
.v4urau-ed-link[data-soon="true"]:focus-visible::before { opacity: 1; transform: translateX(-50%) translateY(0); }
.v4urau-ed-link[data-soon="true"]:focus-visible { outline: 2px solid ${c.blue}; outline-offset: 4px; border-radius: 2px; }
.v4urau-ed-mast { display: flex; flex-direction: column; align-items: center; gap: 2px; text-decoration: none; color: ${c.ink}; }
.v4urau-ed-mast img { height: 36px; width: auto; display: block; }
.v4urau-ed-mast-tag { font-family: 'JetBrains Mono', monospace; font-size: 9px; letter-spacing: 0.32em; color: ${c.blue}; text-transform: uppercase; }
@media (max-width: 880px) {
  .v4urau-ed-utility { display: none; }
  .v4urau-ed-grid { display: flex; justify-content: space-between; padding: 14px 20px !important; gap: 12px; }
  .v4urau-ed-side { display: none; }
  .v4urau-ed-cta-anchor { position: static; transform: none; }
  .v4urau-ed-mast img { height: 28px; }
  .v4urau-ed-mast-tag { display: none; }
}

@media (max-width: 760px) {
  .v4urau-hide-mobile { display: none !important; }
}
`;

// ─────────────────────────────────────────────────────
// Ecosystem ring SVG (hero) — azure skin
// ─────────────────────────────────────────────────────
const EcoRing: React.FC = () => {
  const pillars = [
    { label: 'COACHING', icon: Brain },
    { label: 'SHOP', icon: ShoppingBag },
    { label: 'MEMBERS', icon: Users },
    { label: 'PARTNERS', icon: Handshake },
    { label: 'EVENTS', icon: Calendar },
    { label: 'TOOLS', icon: Compass }
  ];
  const R = 158;
  const cx = 220;
  const cy = 220;

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 460, aspectRatio: '1', margin: '0 auto' }}>
      <svg viewBox="0 0 440 440" style={{ width: '100%', height: 'auto', display: 'block' }} preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="v4urau-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor={c.blueTint} stopOpacity="0.7" />
            <stop offset="60%" stopColor={c.blueTint} stopOpacity="0" />
          </radialGradient>
          <pattern id="v4urau-dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.7" fill={c.sec} opacity="0.35" />
          </pattern>
        </defs>

        <rect width="440" height="440" fill="url(#v4urau-dots)" />
        <circle cx={cx} cy={cy} r={195} fill="url(#v4urau-glow)" />

        <g className="v4urau-ring">
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={c.ink} strokeWidth="1" strokeDasharray="2 6" opacity="0.4" />
          <circle cx={cx} cy={cy} r={R - 30} fill="none" stroke={c.sec} strokeWidth="1" opacity="0.35" />
        </g>

        <g className="v4urau-orbit">
          <circle cx={cx + R} cy={cy} r="3" fill={c.blue} />
          <circle cx={cx - R} cy={cy} r="2" fill={c.sec} />
          <circle cx={cx} cy={cy + R} r="2.5" fill={c.ink} />
        </g>

        {/* Center mark — V4U badge logo */}
        <g>
          <circle cx={cx} cy={cy} r="62" fill={c.bone} />
          <image href="/v4u-badge.png" x={cx - 56} y={cy - 56} width="112" height="112" preserveAspectRatio="xMidYMid meet" />
          <text x={cx} y={cy + 80} textAnchor="middle" fill={c.blue} style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8, letterSpacing: '0.3em' }}>VFORUNITY.BE</text>
        </g>
      </svg>

      {/* Floating pillar labels positioned absolutely */}
      {pillars.map((p, i) => {
        const angle = (i / pillars.length) * 2 * Math.PI - Math.PI / 2;
        const x = 50 + (R / 440) * 100 * Math.cos(angle);
        const y = 50 + (R / 440) * 100 * Math.sin(angle);
        const Icon = p.icon;
        return (
          <div
            key={p.label}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              transform: 'translate(-50%, -50%)',
              background: c.surface,
              border: `1px solid ${c.cardBorder}`,
              borderRadius: 999,
              padding: '6px 12px 6px 8px',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 10,
              letterSpacing: '0.18em',
              color: c.ink,
              boxShadow: '0 2px 10px rgba(11, 26, 46, 0.08)'
            }}
          >
            <Icon size={12} color={c.blue} strokeWidth={1.8} />
            {p.label}
          </div>
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────
// Philosophy section (scroll-pinned V · 4 · Unity)
// ─────────────────────────────────────────────────────
const philosophyItems = [
  { k: 'V',     meaning: 'Verweven · Victory · Vigilance · Veritas',  body: 'De vier waarden waar het platform op rust. Eerlijkheid eerst, daarna pas de vorm.', accent: 'Eerlijkheid' },
  { k: '4',     meaning: 'Stabiliteit · Structuur · Discipline · Aarding', body: 'Het cijfer dat in astrologie en tarot voor solide fundament staat. Geen quick fixes — een huis dat blijft staan.', accent: 'fundament' },
  { k: 'Unity', meaning: 'Eendracht · Samen sterker · Tegen inflatie',  body: 'Een netwerk dat samen koopt, samen leert, samen de prijs van gezond leven omlaag drukt.', accent: 'Samen' },
];

const PhilosophySection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sentinelRefs = useRef<Array<HTMLDivElement | null>>([null, null, null]);
  const [active, setActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const reduceMotion = useReducedMotion();
  const pinned = !isMobile && !reduceMotion;

  React.useEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)');
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // IntersectionObserver: 3 tiling sentinels — handles the scroll-position-driven case
  React.useEffect(() => {
    if (!pinned) return;
    const sentinels = sentinelRefs.current.filter((el): el is HTMLDivElement => !!el);
    if (sentinels.length === 0) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = sentinels.indexOf(entry.target as HTMLDivElement);
          if (idx >= 0) setActive(idx);
        });
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
    );
    sentinels.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [pinned]);

  // Wheel-jacking: intercept wheel events while the section is on screen and we
  // haven't reached the last tab yet. This makes the section feel "pinned" and
  // works in any scroll context (including embedded iframes).
  const lastWheelRef = useRef(0);
  React.useEffect(() => {
    if (!pinned) return;
    const THROTTLE = 650;
    const onWheel = (e: WheelEvent) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // The section is "engaged" when its visible area fills most of the viewport
      const visibleTop = Math.max(0, rect.top);
      const visibleBottom = Math.min(vh, rect.bottom);
      const visible = Math.max(0, visibleBottom - visibleTop);
      if (visible < vh * 0.6) return; // section must dominate the screen
      const dy = e.deltaY;
      if (Math.abs(dy) < 4) return;
      const now = performance.now();
      if (now - lastWheelRef.current < THROTTLE) {
        // Still cooling down — eat scroll input so the page doesn't drift
        if ((dy > 0 && active < 2) || (dy < 0 && active > 0)) {
          e.preventDefault();
        }
        return;
      }
      if (dy > 0 && active < 2) {
        e.preventDefault();
        lastWheelRef.current = now;
        setActive((prev) => Math.min(2, prev + 1));
      } else if (dy < 0 && active > 0) {
        e.preventDefault();
        lastWheelRef.current = now;
        setActive((prev) => Math.max(0, prev - 1));
      }
      // At boundary (active===2 + scroll down, or active===0 + scroll up): allow normal scroll
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [pinned, active]);

  // Touch support for mobile-ish trackpads / touchscreens that don't fire wheel
  const touchStartRef = useRef<{ y: number; t: number } | null>(null);
  React.useEffect(() => {
    if (!pinned) return;
    const onTouchStart = (e: TouchEvent) => {
      touchStartRef.current = { y: e.touches[0].clientY, t: performance.now() };
    };
    const onTouchMove = (e: TouchEvent) => {
      const start = touchStartRef.current;
      if (!start) return;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const visibleTop = Math.max(0, rect.top);
      const visibleBottom = Math.min(vh, rect.bottom);
      const visible = Math.max(0, visibleBottom - visibleTop);
      if (visible < vh * 0.6) return;
      const dy = start.y - e.touches[0].clientY; // positive = swipe up = next
      if (Math.abs(dy) < 30) return;
      const now = performance.now();
      if (now - lastWheelRef.current < 650) {
        if ((dy > 0 && active < 2) || (dy < 0 && active > 0)) e.preventDefault();
        return;
      }
      if (dy > 0 && active < 2) {
        e.preventDefault();
        lastWheelRef.current = now;
        touchStartRef.current = { y: e.touches[0].clientY, t: now };
        setActive((prev) => Math.min(2, prev + 1));
      } else if (dy < 0 && active > 0) {
        e.preventDefault();
        lastWheelRef.current = now;
        touchStartRef.current = { y: e.touches[0].clientY, t: now };
        setActive((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [pinned, active]);

  const item = philosophyItems[active];
  const renderBody = (body: string, accent: string) => {
    const i = body.toLowerCase().indexOf(accent.toLowerCase());
    if (i < 0) return body;
    return (
      <>
        {body.slice(0, i)}
        <span className="v4urau-italic" style={{ color: c.blue }}>{body.slice(i, i + accent.length)}</span>
        {body.slice(i + accent.length)}
      </>
    );
  };

  const scrollToTab = (i: number) => {
    // 1) Always update active immediately so the panel reflects the click.
    setActive(i);
    // 2) Reset the wheel throttle so the next scroll input doesn't fight us.
    lastWheelRef.current = performance.now();
    // 3) Best-effort: also scroll the sentinel into view so subsequent natural
    //    scroll continues from the right place. Safe in any scroll context.
    const sentinel = sentinelRefs.current[i];
    if (sentinel) {
      try { sentinel.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch {}
    }
  };

  const onTabsKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    let next = active;
    if (e.key === 'ArrowRight') next = (active + 1) % philosophyItems.length;
    else if (e.key === 'ArrowLeft') next = (active - 1 + philosophyItems.length) % philosophyItems.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = philosophyItems.length - 1;
    scrollToTab(next);
    // Move focus to the newly-active tab after a tick
    window.setTimeout(() => {
      const btn = document.getElementById(`filosofie-tab-${next}`);
      btn?.focus();
    }, 30);
  };

  // Mobile / reduced-motion fallback: normal stacked section
  if (!pinned) {
    return (
      <section aria-labelledby="filosofie-heading" style={{ position: 'relative', padding: '96px 24px' }}>
        <div aria-hidden style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
          background: 'radial-gradient(ellipse 80% 50% at 20% 20%, rgba(168,192,255,0.35), transparent 65%), radial-gradient(ellipse 70% 50% at 80% 75%, rgba(46,91,230,0.14), transparent 65%)',
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 760, margin: '0 auto', display: 'grid', gap: 40 }}>
          <div>
            <div className="v4urau-eyebrow" style={{ marginBottom: 12, color: c.blue }}>00 / De Filosofie</div>
            <h2 id="filosofie-heading" className="v4urau-display" style={{ fontSize: 'clamp(48px, 11vw, 88px)', lineHeight: 0.95, margin: 0 }}>
              V · 4 · <span className="v4urau-italic" style={{ color: c.blue }}>Unity</span>
            </h2>
          </div>
          {philosophyItems.map((p, i) => (
            <div key={p.k} style={{ display: 'grid', gap: 14, paddingTop: 28, borderTop: `1px solid ${c.border}` }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                <span className="v4urau-display" style={{ fontSize: 56, color: c.blue, lineHeight: 1, fontStyle: 'italic' }}>{p.k}</span>
                <span className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.sec }}>
                  {String(i + 1).padStart(2, '0')} / 03
                </span>
              </div>
              <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue, textTransform: 'uppercase' }}>
                {p.meaning}
              </div>
              <p style={{ fontSize: 18, lineHeight: 1.55, color: c.ink, margin: 0, fontWeight: 300 }}>
                {renderBody(p.body, p.accent)}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} aria-labelledby="filosofie-heading" style={{ position: 'relative', height: '300vh', isolation: 'isolate' }}>
      {/* Tiling sentinels: 3 × 100vh stacked. Observer fires when one covers viewport center. */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          ref={(el) => { sentinelRefs.current[i] = el; }}
          aria-hidden
          style={{
            position: 'absolute', left: 0, right: 0,
            top: `${i * 100}vh`, height: '100vh',
            pointerEvents: 'none',
          }}
        />
      ))}
      <div style={{
        position: 'sticky', top: 0, height: '100vh', overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* aurora wash */}
        <div aria-hidden style={{
          position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 0,
          background: 'radial-gradient(ellipse 70% 50% at 20% 20%, rgba(168,192,255,0.45), transparent 65%), radial-gradient(ellipse 60% 50% at 80% 80%, rgba(46,91,230,0.18), transparent 65%)',
        }} />

        <div style={{
          position: 'relative', zIndex: 1, maxWidth: 1100, width: '100%',
          padding: '110px 32px 48px', display: 'grid', gap: 40,
        }}>
          {/* Eyebrow + heading */}
          <div style={{ textAlign: 'center' }}>
            <div className="v4urau-eyebrow" style={{ marginBottom: 12, color: c.blue }}>00 / De Filosofie</div>
            <h2 id="filosofie-heading" className="v4urau-display" style={{ fontSize: 'clamp(48px, 7.5vw, 104px)', lineHeight: 0.95, margin: 0 }}>
              V · 4 · <span className="v4urau-italic" style={{ color: c.blue }}>Unity</span>
            </h2>
          </div>

          {/* Tabs row with sliding indicator */}
          <div role="tablist" aria-label="V · 4 · Unity" onKeyDown={onTabsKeyDown}
            style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}>
            <motion.div
              aria-hidden
              animate={{ left: `${(active * 100) / 3}%` }}
              transition={{ type: 'spring', stiffness: 260, damping: 32 }}
              style={{
                position: 'absolute', top: -1, bottom: -1, width: `${100 / 3}%`,
                background: 'rgba(46,91,230,0.06)',
                borderTop: `1px solid ${c.blue}`, borderBottom: `1px solid ${c.blue}`,
              }}
            />
            {philosophyItems.map((p, i) => (
              <button
                key={p.k}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls={`filosofie-panel-${i}`}
                id={`filosofie-tab-${i}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => scrollToTab(i)}
                style={{
                  position: 'relative', zIndex: 1, padding: '20px 8px', background: 'transparent', border: 0, cursor: 'pointer',
                  fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(32px, 4vw, 52px)', lineHeight: 1,
                  color: i === active ? c.blue : c.warm, fontStyle: i === active ? 'italic' : 'normal',
                  transition: 'color 0.3s ease',
                }}
              >
                {p.k}
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div
            role="tabpanel"
            id={`filosofie-panel-${active}`}
            aria-labelledby={`filosofie-tab-${active}`}
            className="v4urau-phil-panel"
            style={{ minHeight: 180, display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 48, alignItems: 'start' }}
          >
            <div className="v4urau-mono" style={{ fontSize: 12, letterSpacing: '0.18em', color: c.sec }}>
              {String(active + 1).padStart(2, '0')} / 03 · BEGRIP
            </div>
            <motion.div
              key={item.k}
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              style={{ display: 'grid', gap: 16 }}
            >
              <div className="v4urau-mono" style={{ fontSize: 12, letterSpacing: '0.2em', color: c.blue, textTransform: 'uppercase' }}>
                {item.meaning}
              </div>
              <p style={{ fontSize: 'clamp(18px, 1.9vw, 24px)', lineHeight: 1.5, color: c.ink, fontWeight: 300, margin: 0 }}>
                {renderBody(item.body, item.accent)}
              </p>
            </motion.div>
          </div>

          {/* Progress dots + scroll hint */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <div aria-hidden style={{ display: 'flex', gap: 10 }}>
              {philosophyItems.map((_, i) => (
                <span
                  key={i}
                  style={{
                    width: i === active ? 28 : 6, height: 6, borderRadius: 999,
                    background: i === active ? c.blue : 'rgba(46,91,230,0.25)',
                    transition: 'all 0.4s ease',
                  }}
                />
              ))}
            </div>
            <div className="v4urau-mono" style={{ fontSize: 10, letterSpacing: '0.24em', color: c.sec, textTransform: 'uppercase' }}>
              {active < 2 ? '↓ Scroll voor de volgende' : '↓ Scroll om verder te gaan'}
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 760px) {
          .v4urau-phil-panel { grid-template-columns: 1fr !important; gap: 18px !important; }
        }
      ` }} />
    </section>
  );
};

// ─────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────
const V4UAurora: React.FC = () => {
  // When embedded in an iframe (e.g. the Replit canvas wrapper), the parent
  // iframe handles scroll and our document never scrolls. That breaks
  // position:sticky, IntersectionObserver, getBoundingClientRect-based math,
  // and wheel preventDefault. Promote <body> to its own scroll container so
  // scrolling happens INSIDE the artifact, where sticky/observer/wheel work.
  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.self === window.top) return; // standalone tab — leave default
    const html = document.documentElement;
    const body = document.body;
    const prev = {
      htmlH: html.style.height, htmlOv: html.style.overflow,
      bodyH: body.style.height, bodyOv: body.style.overflowY,
    };
    html.style.height = '100%';
    html.style.overflow = 'hidden';
    body.style.height = '100vh';
    body.style.overflowY = 'auto';
    return () => {
      html.style.height = prev.htmlH;
      html.style.overflow = prev.htmlOv;
      body.style.height = prev.bodyH;
      body.style.overflowY = prev.bodyOv;
    };
  }, []);

  const navItems: { label: string; live?: boolean; tip?: string }[] = [
    { label: 'Lifestyle Coaching', live: true },
    { label: 'Shop', tip: 'Binnenkort · Q3 2026' },
    { label: 'Members/Affiliates', tip: 'Binnenkort · Q4 2026' },
    { label: 'Partners', tip: 'Binnenkort · 2027' },
    { label: 'Events', tip: 'Binnenkort · 2027' },
    { label: 'Tools & Extra', tip: 'Binnenkort beschikbaar' },
  ];
  const navLeft = navItems.slice(0, 3);
  const navRight = navItems.slice(3);

  const renderNavLink = (it: { label: string; live?: boolean; tip?: string }) =>
    it.live ? (
      <a key={it.label} href={`#${it.label.toLowerCase()}`} className="v4urau-ed-link">{it.label}</a>
    ) : (
      <a key={it.label} href="#" className="v4urau-ed-link" data-soon="true" data-tip={it.tip} onClick={(e) => e.preventDefault()}>
        {it.label}
      </a>
    );

  const ecoCards = [
    { num: '01', icon: Brain, title: 'Lifestyle Coaching', body: 'Mentaal, fysiek, voeding, slaap, sport. Persoonlijke begeleiding voor particulieren en ondernemers.', tag: 'Live' },
    { num: '02', icon: ShoppingBag, title: 'De Webshop', body: 'Supplementen, sportvoeding, wellness en programma\'s — geselecteerd, niet vergaard.', tag: 'Q3 2026' },
    { num: '03', icon: Users, title: 'Members & Affiliates', body: 'Eén lidmaatschap met cashback, ledenkortingen en het ambassador-programma. Investeren in jezelf, samen voordeliger.', tag: 'Q3 2026' },
    { num: '04', icon: Handshake, title: 'Partners', body: 'Winkels, webshops, voedingsconsulenten en studio\'s die mee in het netwerk stappen. Eén weefsel, meer bereik.', tag: 'Q4 2026' },
    { num: '05', icon: Calendar, title: 'Events & Catering', body: 'Seminars, retreats en eigen traiteur (KBO) voor wie samen wil komen.', tag: '2027' },
    { num: '06', icon: Compass, title: 'Tools & Extra', body: 'Een eigen app, podcast en community-platform om de beweging te dragen.', tag: 'Later' }
  ];

  const shopCats = [
    { icon: FlaskConical, label: 'Supplementen', from: '€19', desc: 'Klinisch onderbouwd, geen modegrillen' },
    { icon: Wheat, label: 'Sport- & Dieetvoeding', from: '€14', desc: 'Voor wie écht traint en eet voor doelen' },
    { icon: Leaf, label: 'Wellness & Verzorging', from: '€22', desc: 'Voor lichaam en huid — natuurlijk eerst' },
    { icon: Apple, label: 'Voeding-bundels', from: '€29', desc: 'Wekelijkse pakketten met voedingsadvies' },
    { icon: BookOpen, label: 'Coaching-programma\'s', from: '€89', desc: 'Zelfstudie naast je 1-op-1 begeleiding' },
    { icon: Heart, label: 'Mind-essentials', from: '€16', desc: 'Slaap, focus, herstel — bewezen basics' }
  ];

  const cashbackSteps = [
    { num: '01', title: 'Word lid', body: 'Gratis basis-account of betaald lidmaatschap met directe ledenkorting.' },
    { num: '02', title: 'Spaar bij elke aankoop', body: 'Punten op shop, programma\'s, partner-aankopen, en als ambassador via je netwerk.' },
    { num: '03', title: 'Verzilver of cash uit', body: 'Als korting bij volgende aankoop, of vanaf 5.000 punten cashback uitbetaling.' }
  ];

  const partnerRoles = [
    { icon: Handshake, role: 'Partner', desc: 'Winkels, webshops, voedingsconsulenten, yoga-studio\'s en sportcentra die de community willen bereiken.', cta: 'Word partner' },
    { icon: Award, role: 'Consulent', desc: 'Zelfstandige coaches en specialisten die onder de V4U-vlag werken — toegang tot leden, tools en cashback-streams.', cta: 'Word consulent' }
  ];

  const events = [
    { date: '12.06', month: 'JUN', city: 'Antwerpen', type: 'Stilte-retreat', spots: '12 plekken' },
    { date: '04.07', month: 'JUL', city: 'Gent', type: 'Mind & Body workshop', spots: '24 plekken' },
    { date: '21.09', month: 'SEP', city: 'Brussel', type: 'Founders dinner — Catering V4U', spots: '40 plekken' }
  ];

  const roadmap = [
    { phase: 'I', label: 'Nu live', title: 'Lifestyle Coaching', desc: 'Mentaal, fysiek, voeding, sport, longevity.', status: 'live' },
    { phase: 'II', label: 'Q3 2026', title: 'Shop & Members/Affiliates', desc: 'Producten + lidmaatschap met cashback en ambassador-programma.', status: 'next' },
    { phase: 'III', label: 'Q4 2026', title: 'Partners-netwerk', desc: 'Winkels, consulenten en studio\'s sluiten aan op het platform.', status: 'planned' },
    { phase: 'IV', label: '2027', title: 'Events, Seminars & Catering', desc: 'Eigen evenementen + KBO traiteur-tak.', status: 'planned' },
    { phase: 'V', label: 'Later', title: 'Tools & Extra — App, Podcast', desc: 'Community-platform en eigen media-kanaal.', status: 'future' }
  ];

  const tiers = [
    {
      name: 'Vrij',
      price: '€0',
      period: '/maand',
      tagline: 'Verken het platform',
      features: ['Toegang shop & community', 'Basis ledenprijzen', '1× / 1.000 cashback-multiplier', 'Geen lidmaatschapskosten'],
      featured: false
    },
    {
      name: 'Member',
      price: '€19',
      period: '/maand',
      tagline: 'De beweging instappen',
      features: ['-15% op de hele shop', '2× cashback-multiplier', 'Maandelijkse community-call', 'Vroege toegang tot events', 'Toegang tot consulenten-netwerk'],
      featured: true
    },
    {
      name: 'Inner Circle',
      price: '€89',
      period: '/maand',
      tagline: '1-op-1 + alle voordelen',
      features: ['Alles van Member', 'Wekelijkse coaching-sessie', '-25% shop · 3× cashback', 'Persoonlijk voedingsplan', 'Direct line met de oprichter'],
      featured: false
    }
  ];

  return (
    <div className="v4urau" style={{ minHeight: '100vh' }}>
      <style dangerouslySetInnerHTML={{ __html: FONTS }} />
      <div className="v4urau-aurora-bg" />
      {/* ───────── NAV (editorial two-row) ───────── */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50 }}>
        <div className="v4urau-ed-row">
          <div className="v4urau-ed-grid">
            <div className="v4urau-ed-side v4urau-ed-side-left">
              {navLeft.map(renderNavLink)}
            </div>
            <a href="/" className="v4urau-ed-mast" aria-label="V4U — V for Unity">
              <img src="/v4u-logo.png" alt="V4U" />
              <span className="v4urau-ed-mast-tag">V · 4 · Unity</span>
            </a>
            <div className="v4urau-ed-side v4urau-ed-side-right">
              {navRight.map(renderNavLink)}
            </div>
          </div>
          <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-primary v4urau-ed-cta-anchor" style={{ padding: '9px 18px', fontSize: 13 }}>
            Word lid <ArrowRight size={14} />
          </a>
        </div>
      </nav>

      {/* ───────── HERO ───────── */}
      <section style={{ padding: '80px 32px 120px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 80, alignItems: 'center' }}>
          <div>
            <div className="v4urau-pill" style={{ marginBottom: 28 }}>
              <CircleDot size={12} color={c.blue} /> <span className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.warm }}>VFORUNITY.BE · EEN PLATFORM IN OPBOUW · 6 PIJLERS</span>
            </div>

            <h1 className="v4urau-display" style={{ fontSize: 'clamp(48px, 6vw, 84px)', marginBottom: 28 }}>
              Een lifestyle-platform voor wie de <span className="v4urau-italic" style={{ color: c.blue }}>cyclus</span> wil doorbreken.
            </h1>

            <p style={{ fontSize: 20, lineHeight: 1.55, color: c.warm, marginBottom: 36, maxWidth: 540 }}>
              Vforunity.be bundelt lifestyle coaching, een eigen shop, een members & affiliates-programma, partners en events in één lidmaatschap. Geen losse apps, geen losse kostjes — één beweging, met je eigen tempo.
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 48 }}>
              <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-primary">Word lid <ArrowRight size={16} /></a>
              <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-ghost">Verken het platform <ArrowUpRight size={16} /></a>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, paddingTop: 32, borderTop: `1px solid ${c.border}` }}>
              {[
                { k: '6', v: 'pijlers in opbouw' },
                { k: '1', v: 'lidmaatschap' },
                { k: '∞', v: 'leden-cashback' }
              ].map((s) => (
                <div key={s.v}>
                  <div className="v4urau-display" style={{ fontSize: 38 }}>{s.k}</div>
                  <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: c.blue, marginTop: 4 }}>{s.v.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <EcoRing />
          </div>
        </div>
      </section>

      {/* ───────── MANIFESTO MARQUEE ───────── */}
      <section style={{ background: c.ink, color: c.bone, padding: '24px 0', borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}>
        <div className="v4urau-marquee">
          <div className="v4urau-marquee-track v4urau-display" style={{ fontSize: 32, whiteSpace: 'nowrap' }}>
            {[...Array(2)].map((_, j) => (
              <React.Fragment key={j}>
                <span>Verweven</span>
                <span style={{ color: c.blue }} className="v4urau-italic">·</span>
                <span>Stabiel fundament</span>
                <span style={{ color: c.blue }} className="v4urau-italic">·</span>
                <span>Eendracht tegen inflatie</span>
                <span style={{ color: c.blue }} className="v4urau-italic">·</span>
                <span>Veritas</span>
                <span style={{ color: c.blue }} className="v4urau-italic">·</span>
                <span>Vigilance</span>
                <span style={{ color: c.blue }} className="v4urau-italic">·</span>
                <span>Victory</span>
                <span style={{ color: c.blue }} className="v4urau-italic">·</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PHILOSOPHY (V·4·UNITY) — scroll-pinned ───────── */}
      <PhilosophySection />


      {/* ───────── HET ECOSYSTEEM (6 cards) ───────── */}
      <section id="platform" style={{ background: c.boneDeep, padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div className="v4urau-eyebrow" style={{ marginBottom: 16 }}>01 / Het Ecosysteem</div>
              <h2 className="v4urau-display" style={{ fontSize: 64, maxWidth: 800 }}>Eén lidmaatschap, <span className="v4urau-italic" style={{ color: c.blue }}>zes pijlers</span> die elkaar dragen.</h2>
            </div>
            <p style={{ maxWidth: 320, color: c.warm, fontSize: 16, lineHeight: 1.55 }}>Zes pijlers, gelijkwaardig. Eén staat al, vijf bouwen we publiek mee op — allemaal in dezelfde cyclus, allemaal in één lidmaatschap.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 20 }}>
            {ecoCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.num}
                  className="v4urau-card"
                  style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: c.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={20} color={c.bone} strokeWidth={1.6} />
                    </div>
                    <div className="v4urau-mono" style={{ fontSize: 11, color: c.sec, letterSpacing: '0.15em' }}>{card.num}</div>
                  </div>
                  <div className="v4urau-display" style={{ fontSize: 28 }}>{card.title}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.55, color: c.warm, flex: 1 }}>{card.body}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: `1px solid ${c.border}` }}>
                    <span className="v4urau-mono" style={{ fontSize: 11, color: card.tag === 'Live' ? c.blue : c.sec, letterSpacing: '0.15em' }}>{card.tag.toUpperCase()}</span>
                    <ArrowUpRight size={16} color={c.ink} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── FOUNDER (small) ───────── */}
      <section style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 980, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 56, alignItems: 'center' }}>
          <div style={{ aspectRatio: '4/5', background: `linear-gradient(135deg, ${c.ink}, ${c.blue})`, borderRadius: 18, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 30% 30%, ${c.blueTint}66, transparent 60%)` }} />
            <div style={{ position: 'absolute', bottom: 20, left: 20, color: c.bone, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', opacity: 0.8, color: c.blueTint }}>OPRICHTER</div>
              <img src="/v4u-logo.png" alt="V4U" style={{ height: 28, width: 'auto', display: 'block', filter: 'invert(1) brightness(2)' }} />
            </div>
            <img src="/v4u-badge-white.png" alt="" aria-hidden="true" style={{ position: 'absolute', top: 20, right: 20, width: 56, height: 56, display: 'block' }} />
          </div>
          <div>
            <div className="v4urau-eyebrow" style={{ marginBottom: 16 }}>02 / Waarom dit bestaat</div>
            <h2 className="v4urau-display" style={{ fontSize: 44, marginBottom: 24 }}>
              "Ik bouw <span className="v4urau-italic" style={{ color: c.blue }}>het platform</span> dat ik zelf miste in mijn donkerste periode."
            </h2>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: c.warm, marginBottom: 16 }}>
              Eén uurtje praten per maand werkte niet voor mij. Niet bij de huisarts, niet bij een psycholoog, niet bij een online cursus. Wat ik nodig had was iets <em>verweven</em> — mentaal, fysiek, voeding, gemeenschap, betaalbaarheid. Allemaal in één plek, allemaal in hetzelfde ritme.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: c.warm, marginBottom: 28 }}>
              Vforunity.be is dat antwoord. Geen elitaire wellness, geen quick-fix coaching. Een beweging die met je mee-bouwt — en met de jaren voller wordt.
            </p>
            <a href="#" className="v4urau-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14 }}>Lees het volledige founder-verhaal <ArrowRight size={14} /></a>
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}><div className="v4urau-divider" /></div>

      {/* ───────── PIJLER 01: COACHING ───────── */}
      <section id="coaching" style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
            <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue }}>PIJLER 01 · LIVE</div>
            <h2 className="v4urau-display" style={{ fontSize: 56 }}>Reality Lifestyle Coaching</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.55, color: c.warm, maxWidth: 680, marginBottom: 56 }}>
            Persoonlijke begeleiding op alle vlakken die elkaar beïnvloeden — voor particulieren én ondernemers.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[
              { icon: Brain, label: 'Mentaal', desc: 'Stress, focus, mindset, identiteit' },
              { icon: Dumbbell, label: 'Fysiek', desc: 'Beweging, kracht, herstel, energie' },
              { icon: Apple, label: 'Voeding', desc: 'Persoonlijke schema\'s, niet diëten' },
              { icon: Activity, label: 'Sport & doelen', desc: 'Voor wie traint met richting' },
              { icon: Moon, label: 'Slaap & herstel', desc: 'De basis van alles' },
              { icon: Sparkles, label: 'Longevity', desc: 'Bouwen voor de lange duur' }
            ].map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.label} className="v4urau-card">
                  <Icon size={20} color={c.blue} strokeWidth={1.6} />
                  <div style={{ marginTop: 16, fontSize: 17, fontWeight: 500 }}>{p.label}</div>
                  <p style={{ marginTop: 6, fontSize: 14, color: c.warm, lineHeight: 1.5 }}>{p.desc}</p>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 40 }}>
            <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-primary">Plan een kennismaking <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 02: WEBSHOP ───────── */}
      <section id="shop" style={{ background: c.ink, color: c.bone, padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
            <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blueTint }}>PIJLER 02 · Q3 2026</div>
            <h2 className="v4urau-display" style={{ fontSize: 56 }}>De Webshop</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.55, color: c.bone + 'CC', maxWidth: 680, marginBottom: 64 }}>
            Producten die we zelf gebruiken en aanraden. Streng gecureerd. Voor leden tot <span style={{ color: c.blueTint }}>−25%</span> + cashback-punten op elke aankoop.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 1, background: 'rgba(244, 241, 234, 0.18)', border: `1px solid rgba(244, 241, 234, 0.18)` }}>
            {shopCats.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.label} style={{ background: c.ink, padding: 28, display: 'flex', flexDirection: 'column', gap: 16, transition: 'background 0.3s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = c.inkDeep)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = c.ink)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Icon size={22} color={c.blueTint} strokeWidth={1.6} />
                    <div className="v4urau-mono" style={{ fontSize: 11, color: c.secMuted }}>vanaf {p.from}</div>
                  </div>
                  <div className="v4urau-display" style={{ fontSize: 26 }}>{p.label}</div>
                  <p style={{ fontSize: 14, color: c.bone + 'AA', lineHeight: 1.5, flex: 1 }}>{p.desc}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: `1px solid rgba(244,241,234,0.12)` }}>
                    <span className="v4urau-mono" style={{ fontSize: 10, color: c.blueTint, letterSpacing: '0.18em' }}>LEDEN −15%</span>
                    <ArrowUpRight size={16} color={c.bone} />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 56, textAlign: 'center' }}>
            <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-primary">Schrijf je in voor de shop-launch <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 03: MEMBERS & AFFILIATES ───────── */}
      <section id="members-affiliates" style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center', marginBottom: 80 }}>
            <div>
              <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue, marginBottom: 16 }}>PIJLER 03 · Q3 2026</div>
              <h2 className="v4urau-display" style={{ fontSize: 64, marginBottom: 24 }}>
                Members & <span className="v4urau-italic" style={{ color: c.blue }}>Affiliates</span>.
              </h2>
              <p style={{ fontSize: 18, lineHeight: 1.6, color: c.warm, marginBottom: 16 }}>
                Eén lidmaatschap met ledenkortingen, Unity-cashback en het ambassador-programma. Wat je in coaching en producten stopt, krijgt iets terug. <em>Eendracht tegen inflatie.</em>
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: c.warm }}>
                Spaar punten via shop-aankopen, coaching en partner-winkels. Breng als affiliate nieuwe leden aan en deel mee in de groei. Verzilver als korting of vanaf 5.000 punten cash uit.
              </p>
            </div>

            {/* Coin / wallet visualization */}
            <div style={{ position: 'relative', aspectRatio: '1', maxWidth: 420, margin: '0 auto', width: '100%' }}>
              <svg viewBox="0 0 360 360" style={{ width: '100%', height: 'auto', display: 'block' }} preserveAspectRatio="xMidYMid meet">
                <defs>
                  <linearGradient id="v4urau-coin" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor={c.blue} />
                    <stop offset="100%" stopColor={c.blueDeep} />
                  </linearGradient>
                  <radialGradient id="v4urau-coinGlow" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0%" stopColor={c.blueTint} stopOpacity="0.6" />
                    <stop offset="100%" stopColor={c.blueTint} stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="180" cy="200" r="160" fill="url(#v4urau-coinGlow)" />
                {/* stacked coin discs */}
                {[3, 2, 1, 0].map((i) => (
                  <ellipse key={i} cx="180" cy={140 + i * 30} rx="115" ry="22" fill={i === 0 ? 'url(#v4urau-coin)' : c.surface} stroke={c.ink} strokeWidth="1.5" />
                ))}
                {[3, 2, 1, 0].map((i) => (
                  <line key={`l${i}`} x1="65" y1={140 + i * 30} x2="65" y2={162 + i * 30} stroke={c.ink} strokeWidth="1.5" />
                ))}
                {[3, 2, 1, 0].map((i) => (
                  <line key={`r${i}`} x1="295" y1={140 + i * 30} x2="295" y2={162 + i * 30} stroke={c.ink} strokeWidth="1.5" />
                ))}
                <text x="180" y="148" textAnchor="middle" fill={c.bone} style={{ fontFamily: 'Instrument Serif, serif', fontSize: 28, fontStyle: 'italic' }}>+50</text>
                <text x="180" y="282" textAnchor="middle" fill={c.warm} className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.2em' }}>UNITY POINTS</text>
              </svg>
              {/* Floating badges */}
              <div style={{ position: 'absolute', top: '8%', right: '6%', background: c.ink, color: c.bone, padding: '6px 12px', borderRadius: 999, fontSize: 11 }} className="v4urau-mono">+120 PT</div>
              <div style={{ position: 'absolute', bottom: '12%', left: '4%', background: c.blue, color: c.surface, padding: '6px 12px', borderRadius: 999, fontSize: 11 }} className="v4urau-mono">−€18 KORTING</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {cashbackSteps.map((s) => (
              <div key={s.num} className="v4urau-card" style={{ background: c.boneDeep }}>
                <div className="v4urau-display" style={{ fontSize: 56, color: c.blue, lineHeight: 1, marginBottom: 12 }}>{s.num}</div>
                <div style={{ fontSize: 18, fontWeight: 500, marginBottom: 8 }}>{s.title}</div>
                <p style={{ fontSize: 14, color: c.warm, lineHeight: 1.5 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 04: PARTNERS ───────── */}
      <section id="partners" style={{ background: c.ink, color: c.bone, padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ marginBottom: 64, maxWidth: 800 }}>
            <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blueTint, marginBottom: 16 }}>PIJLER 04 · Q4 2026</div>
            <h2 className="v4urau-display" style={{ fontSize: 64, marginBottom: 24 }}>
              De <span className="v4urau-italic" style={{ color: c.blueTint }}>Partners</span>.
            </h2>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: c.bone + 'CC' }}>
              Winkels, webshops, voedingsconsulenten en studio's die mee-bouwen aan het weefsel. Eén netwerk dat de community bereikt — en mee-deelt in de groei.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {partnerRoles.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.role} style={{
                  background: 'transparent', border: `1px solid rgba(244,241,234,0.18)`, borderRadius: 18, padding: 32,
                  display: 'flex', flexDirection: 'column', gap: 20
                }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: c.blue, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={22} color={c.surface} strokeWidth={1.7} />
                  </div>
                  <div className="v4urau-display" style={{ fontSize: 32 }}>{r.role}</div>
                  <p style={{ fontSize: 15, lineHeight: 1.6, color: c.bone + 'BB', flex: 1 }}>{r.desc}</p>
                  <a href="#" className="v4urau-link" style={{ color: c.blueTint, display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14 }}>
                    {r.cta} <ArrowRight size={14} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 05: EVENTS & CATERING ───────── */}
      <section id="events" style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
            <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue }}>PIJLER 05 · 2027</div>
            <h2 className="v4urau-display" style={{ fontSize: 56 }}>Events & Catering</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.55, color: c.warm, maxWidth: 680, marginBottom: 56 }}>
            Seminars, retreats en community-bijeenkomsten. Met onze eigen KBO-traiteur kunnen we ook feesten en externe events catereren.
          </p>

          <div style={{ display: 'grid', gap: 0, border: `1px solid ${c.borderStrong}`, borderRadius: 16, overflow: 'hidden' }}>
            {events.map((e, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '120px 1fr auto auto',
                alignItems: 'center', padding: '28px 32px',
                borderBottom: i < events.length - 1 ? `1px solid ${c.border}` : 'none',
                gap: 24, background: c.surface
              }}>
                <div>
                  <div className="v4urau-display" style={{ fontSize: 36, lineHeight: 1 }}>{e.date}</div>
                  <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: c.blue, marginTop: 4 }}>{e.month} · 2026</div>
                </div>
                <div>
                  <div style={{ fontSize: 19, fontWeight: 500, marginBottom: 4 }}>{e.type}</div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: c.warm }}>
                    <MapPin size={13} color={c.sec} /> {e.city}
                  </div>
                </div>
                <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: c.sec }}>{e.spots.toUpperCase()}</div>
                <ArrowUpRight size={20} color={c.ink} />
              </div>
            ))}
          </div>

          <div style={{ marginTop: 32, padding: '24px 32px', background: c.boneDeep, borderRadius: 16, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <Utensils size={20} color={c.blue} />
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: 15 }}>Catering V4U — KBO geregistreerd.</strong>
              <span style={{ color: c.warm, fontSize: 14, marginLeft: 6 }}>Voor onze eigen events én voor externe feesten, recepties en bedrijfsmomenten.</span>
            </div>
            <a href="#" className="v4urau-link" style={{ fontSize: 14 }}>Aanvraag indienen →</a>
          </div>
        </div>
      </section>

      {/* ───────── PIJLER 06: TOOLS & EXTRA ───────── */}
      <section id="tools-extra" style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
            <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue }}>PIJLER 06 · LATER</div>
            <h2 className="v4urau-display" style={{ fontSize: 56 }}>Tools & Extra</h2>
          </div>
          <p style={{ fontSize: 18, lineHeight: 1.55, color: c.warm, maxWidth: 680, marginBottom: 56 }}>
            Een eigen app, podcast en community-platform om de beweging te dragen. Voor wanneer de fundering volledig staat — niet als afleiding, maar als verlenging.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[
              { icon: Compass, title: 'V4U App', desc: 'Coaching, voortgang, voeding en cashback in één plek. Eigen iOS + Android.' },
              { icon: Mic, title: 'V4U Podcast', desc: 'Wekelijkse gesprekken met experten — mentaal, fysiek, ondernemen, longevity.' },
              { icon: Users, title: 'Community-platform', desc: 'Forum, groepen, accountability buddies. Geen socialmedia-modder.' }
            ].map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.title} className="v4urau-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: c.blue, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={20} color={c.surface} strokeWidth={1.6} />
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 500 }}>{t.title}</div>
                  <p style={{ fontSize: 14, color: c.warm, lineHeight: 1.55 }}>{t.desc}</p>
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 40 }}>
            <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-ghost">Schrijf je in voor early access <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      {/* ───────── DE ROADMAP (overzicht, geen pijler) ───────── */}
      <section id="roadmap" style={{ background: c.boneDeep, padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 80, flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue, marginBottom: 16 }}>HET OVERZICHT · DE TIJDLIJN</div>
              <h2 className="v4urau-display" style={{ fontSize: 64 }}>De Reis Vooruit.</h2>
            </div>
            <p style={{ maxWidth: 360, color: c.warm, fontSize: 16, lineHeight: 1.55 }}>
              Hoe het platform groeit. Geen vapor-roadmap — elke fase wordt publiek opgebouwd, met de community.
            </p>
          </div>

          <div style={{ position: 'relative' }}>
            {/* Connector line on desktop */}
            <div style={{ position: 'absolute', top: 22, left: 0, right: 0, height: 2, background: `repeating-linear-gradient(to right, ${c.borderStrong}, ${c.borderStrong} 6px, transparent 6px, transparent 12px)` }} className="v4urau-hide-mobile" />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 28, position: 'relative' }}>
              {roadmap.map((r) => (
                <div key={r.phase} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: '50%',
                    background: r.status === 'live' ? c.blue : c.surface,
                    border: `2px solid ${r.status === 'live' ? c.blue : c.borderStrong}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: r.status === 'live' ? c.surface : c.ink,
                    fontFamily: 'Instrument Serif, serif', fontSize: 20,
                    boxShadow: r.status === 'live' ? `0 0 0 8px ${c.blueTint}` : 'none'
                  }}>{r.phase}</div>
                  <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: r.status === 'live' ? c.blue : c.sec }}>{r.label.toUpperCase()}</div>
                  <div style={{ fontSize: 19, fontWeight: 500, lineHeight: 1.3 }}>{r.title}</div>
                  <p style={{ fontSize: 14, color: c.warm, lineHeight: 1.55 }}>{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── MEMBERSHIP TIERS ───────── */}
      <section id="word-lid" style={{ padding: '120px 32px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <div className="v4urau-eyebrow" style={{ marginBottom: 16 }}>03 / Word lid</div>
            <h2 className="v4urau-display" style={{ fontSize: 64, marginBottom: 20 }}>Drie manieren om <span className="v4urau-italic" style={{ color: c.blue }}>in te stappen</span>.</h2>
            <p style={{ fontSize: 17, color: c.warm, maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
              Of je nu enkel wil meekijken of mee-bouwen — er is een tier die past. Cashback-multiplier loopt mee.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {tiers.map((t) => (
              <div key={t.name} style={{
                background: t.featured ? c.ink : c.surface,
                color: t.featured ? c.bone : c.ink,
                border: `1px solid ${t.featured ? c.ink : c.borderStrong}`,
                borderRadius: 22, padding: '40px 32px',
                display: 'flex', flexDirection: 'column', gap: 24,
                position: 'relative',
                transform: t.featured ? 'translateY(-8px)' : 'none',
                boxShadow: t.featured ? '0 24px 60px -20px rgba(11,26,46,0.45)' : 'none'
              }}>
                {t.featured && (
                  <div style={{ position: 'absolute', top: -12, left: 32, background: c.blue, color: c.surface, padding: '4px 12px', borderRadius: 999, fontSize: 11, letterSpacing: '0.12em' }} className="v4urau-mono">
                    MEEST GEKOZEN
                  </div>
                )}
                <div>
                  <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: t.featured ? c.blueTint : c.blue, marginBottom: 12 }}>{t.tagline.toUpperCase()}</div>
                  <div className="v4urau-display" style={{ fontSize: 36, marginBottom: 12 }}>{t.name}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                    <span className="v4urau-display" style={{ fontSize: 56 }}>{t.price}</span>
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
                <a href={BEVESTIGING_URL} className={t.featured ? 'v4urau-btn v4urau-btn-primary' : 'v4urau-btn v4urau-btn-ghost'} style={{ justifyContent: 'center' }}>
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

      {/* ───────── FAQ-LITE ───────── */}
      <section style={{ background: c.boneDeep, padding: '120px 32px' }}>
        <div style={{ maxWidth: 880, margin: '0 auto' }}>
          <div className="v4urau-eyebrow" style={{ marginBottom: 16, textAlign: 'center' }}>04 / Vragen die we vaak krijgen</div>
          <h2 className="v4urau-display" style={{ fontSize: 48, textAlign: 'center', marginBottom: 56 }}>Eerlijk over wat dit is — en wat niet.</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              { q: 'Is dit nu coaching of een webshop?', a: 'Het is een platform. Coaching is de eerste pijler die staat. Shop, members/affiliates, partners, events en tools & extra bouwen we publiek mee op — je krijgt vroege toegang als lid.' },
              { q: 'Waarom de naam V4U / Vforunity.be?', a: 'V staat voor Verweven, Victory, Vigilance, Veritas. 4 voor stabiel fundament. Unity voor eendracht. Vforunity.be is het thuis van die filosofie.' },
              { q: 'Vervangt dit traditionele therapie?', a: 'Nee. We werken náást reguliere zorg, niet erin. Voor wie meer nodig heeft dan één uur per maand, en voor wie therapie niet werkte zoals het bij mij niet werkte.' },
              { q: 'Wat als ik enkel iets wil kopen, geen lid?', a: 'Mag. De shop is straks toegankelijk voor iedereen — leden krijgen alleen voordeligere prijzen en cashback-multiplier.' },
              { q: 'Hoe word ik partner of consulent?', a: 'Vanaf Q4 2026 — schrijf je nu in voor de wachtlijst, dan krijg je first-mover voorwaarden.' }
            ].map((item, i) => (
              <details key={i} style={{ borderTop: `1px solid ${c.border}`, padding: '24px 0' }}>
                <summary style={{ cursor: 'pointer', fontSize: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', listStyle: 'none' }}>
                  <span>{item.q}</span>
                  <Plus size={18} color={c.blue} />
                </summary>
                <p style={{ marginTop: 16, fontSize: 15, lineHeight: 1.65, color: c.warm }}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FINAL CTA ───────── */}
      <section style={{ background: c.ink, color: c.bone, padding: '140px 32px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 30%, ${c.blue}55, transparent 60%), radial-gradient(circle at 80% 70%, ${c.blueTint}33, transparent 50%)` }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 800, margin: '0 auto' }}>
          <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: c.blueTint, marginBottom: 24 }}>VFORUNITY.BE · DE BEWEGING</div>
          <h2 className="v4urau-display" style={{ fontSize: 'clamp(48px, 5.5vw, 80px)', marginBottom: 32 }}>
            Word vandaag <span className="v4urau-italic" style={{ color: c.blueTint }}>lid</span> van het platform.
          </h2>
          <p style={{ fontSize: 19, lineHeight: 1.55, color: c.bone + 'CC', marginBottom: 40, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
            Coaching is live. Shop, members/affiliates, partners en events bouwen we publiek mee op — leden bouwen mee, krijgen vroege toegang en delen mee in de groei.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-primary" style={{ padding: '18px 28px', fontSize: 15 }}>Word lid <ArrowRight size={16} /></a>
            <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-ghost" style={{ padding: '18px 28px', fontSize: 15, color: c.bone, borderColor: 'rgba(244,241,234,0.3)' }}>Plan kennismaking</a>
          </div>
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer style={{ background: c.inkDeep, color: c.bone, padding: '80px 32px 40px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 40, marginBottom: 56 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <img src="/v4u-badge-white.png" alt="" aria-hidden="true" style={{ width: 36, height: 36, display: 'block' }} />
                <img src="/v4u-logo.png" alt="V4U" style={{ height: 28, width: 'auto', display: 'block', filter: 'invert(1) brightness(2)' }} />
              </div>
              <p style={{ fontSize: 13, color: c.bone + '99', lineHeight: 1.6 }}>Een lifestyle-platform voor wie de cyclus wil doorbreken. Coaching, shop, members/affiliates, partners en events op één plek.</p>
            </div>
            {[
              { title: 'Platform', links: ['Lifestyle Coaching', 'Shop', 'Members/Affiliates', 'Partners', 'Events', 'Tools & Extra'] },
              { title: 'Filosofie', links: ['V · 4 · Unity', 'Founder-verhaal', 'Roadmap', 'Manifest'] },
              { title: 'Word lid', links: ['Vrij account', 'Member', 'Inner Circle', 'Partner worden', 'Consulent worden'] },
              { title: 'Contact', links: ['hello@vforunity.be', 'KBO 0XXX.XXX.XXX', 'België & Nederland'] }
            ].map((col) => (
              <div key={col.title}>
                <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.secMuted, marginBottom: 16 }}>{col.title.toUpperCase()}</div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {col.links.map((l) => (
                    <li key={l}><a href="#" style={{ color: c.bone + 'CC', textDecoration: 'none', fontSize: 14 }}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ paddingTop: 32, borderTop: `1px solid rgba(244,241,234,0.1)`, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, fontSize: 12, color: c.bone + '88' }}>
            <span>© 2026 V for Unity · vforunity.be · Alle rechten voorbehouden</span>
            <span className="v4urau-mono" style={{ letterSpacing: '0.15em' }}>VERWEVEN · STABIEL · SAMEN</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default V4UAurora;
