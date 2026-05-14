import React from 'react';
import { c } from '../_lib/tokens';

const rows = [
  { k: 'V', meaning: 'Verweven · Victory · Vigilance · Veritas', body: 'De vier waarden waar het platform op rust. Eerlijkheid eerst, daarna pas de vorm.' },
  { k: '4', meaning: 'Stabiliteit · Structuur · Discipline · Aarding', body: 'Het cijfer dat in astrologie en tarot voor solide fundament staat. Geen quick fixes — een huis dat blijft staan.' },
  { k: 'Unity', meaning: 'Eendracht · Samen sterker · Tegen inflatie', body: 'Een netwerk dat samen koopt, samen leert, samen de prijs van gezond leven omlaag drukt.' },
];

export function Filosofie() {
  return (
    <section style={{ padding: '120px 32px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 80 }}>
        <div>
          <div className="v4urau-eyebrow" style={{ marginBottom: 16 }}>00 / De Filosofie</div>
          <h2 className="v4urau-display" style={{ fontSize: 56 }}>V · 4 · Unity</h2>
        </div>
        <div style={{ display: 'grid', gap: 28 }}>
          {rows.map((row) => (
            <div
              key={row.k}
              style={{
                display: 'grid',
                gridTemplateColumns: '80px 1fr',
                gap: 32,
                paddingBottom: 28,
                borderBottom: `1px solid ${c.border}`,
              }}
            >
              <div className="v4urau-display" style={{ fontSize: 56, color: c.blue, lineHeight: 1 }}>{row.k}</div>
              <div>
                <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue, marginBottom: 10 }}>
                  {row.meaning.toUpperCase()}
                </div>
                <p style={{ fontSize: 17, lineHeight: 1.6, color: c.warm }}>{row.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
