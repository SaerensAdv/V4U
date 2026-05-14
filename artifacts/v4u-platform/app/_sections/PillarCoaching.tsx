import React from 'react';
import Link from 'next/link';
import { Brain, Barbell, Carrot, Target, MoonStars, Tree, ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { c } from '../_lib/tokens';
import { SectionHeader, Accent } from './_SectionHeader';
import { CoachingIntakeButton } from '../_components/CoachingIntakeButton';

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
        <div className="v4urau-hscroll-hint">← veeg →</div>
        <div className="v4urau-grid-3 v4urau-hscroll">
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
        <div style={{ marginTop: 40, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px' }}>
          <CoachingIntakeButton />
          <Link href="/coaching" className="v4urau-ed-cta-text">
            Lees meer over coaching <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
