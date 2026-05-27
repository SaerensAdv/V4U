import React from 'react';
import { Plus } from '@phosphor-icons/react/dist/ssr';
import { c } from '../_lib/tokens';
import { faqItems } from '../_lib/data';
import { SectionHeader, Accent } from './_SectionHeader';

export function Faq() {
  return (
    <section className="v4urau-section" style={{ background: c.boneDeep }}>
      <div style={{ maxWidth: 880, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="04 / Vragen die we vaak krijgen"
          title={<>Eerlijk over wat dit <Accent>is</Accent> — en wat niet.</>}
          layout="center"
          size="md"
        />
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
                <Plus size={18} color={c.yellow} />
              </summary>
              <p style={{ marginTop: 16, fontSize: 15, lineHeight: 1.65, color: c.warm }}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
