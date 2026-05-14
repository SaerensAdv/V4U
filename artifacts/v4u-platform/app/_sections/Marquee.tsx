import React from 'react';
import { c } from '../_lib/tokens';

const words = [
  'Lifestyle & Longevity',
  'Veritas',
  'Verbondenheid',
  'Vertrouwen',
  'Stabiel fundament',
  'Eendracht',
];

export function Marquee() {
  return (
    <section
      style={{
        background: c.ink,
        color: c.bone,
        padding: 'clamp(18px, 2vw, 24px) 0',
        borderTop: `1px solid ${c.border}`,
        borderBottom: `1px solid ${c.border}`,
      }}
      aria-hidden="true"
    >
      <div className="v4urau-marquee">
        <div className="v4urau-marquee-track v4urau-display" style={{ whiteSpace: 'nowrap' }}>
          {[...Array(2)].map((_, j) => (
            <React.Fragment key={j}>
              {words.map((w) => (
                <React.Fragment key={`${j}-${w}`}>
                  <span>{w}</span>
                  <span style={{ color: c.blue }} className="v4urau-italic">·</span>
                </React.Fragment>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
