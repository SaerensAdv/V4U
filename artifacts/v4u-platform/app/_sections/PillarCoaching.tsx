import React from 'react';
import { ArrowRight, Brain, Dumbbell, Apple, Activity, Moon, Sparkles } from 'lucide-react';
import { c, BEVESTIGING_URL } from '../_lib/tokens';

const pillars = [
  { icon: Brain, label: 'Mentaal', desc: 'Stress, focus, mindset, identiteit' },
  { icon: Dumbbell, label: 'Fysiek', desc: 'Beweging, kracht, herstel, energie' },
  { icon: Apple, label: 'Voeding', desc: "Persoonlijke schema's, niet diëten" },
  { icon: Activity, label: 'Sport & doelen', desc: 'Voor wie traint met richting' },
  { icon: Moon, label: 'Slaap & herstel', desc: 'De basis van alles' },
  { icon: Sparkles, label: 'Longevity', desc: 'Bouwen voor de lange duur' },
];

export function PillarCoaching() {
  return (
    <section id="coaching" className="v4urau-section">
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
          <div className="v4urau-mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: c.blue }}>PIJLER 01 · LIVE</div>
          <h2 className="v4urau-display v4urau-h2-lg">Reality Lifestyle Coaching</h2>
        </div>
        <p style={{ fontSize: 'clamp(16px, 1.5vw, 18px)', lineHeight: 1.55, color: c.warm, maxWidth: 680, marginBottom: 56 }}>
          Persoonlijke begeleiding op alle vlakken die elkaar beïnvloeden — voor particulieren én ondernemers.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.label} className="v4urau-card">
                <Icon size={20} color={c.blue} strokeWidth={1.6} />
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
