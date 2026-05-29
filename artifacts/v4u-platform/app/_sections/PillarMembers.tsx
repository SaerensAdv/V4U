import React from 'react';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { c, BEVESTIGING_URL } from '../_lib/tokens';
import { cashbackSteps } from '../_lib/data';
import { SectionHeader, Accent } from './_SectionHeader';

export function PillarMembers() {
  return (
    <section id="members-affiliates" className="v4urau-section">
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div className="v4urau-stack-equal" style={{ marginBottom: 'clamp(56px, 7vw, 80px)' }}>
          <div style={{ minWidth: 0 }}>
            <SectionHeader
              eyebrow="Pijler 03 · Binnenkort"
              title={<>Members & <Accent>Affiliates</Accent>.</>}
              intro={<>Eén lidmaatschap met ledenkortingen, Unity-cashback en het ambassador-programma. Wat je in coaching en producten stopt, bouwt mee aan je saldo. <em>Samen sterker, voor de lange duur.</em></>}
              size="xl"
              tight
            />
            <p style={{ fontSize: 'clamp(15px, 1.3vw, 16px)', lineHeight: 1.6, color: c.warm, maxWidth: 540 }}>
              Spaar punten via shop-aankopen, coaching en partner-winkels. Breng als affiliate nieuwe leden aan en deel mee in de groei. Verzilver als korting of vanaf 5.000 punten cash uit.
            </p>
          </div>

          <div style={{ position: 'relative', aspectRatio: '1', maxWidth: 420, margin: '0 auto', width: '100%' }}>
            <svg viewBox="0 0 360 360" style={{ width: '100%', height: 'auto', display: 'block' }} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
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
              {[3, 2, 1, 0].map((i) => (
                <ellipse
                  key={i}
                  cx="180"
                  cy={140 + i * 30}
                  rx="115"
                  ry="22"
                  fill={i === 0 ? 'url(#v4urau-coin)' : c.surface}
                  stroke={c.ink}
                  strokeWidth="1.5"
                />
              ))}
              {[3, 2, 1, 0].map((i) => (
                <line key={`l${i}`} x1="65" y1={140 + i * 30} x2="65" y2={162 + i * 30} stroke={c.ink} strokeWidth="1.5" />
              ))}
              {[3, 2, 1, 0].map((i) => (
                <line key={`r${i}`} x1="295" y1={140 + i * 30} x2="295" y2={162 + i * 30} stroke={c.ink} strokeWidth="1.5" />
              ))}
              <text
                x="180"
                y="148"
                textAnchor="middle"
                fill={c.bone}
                style={{ fontFamily: 'var(--font-display), serif', fontSize: 28, fontStyle: 'italic' }}
              >
                +50
              </text>
              <text
                x="180"
                y="282"
                textAnchor="middle"
                fill={c.warm}
                className="v4urau-mono"
                style={{ fontSize: 11, letterSpacing: '0.2em' }}
              >
                UNITY POINTS
              </text>
            </svg>
            <div
              style={{ position: 'absolute', top: '8%', right: '6%', background: c.ink, color: c.bone, padding: '6px 12px', borderRadius: 999, fontSize: 11 }}
              className="v4urau-mono"
            >
              +120 PT
            </div>
            <div
              style={{ position: 'absolute', bottom: '12%', left: '4%', background: c.blue, color: c.surface, padding: '6px 12px', borderRadius: 999, fontSize: 11 }}
              className="v4urau-mono"
            >
              −€18 KORTING
            </div>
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

        <div style={{ marginTop: 40 }}>
          <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-primary">
            Word lid en spaar mee <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
