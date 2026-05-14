import React from 'react';
import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr';
import { c } from '../_lib/tokens';
import { ecoCards } from '../_lib/data';
import { SectionHeader, Accent } from './_SectionHeader';

export function Ecosystem() {
  return (
    <section id="platform" className="v4urau-section" style={{ background: c.boneDeep }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="01 / Het Ecosysteem"
          title={<>Eén lidmaatschap, <Accent>zes pijlers</Accent> die elkaar dragen.</>}
          intro="Zes pijlers, gelijkwaardig. Eén staat al, vijf bouwen we publiek mee op — allemaal in dezelfde cyclus, allemaal in één lidmaatschap."
          layout="split"
          size="xl"
        />

        <div className="v4urau-hscroll-hint">← veeg →</div>
        <div className="v4urau-grid-3 v4urau-hscroll">
          {ecoCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.num} className="v4urau-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: c.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={22} color={c.bone} weight="duotone" />
                  </div>
                  <div className="v4urau-mono" style={{ fontSize: 11, color: c.sec, letterSpacing: '0.15em' }}>{card.num}</div>
                </div>
                <div className="v4urau-display" style={{ fontSize: 28 }}>{card.title}</div>
                <p style={{ fontSize: 15, lineHeight: 1.55, color: c.warm, flex: 1 }}>{card.body}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: `1px solid ${c.border}` }}>
                  <span className="v4urau-mono" style={{ fontSize: 11, color: card.tag === 'Live' ? c.blue : c.sec, letterSpacing: '0.15em' }}>
                    {card.tag.toUpperCase()}
                  </span>
                  <ArrowUpRight size={16} color={c.ink} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
