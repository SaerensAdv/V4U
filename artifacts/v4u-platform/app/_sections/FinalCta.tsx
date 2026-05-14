import React from 'react';
import { ArrowRight } from 'lucide-react';
import { c, BEVESTIGING_URL } from '../_lib/tokens';

export function FinalCta() {
  return (
    <section
      style={{
        background: c.ink,
        color: c.bone,
        padding: 'clamp(96px, 12vw, 140px) clamp(20px, 4vw, 32px)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(circle at 50% 30%, ${c.blue}55, transparent 60%), radial-gradient(circle at 80% 70%, ${c.blueTint}33, transparent 50%)`,
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 800, margin: '0 auto' }}>
        <div
          className="v4urau-mono"
          style={{ fontSize: 11, letterSpacing: '0.2em', color: c.blueTint, marginBottom: 24 }}
        >
          VFORUNITY.BE · DE BEWEGING
        </div>
        <h2 className="v4urau-display" style={{ fontSize: 'clamp(48px, 5.5vw, 80px)', marginBottom: 32 }}>
          Word vandaag <span className="v4urau-italic" style={{ color: c.blueTint }}>lid</span> van het platform.
        </h2>
        <p
          style={{
            fontSize: 'clamp(16px, 1.6vw, 19px)',
            lineHeight: 1.55,
            color: c.bone + 'CC',
            marginBottom: 40,
            maxWidth: 560,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          Coaching is live. Shop, members/affiliates, partners en events bouwen we publiek mee op — leden bouwen mee, krijgen vroege toegang en delen mee in de groei.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-primary" style={{ padding: '18px 28px', fontSize: 15 }}>
            Word lid <ArrowRight size={16} />
          </a>
          <a
            href={BEVESTIGING_URL}
            className="v4urau-btn v4urau-btn-ghost"
            style={{ padding: '18px 28px', fontSize: 15, color: c.bone, borderColor: 'rgba(244,241,234,0.3)' }}
          >
            Plan kennismaking
          </a>
        </div>
      </div>
    </section>
  );
}
