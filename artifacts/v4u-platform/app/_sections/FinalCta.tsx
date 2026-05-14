import React from 'react';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { c, BEVESTIGING_URL } from '../_lib/tokens';
import { SectionHeader, AccentLight } from './_SectionHeader';

export function FinalCta() {
  return (
    <section
      className="v4urau-section"
      style={{
        background: c.ink,
        color: c.bone,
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
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 800, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="Vforunity.be · De beweging"
          title={<>Word vandaag <AccentLight>lid</AccentLight> van het platform.</>}
          intro="Coaching is live. Shop, members/affiliates, partners en events bouwen we publiek mee op — leden bouwen mee, krijgen vroege toegang en delen mee in de groei."
          layout="center"
          size="xl"
          dark
        />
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
