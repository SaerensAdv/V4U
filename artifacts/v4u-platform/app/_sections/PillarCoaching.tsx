import React from 'react';
import { ArrowRight, Brain, Barbell, Carrot, Target, MoonStars, Tree } from '@phosphor-icons/react/dist/ssr';
import { c, BEVESTIGING_URL } from '../_lib/tokens';
import { SectionHeader, Accent } from './_SectionHeader';

const pillars = [
  { icon: Brain, label: 'Mentaal', desc: 'Stress, focus, mindset, identiteit' },
  { icon: Barbell, label: 'Fysiek', desc: 'Beweging, kracht, herstel, energie' },
  { icon: Carrot, label: 'Voeding', desc: "Persoonlijke schema's, niet diëten" },
  { icon: Target, label: 'Sport & doelen', desc: 'Voor wie traint met richting' },
  { icon: MoonStars, label: 'Slaap & herstel', desc: 'De basis van alles' },
  { icon: Tree, label: 'Longevity', desc: 'Bouwen voor de lange duur' },
];

export function PillarCoaching() {
  return (
    <section id="coaching" className="v4urau-section">
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="Pijler 01 · Live"
          title={<>Reality <Accent>Lifestyle</Accent> Coaching</>}
          intro="Persoonlijke begeleiding op alle vlakken die elkaar beïnvloeden — voor particulieren én ondernemers."
          size="lg"
        />
        <div className="v4urau-grid-3">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.label} className="v4urau-card">
                <Icon size={24} color={c.blue} weight="duotone" />
                <div style={{ marginTop: 16, fontSize: 17, fontWeight: 500 }}>{p.label}</div>
                <p style={{ marginTop: 6, fontSize: 14, color: c.warm, lineHeight: 1.5 }}>{p.desc}</p>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 40 }}>
          <a href={BEVESTIGING_URL} className="v4urau-btn v4urau-btn-primary">
            Plan een kennismaking <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
