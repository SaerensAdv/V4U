import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Circle,
  Brain,
  ShoppingBag,
  UsersThree,
  Handshake,
  CalendarHeart,
  Toolbox,
} from '@phosphor-icons/react/dist/ssr';
import { c, BEVESTIGING_URL } from '../_lib/tokens';

const EcoRing = () => {
  const pillars = [
    { label: 'COACHING', icon: Brain },
    { label: 'SHOP', icon: ShoppingBag },
    { label: 'MEMBERS', icon: UsersThree },
    { label: 'PARTNERS', icon: Handshake },
    { label: 'EVENTS', icon: CalendarHeart },
    { label: 'TOOLS', icon: Toolbox },
  ];
  const R = 158;
  const cx = 220;
  const cy = 220;

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 460, aspectRatio: '1', margin: '0 auto' }}>
      <svg
        viewBox="0 0 440 440"
        style={{ width: '100%', height: 'auto', display: 'block' }}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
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

        <g>
          <circle cx={cx} cy={cy} r="62" fill={c.yellow} />
          <image
            href="/v4u-badge.png"
            x={cx - 56}
            y={cy - 56}
            width="112"
            height="112"
            preserveAspectRatio="xMidYMid meet"
          />
          <text
            x={cx}
            y={cy + 80}
            textAnchor="middle"
            fill={c.blue}
            style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 8, letterSpacing: '0.3em' }}
          >
            VFORUNITY.BE
          </text>
        </g>
      </svg>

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
              fontFamily: 'var(--font-mono), monospace',
              fontSize: 10,
              letterSpacing: '0.18em',
              color: c.ink,
              boxShadow: '0 2px 10px rgba(11, 26, 46, 0.08)',
            }}
          >
            <Icon size={14} color={c.yellow} weight="duotone" />
            {p.label}
          </div>
        );
      })}
    </div>
  );
};

export function Hero() {
  return (
    <section
      style={{
        padding: 'clamp(48px, 8vw, 80px) clamp(20px, 4vw, 32px) clamp(72px, 10vw, 120px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="v4urau-hero-grid">
        <div>
          <div className="v4urau-pill" style={{ marginBottom: 28, maxWidth: '100%' }}>
            <Circle size={10} color={c.yellow} weight="fill" />{' '}
            <span className="v4urau-mono v4urau-pill-text" style={{ letterSpacing: '0.18em', color: c.warm }}>
              VFORUNITY.BE<span className="v4urau-pill-text-long"> · EEN PLATFORM IN OPBOUW</span> · 6 PIJLERS
            </span>
          </div>

          <div
            className="v4urau-mono v4urau-italic"
            style={{ fontSize: 12, letterSpacing: '0.22em', color: c.blue, marginBottom: 18, textTransform: 'uppercase' }}
          >
            Create your future together
          </div>

          <h1
            className="v4urau-display"
            style={{ fontSize: 'clamp(40px, 6vw, 84px)', marginBottom: 28, textWrap: 'balance' as const }}
          >
            Wij bouwen uw toekomst{' '}
            <span className="v4urau-italic" style={{ color: c.blue }}>
              samen
            </span>
            .
          </h1>

          <p style={{ fontSize: 'clamp(16px, 1.5vw, 20px)', lineHeight: 1.55, color: c.warm, marginBottom: 36, maxWidth: 540 }}>
            Vforunity.be bundelt lifestyle coaching, een eigen shop, een members & affiliates-programma, partners en
            events in één lidmaatschap. Persoonlijke begeleiding voor lichaam en geest — gebouwd op waarheid, eerlijkheid en respect.
          </p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 48 }}>
            <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-primary">
              Word lid <ArrowRight size={16} />
            </a>
            <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-ghost">
              Verken het platform <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="v4urau-stats-grid">
            {[
              { k: '6', v: 'pijlers in opbouw' },
              { k: '1', v: 'lidmaatschap' },
              { k: '∞', v: 'leden-cashback' },
            ].map((s) => (
              <div key={s.v}>
                <div
                  className="v4urau-display"
                  style={{ fontSize: 'clamp(30px, 3.5vw, 38px)', fontVariantNumeric: 'tabular-nums' }}
                >
                  {s.k}
                </div>
                <div
                  className="v4urau-mono"
                  style={{ fontSize: 11, letterSpacing: '0.15em', color: c.blue, marginTop: 4 }}
                >
                  {s.v.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <EcoRing />
        </div>
      </div>
    </section>
  );
}
