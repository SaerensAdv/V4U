import React from 'react';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { c, BEVESTIGING_URL } from '../_lib/tokens';
import { partnerRoles } from '../_lib/data';
import { SectionHeader, AccentLight } from './_SectionHeader';

export function PillarPartners() {
  return (
    <section id="partners" className="v4urau-section" style={{ background: c.ink, color: c.bone }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="Pijler 04 · Q4 2026"
          title={<>De <AccentLight>Partners</AccentLight>.</>}
          intro="Winkels, webshops, voedingsconsulenten en studio's die mee-bouwen aan het weefsel. Eén netwerk dat de community bereikt — en mee-deelt in de groei."
          size="xl"
          dark
        />

        <div className="v4urau-hscroll-hint" style={{ color: c.blueTint }}>← veeg →</div>
        <div className="v4urau-hscroll" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {partnerRoles.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.role}
                style={{
                  background: 'transparent',
                  border: `1px solid rgba(244,241,234,0.18)`,
                  borderRadius: 18,
                  padding: 32,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 20,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: c.blue,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={24} color={c.surface} weight="duotone" />
                </div>
                <div className="v4urau-display" style={{ fontSize: 32 }}>{r.role}</div>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: c.bone + 'BB', flex: 1 }}>{r.desc}</p>
                <a
                  href="#"
                  className="v4urau-link"
                  style={{ color: c.blueTint, display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14 }}
                >
                  {r.cta} <ArrowRight size={14} />
                </a>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 48 }}>
          <a
            href={BEVESTIGING_URL}
            className="v4urau-btn v4urau-btn-primary"
          >
            Word partner van V4U <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
