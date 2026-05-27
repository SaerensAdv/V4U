import React from 'react';
import { ArrowRight, ArrowUpRight, MapPin, ForkKnife } from '@phosphor-icons/react/dist/ssr';
import { c, BEVESTIGING_URL } from '../_lib/tokens';
import { events } from '../_lib/data';
import { SectionHeader, Accent } from './_SectionHeader';

export function PillarEvents() {
  return (
    <section id="events" className="v4urau-section">
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="Pijler 05 · 2027"
          title={<><Accent>Events</Accent> & Catering</>}
          intro="Seminars, retreats en community-bijeenkomsten. Met onze eigen KBO-traiteur kunnen we ook feesten en externe events catereren."
          size="lg"
        />

        <div style={{ border: `1px solid ${c.borderStrong}`, borderRadius: 16, overflow: 'hidden' }}>
          {events.map((e, i) => (
            <div key={i} className="v4urau-event-row">
              <div>
                <div className="v4urau-display" style={{ fontSize: 'clamp(28px, 3vw, 36px)', lineHeight: 1 }}>{e.date}</div>
                <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: c.blue, marginTop: 4 }}>
                  {e.month} · 2026
                </div>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 'clamp(16px, 1.5vw, 19px)', fontWeight: 500, marginBottom: 4 }}>{e.type}</div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: c.warm }}>
                  <MapPin size={14} color={c.sec} weight="duotone" /> {e.city}
                </div>
              </div>
              <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: c.sec }}>
                {e.spots.toUpperCase()}
              </div>
              <ArrowUpRight size={20} color={c.ink} />
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 32,
            padding: 'clamp(20px, 2.5vw, 24px) clamp(22px, 3vw, 32px)',
            background: c.boneDeep,
            borderRadius: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <ForkKnife size={22} color={c.yellow} weight="duotone" />
          <div style={{ flex: '1 1 240px', minWidth: 0 }}>
            <strong style={{ fontSize: 15 }}>Catering V4U — KBO geregistreerd.</strong>
            <span style={{ color: c.warm, fontSize: 14, marginLeft: 6 }}>
              Voor onze eigen events én voor externe feesten, recepties en bedrijfsmomenten.
            </span>
          </div>
          <a href="#" className="v4urau-link" style={{ fontSize: 14 }}>
            Aanvraag indienen →
          </a>
        </div>

        <div style={{ marginTop: 40 }}>
          <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-primary">
            Schrijf je in voor de eerste events <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
