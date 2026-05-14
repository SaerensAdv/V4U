import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { c } from '../_lib/tokens';
import { ecoCards } from '../_lib/data';

export function Ecosystem() {
  return (
    <section id="platform" className="v4urau-section" style={{ background: c.boneDeep }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64, flexWrap: 'wrap', gap: 24 }}>
          <div>
            <div className="v4urau-eyebrow" style={{ marginBottom: 16 }}>01 / Het Ecosysteem</div>
            <h2 className="v4urau-display v4urau-h2-xl" style={{ maxWidth: 800 }}>
              Eén lidmaatschap, <span className="v4urau-italic" style={{ color: c.blue }}>zes pijlers</span> die elkaar dragen.
            </h2>
          </div>
          <p style={{ maxWidth: 320, color: c.warm, fontSize: 16, lineHeight: 1.55 }}>
            Zes pijlers, gelijkwaardig. Eén staat al, vijf bouwen we publiek mee op — allemaal in dezelfde cyclus, allemaal in één lidmaatschap.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 20 }}>
          {ecoCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.num} className="v4urau-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: c.ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={20} color={c.bone} strokeWidth={1.6} />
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
