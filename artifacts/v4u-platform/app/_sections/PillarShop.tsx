import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { c, BEVESTIGING_URL } from '../_lib/tokens';
import { shopCats } from '../_lib/data';
import { SectionHeader, AccentLight } from './_SectionHeader';

export function PillarShop() {
  return (
    <section id="shop" className="v4urau-section" style={{ background: c.ink, color: c.bone }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="Pijler 02 · Q3 2026"
          title={<>De <AccentLight>Webshop</AccentLight>.</>}
          intro={<>Producten die we zelf gebruiken en aanraden. Streng gecureerd. Voor leden tot <span style={{ color: c.blueTint }}>−25%</span> + cashback-punten op elke aankoop.</>}
          size="lg"
          dark
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 1,
            background: 'rgba(244, 241, 234, 0.18)',
            border: `1px solid rgba(244, 241, 234, 0.18)`,
          }}
        >
          {shopCats.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.label} className="v4urau-shop-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Icon size={22} color={c.blueTint} strokeWidth={1.6} />
                  <div className="v4urau-mono" style={{ fontSize: 11, color: c.secMuted }}>vanaf {p.from}</div>
                </div>
                <div className="v4urau-display" style={{ fontSize: 26 }}>{p.label}</div>
                <p style={{ fontSize: 14, color: c.bone + 'AA', lineHeight: 1.5, flex: 1 }}>{p.desc}</p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: 12,
                    borderTop: `1px solid rgba(244,241,234,0.12)`,
                  }}
                >
                  <span className="v4urau-mono" style={{ fontSize: 10, color: c.blueTint, letterSpacing: '0.18em' }}>
                    LEDEN −15%
                  </span>
                  <ArrowUpRight size={16} color={c.bone} />
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 56 }}>
          <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-primary">
            Schrijf je in voor de shop-launch <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
