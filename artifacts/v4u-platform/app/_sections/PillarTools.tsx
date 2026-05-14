import React from 'react';
import { ArrowRight, Compass, Mic, Users } from 'lucide-react';
import { c, BEVESTIGING_URL } from '../_lib/tokens';
import { SectionHeader, Accent } from './_SectionHeader';

const tools = [
  { icon: Compass, title: 'V4U App', desc: 'Coaching, voortgang, voeding en cashback in één plek. Eigen iOS + Android.' },
  { icon: Mic, title: 'V4U Podcast', desc: 'Wekelijkse gesprekken met experten — mentaal, fysiek, ondernemen, longevity.' },
  { icon: Users, title: 'Community-platform', desc: 'Forum, groepen, accountability buddies. Geen socialmedia-modder.' },
];

export function PillarTools() {
  return (
    <section id="tools-extra" className="v4urau-section">
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="Pijler 06 · Later"
          title={<>Tools & <Accent>Extra</Accent></>}
          intro="Een eigen app, podcast en community-platform om de beweging te dragen. Voor wanneer de fundering volledig staat — niet als afleiding, maar als verlenging."
          size="lg"
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {tools.map((t) => {
            const Icon = t.icon;
            return (
              <div key={t.title} className="v4urau-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: c.blue,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={20} color={c.surface} strokeWidth={1.6} />
                </div>
                <div style={{ fontSize: 19, fontWeight: 500 }}>{t.title}</div>
                <p style={{ fontSize: 14, color: c.warm, lineHeight: 1.55 }}>{t.desc}</p>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 40 }}>
          <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-primary">
            Schrijf je in voor early access <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
