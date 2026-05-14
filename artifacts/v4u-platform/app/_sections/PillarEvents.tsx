import React from 'react';
import { ArrowUpRight, MapPin, Utensils } from 'lucide-react';
import { c } from '../_lib/tokens';
import { events } from '../_lib/data';

export function PillarEvents() {
  return (
    <section id="events" style={{ padding: '120px 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
          <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue }}>
            PIJLER 05 · 2027
          </div>
          <h2 className="v4urau-display" style={{ fontSize: 56 }}>Events & Catering</h2>
        </div>
        <p style={{ fontSize: 18, lineHeight: 1.55, color: c.warm, maxWidth: 680, marginBottom: 56 }}>
          Seminars, retreats en community-bijeenkomsten. Met onze eigen KBO-traiteur kunnen we ook feesten en externe events catereren.
        </p>

        <div style={{ display: 'grid', gap: 0, border: `1px solid ${c.borderStrong}`, borderRadius: 16, overflow: 'hidden' }}>
          {events.map((e, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: '120px 1fr auto auto',
                alignItems: 'center',
                padding: '28px 32px',
                borderBottom: i < events.length - 1 ? `1px solid ${c.border}` : 'none',
                gap: 24,
                background: c.surface,
              }}
            >
              <div>
                <div className="v4urau-display" style={{ fontSize: 36, lineHeight: 1 }}>{e.date}</div>
                <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.15em', color: c.blue, marginTop: 4 }}>
                  {e.month} · 2026
                </div>
              </div>
              <div>
                <div style={{ fontSize: 19, fontWeight: 500, marginBottom: 4 }}>{e.type}</div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: c.warm }}>
                  <MapPin size={13} color={c.sec} /> {e.city}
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
            padding: '24px 32px',
            background: c.boneDeep,
            borderRadius: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <Utensils size={20} color={c.blue} />
          <div style={{ flex: 1 }}>
            <strong style={{ fontSize: 15 }}>Catering V4U — KBO geregistreerd.</strong>
            <span style={{ color: c.warm, fontSize: 14, marginLeft: 6 }}>
              Voor onze eigen events én voor externe feesten, recepties en bedrijfsmomenten.
            </span>
          </div>
          <a href="#" className="v4urau-link" style={{ fontSize: 14 }}>
            Aanvraag indienen →
          </a>
        </div>
      </div>
    </section>
  );
}
