import React from 'react';
import { Plus } from 'lucide-react';
import { c } from '../_lib/tokens';
import { faqItems } from '../_lib/data';

export function Faq() {
  return (
    <section className="v4urau-section" style={{ background: c.boneDeep }}>
      <div style={{ maxWidth: 880, margin: '0 auto' }}>
        <div className="v4urau-eyebrow" style={{ marginBottom: 16, textAlign: 'center' }}>
          04 / Vragen die we vaak krijgen
        </div>
        <h2 className="v4urau-display v4urau-h2-md" style={{ textAlign: 'center', marginBottom: 56 }}>
          Eerlijk over wat dit is — en wat niet.
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {faqItems.map((item, i) => (
            <details key={i} style={{ borderTop: `1px solid ${c.border}`, padding: '24px 0' }}>
              <summary
                style={{
                  cursor: 'pointer',
                  fontSize: 18,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  listStyle: 'none',
                }}
              >
                <span>{item.q}</span>
                <Plus size={18} color={c.blue} />
              </summary>
              <p style={{ marginTop: 16, fontSize: 15, lineHeight: 1.65, color: c.warm }}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
