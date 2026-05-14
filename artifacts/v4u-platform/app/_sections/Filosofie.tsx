import React from 'react';
import { c } from '../_lib/tokens';

const rows = [
  { k: 'V', meaning: 'Veritas · Verbondenheid · Vertrouwen · Verantwoordelijkheid', body: 'De vier waarden waar het platform op rust: waarheid en oorzaak, eerlijkheid en respect — voor wie we zijn, wat we doen en met wie we werken.' },
  { k: '4', meaning: 'Stabiliteit · Structuur · Discipline · Aarding', body: 'Het cijfer dat in astrologie en tarot voor een solide fundament staat. Geen quick fixes — een huis dat blijft staan, ook als het stormt.' },
  { k: 'Unity', meaning: 'Eendracht · Samen sterker · Voor de lange duur', body: 'Een netwerk dat samen leert, samen kiest en samen bouwt aan een gezonde lifestyle — over meerdere generaties heen.' },
];

export function Filosofie() {
  return (
    <section className="v4urau-section">
      <div className="v4urau-stack-2" style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div>
          <div className="v4urau-eyebrow" style={{ marginBottom: 16 }}>00 / De Filosofie</div>
          <h2 className="v4urau-display v4urau-h2-lg">V · 4 · Unity</h2>
        </div>
        <div style={{ display: 'grid', gap: 28 }}>
          {rows.map((row) => (
            <div
              key={row.k}
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(56px, 80px) 1fr',
                gap: 'clamp(20px, 3vw, 32px)',
                paddingBottom: 28,
                borderBottom: `1px solid ${c.border}`,
              }}
            >
              <div className="v4urau-display" style={{ fontSize: 'clamp(40px, 5vw, 56px)', color: c.blue, lineHeight: 1 }}>{row.k}</div>
              <div style={{ minWidth: 0 }}>
                <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue, marginBottom: 10 }}>
                  {row.meaning.toUpperCase()}
                </div>
                <p style={{ fontSize: 'clamp(15px, 1.3vw, 17px)', lineHeight: 1.6, color: c.warm }}>{row.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
