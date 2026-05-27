import React from 'react';
import Link from 'next/link';
import { Brain, Barbell, Carrot, Target, MoonStars, Tree, ArrowRight, Coins, Compass, MapPin } from '@phosphor-icons/react/dist/ssr';
import { c } from '../_lib/tokens';
import { SectionHeader, Accent } from './_SectionHeader';
import { CoachingIntakeButton } from '../_components/CoachingIntakeButton';

const pillars = [
  { icon: Brain, label: 'Mentaal', desc: 'Stress, focus, mindset, identiteit' },
  { icon: Barbell, label: 'Fysiek', desc: 'Beweging, kracht, herstel, energie' },
  { icon: Carrot, label: 'Voeding', desc: "Persoonlijke schema's afgestemd op jouw leven" },
  { icon: Target, label: 'Sport & doelen', desc: 'Voor wie traint met richting' },
  { icon: MoonStars, label: 'Slaap & herstel', desc: 'De basis van alles' },
  { icon: Tree, label: 'Longevity', desc: 'Bouwen voor de lange duur' },
];

const principes = [
  {
    icon: Coins,
    title: 'Cashback op je coaching',
    body: 'Wat je investeert in jezelf bouwt mee aan je cashback-saldo binnen het V4U-lidmaatschap. Iets wat we vandaag nog niet zien in deze sector.',
  },
  {
    icon: Compass,
    title: 'Eerlijke doorverwijzing',
    body: 'Als wij niet de juiste persoon zijn, verwijzen we door naar wie het wél is — ook als daar voor ons niets aan verdient.',
  },
  {
    icon: MapPin,
    title: 'Start in Vlaanderen',
    body: 'Persoonlijke intake start in Vlaanderen, opvolging gebeurt online via beschikbare kanalen. Verdere uitbreiding volgt.',
  },
];

export function PillarCoaching() {
  return (
    <section id="coaching" className="v4urau-section">
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionHeader
          eyebrow="Pijler 01 · Live"
          title={<>Lifestyle & <Accent>Longevity</Accent> Coaching</>}
          intro="Eén gedeelde reis. Reset eerst — terug naar wie je werkelijk bent. Daarna ontdek je je echte mogelijkheden, en bouwen we verder op het thema dat er voor jou toe doet: loopbaan, burn-out, energie & performance, of balans als ondernemer."
          size="lg"
        />
        <div className="v4urau-hscroll-hint">← veeg →</div>
        <div className="v4urau-grid-3 v4urau-hscroll">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.label} className="v4urau-card">
                <Icon size={24} color={c.yellow} weight="duotone" />
                <div style={{ marginTop: 16, fontSize: 17, fontWeight: 500 }}>{p.label}</div>
                <p style={{ marginTop: 6, fontSize: 14, color: c.warm, lineHeight: 1.5 }}>{p.desc}</p>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 48,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 24,
          }}
        >
          {principes.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                style={{
                  paddingTop: 20,
                  borderTop: `1px solid ${c.border}`,
                }}
              >
                <Icon size={20} color={c.yellow} weight="duotone" />
                <div
                  className="v4urau-mono"
                  style={{ marginTop: 12, fontSize: 11, letterSpacing: '0.18em', color: c.blue, textTransform: 'uppercase' }}
                >
                  {p.title}
                </div>
                <p style={{ marginTop: 8, fontSize: 14, color: c.warm, lineHeight: 1.55 }}>{p.body}</p>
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
