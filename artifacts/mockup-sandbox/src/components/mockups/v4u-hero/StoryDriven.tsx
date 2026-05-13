import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  ShoppingBag,
  Users,
  Handshake,
  Calendar,
  Compass,
  CircleDot,
} from 'lucide-react';

const c = {
  ink: '#0A1838',
  inkDeep: '#06122A',
  bone: '#EEF3FF',
  boneDeep: '#DCE5FA',
  surface: '#FFFFFF',
  blue: '#2E5BE6',
  blueDeep: '#1E47C7',
  blueTint: '#A8C0FF',
  sec: '#6E83B8',
  warm: '#3A4768',
  border: 'rgba(46, 91, 230, 0.18)',
};

const BEVESTIGING_URL = '/v4u-bevestiging/';

const pijlers = [
  { num: '01', icon: Brain, title: 'Lifestyle Coaching', desc: 'Mentaal, fysiek, voeding, slaap, sport.', status: 'Live' },
  { num: '02', icon: ShoppingBag, title: 'De Shop', desc: 'Supplementen, sportvoeding, wellness — geselecteerd, niet vergaard.', status: 'Q3 ’26' },
  { num: '03', icon: Users, title: 'Members & Affiliates', desc: 'Eén lidmaatschap met cashback en ambassador-programma.', status: 'Q3 ’26' },
  { num: '04', icon: Handshake, title: 'Partners', desc: 'Winkels, consulenten en studio’s in hetzelfde weefsel.', status: 'Q4 ’26' },
  { num: '05', icon: Calendar, title: 'Events & Catering', desc: 'Seminars, retreats en eigen traiteur (KBO).', status: '2027' },
  { num: '06', icon: Compass, title: 'Tools & Extra', desc: 'Eigen app, podcast en community-platform.', status: 'Later' },
];

export function StoryDriven() {
  return (
    <section
      style={{
        minHeight: '100vh',
        fontFamily: "'Inter', system-ui, sans-serif",
        color: c.ink,
        background:
          'linear-gradient(180deg, #EEF3FF 0%, #DDE7FF 35%, #C9DBFF 75%, #DDE7FF 100%)',
        position: 'relative',
        overflow: 'hidden',
        padding: '64px 32px 96px',
      }}
    >
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
      />

      {/* Aurora washes */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse 70% 40% at 12% 6%, rgba(168,192,255,0.55), transparent 65%),' +
            'radial-gradient(ellipse 60% 45% at 88% 18%, rgba(107,91,217,0.30), transparent 60%),' +
            'radial-gradient(ellipse 80% 50% at 50% 75%, rgba(46,91,230,0.18), transparent 65%),' +
            'radial-gradient(ellipse 50% 40% at 95% 95%, rgba(0,200,255,0.22), transparent 60%)',
          filter: 'blur(1px)',
        }}
      />

      {/* Top bar */}
      <div style={{ position: 'relative', maxWidth: 1280, margin: '0 auto 56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img src="/__mockup/v4u-logo.png" alt="V4U" style={{ height: 30, width: 'auto', display: 'block' }} />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              letterSpacing: '0.22em',
              color: c.blue,
            }}
          >
            V FOR UNITY · VFORUNITY.BE
          </span>
        </div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 14px',
            border: `1px solid ${c.border}`,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.7)',
            backdropFilter: 'blur(8px)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11,
            letterSpacing: '0.16em',
            color: c.warm,
          }}
        >
          <CircleDot size={11} color={c.blue} />
          ESSAY · UITGAVE 01
        </div>
      </div>

      {/* Asymmetric grid */}
      <div
        style={{
          position: 'relative',
          maxWidth: 1280,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.7fr 1fr',
          gap: 80,
          alignItems: 'start',
        }}
      >
        {/* LEFT — narrative column */}
        <div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: c.blue,
              marginBottom: 28,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <span style={{ width: 28, height: 1, background: c.blue, display: 'inline-block' }} />
            Een open brief · november 2025
          </div>

          <h1
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontWeight: 400,
              fontSize: 'clamp(44px, 5.4vw, 76px)',
              lineHeight: 1.05,
              letterSpacing: '-0.015em',
              color: c.ink,
              marginBottom: 36,
              maxWidth: 880,
            }}
          >
            Soms voelt je leven als{' '}
            <span style={{ fontStyle: 'italic', color: c.blue }}>losse stukken</span> —
            werk hier, gezondheid daar, ondernemen weer{' '}
            <span style={{ fontStyle: 'italic', color: c.blue }}>ergens anders</span>.
            V4U brengt het terug bij elkaar.
          </h1>

          {/* Daarom V4U reveal */}
          <div
            style={{
              maxWidth: 640,
              padding: '24px 28px',
              borderLeft: `2px solid ${c.blue}`,
              background: 'rgba(255,255,255,0.55)',
              backdropFilter: 'blur(6px)',
              borderRadius: '0 14px 14px 0',
              marginBottom: 44,
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: c.blue,
                marginBottom: 10,
              }}
            >
              Daarom V4U
            </div>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: c.warm, margin: 0 }}>
              Eén Nederlandstalig lifestyle-platform met zes pijlers die elkaar dragen:
              coaching, shop, leden, partners, events en tools. Geen losse apps, geen
              losse abonnementjes. Eén beweging, in jouw tempo.
            </p>
          </div>

          {/* Facts strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 0,
              borderTop: `1px solid ${c.border}`,
              borderBottom: `1px solid ${c.border}`,
              padding: '18px 0',
              marginBottom: 36,
              maxWidth: 720,
            }}
          >
            {[
              { k: 'PIJLERS', v: '6 — 1 live' },
              { k: 'OPGERICHT', v: 'België · 2025' },
              { k: 'STATUS', v: 'In opbouw' },
              { k: 'TAAL', v: 'Nederlands' },
            ].map((f, i) => (
              <div
                key={f.k}
                style={{
                  paddingLeft: i === 0 ? 0 : 18,
                  borderLeft: i === 0 ? 'none' : `1px solid ${c.border}`,
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                <div style={{ fontSize: 9.5, letterSpacing: '0.22em', color: c.sec, marginBottom: 6 }}>
                  {f.k}
                </div>
                <div style={{ fontSize: 12, letterSpacing: '0.06em', color: c.ink, fontWeight: 500 }}>
                  {f.v}
                </div>
              </div>
            ))}
          </div>

          {/* CTA row */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <a
              href={BEVESTIGING_URL}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '14px 22px',
                borderRadius: 999,
                background: c.blue,
                color: c.surface,
                fontWeight: 500,
                fontSize: 14,
                textDecoration: 'none',
                transition: 'background 0.2s, transform 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = c.blueDeep;
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = c.blue;
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              }}
            >
              Bevestig je interesse <ArrowRight size={16} />
            </a>
            <a
              href="#pijlers"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '14px 22px',
                borderRadius: 999,
                background: 'transparent',
                color: c.ink,
                border: '1px solid rgba(11,26,46,0.25)',
                fontWeight: 500,
                fontSize: 14,
                textDecoration: 'none',
                transition: 'background 0.2s, color 0.2s, border-color 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = c.ink;
                (e.currentTarget as HTMLElement).style.color = c.bone;
                (e.currentTarget as HTMLElement).style.borderColor = c.ink;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
                (e.currentTarget as HTMLElement).style.color = c.ink;
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(11,26,46,0.25)';
              }}
            >
              Lees de zes pijlers <ArrowUpRight size={16} />
            </a>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                letterSpacing: '0.16em',
                color: c.sec,
                marginLeft: 4,
              }}
            >
              ± 2 min leestijd
            </span>
          </div>
        </div>

        {/* RIGHT — magazine TOC */}
        <aside
          id="pijlers"
          style={{
            position: 'relative',
            background: 'rgba(255,255,255,0.65)',
            backdropFilter: 'blur(10px)',
            border: `1px solid ${c.border}`,
            borderRadius: 18,
            padding: '28px 28px 18px',
            boxShadow: '0 20px 50px -28px rgba(11,26,46,0.18)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: 18,
              paddingBottom: 14,
              borderBottom: `1px solid ${c.border}`,
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: c.blue,
              }}
            >
              Inhoudsopgave
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                letterSpacing: '0.18em',
                color: c.sec,
              }}
            >
              06 hoofdstukken
            </span>
          </div>

          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {pijlers.map((p, i) => {
              const Icon = p.icon;
              const isLive = p.status === 'Live';
              return (
                <li
                  key={p.num}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '42px 1fr auto',
                    columnGap: 14,
                    alignItems: 'baseline',
                    padding: '14px 0',
                    borderBottom:
                      i === pijlers.length - 1 ? 'none' : `1px dashed ${c.border}`,
                    cursor: 'pointer',
                    transition: 'background 0.2s, padding 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background =
                      'rgba(168,192,255,0.18)';
                    (e.currentTarget as HTMLElement).style.paddingLeft = '8px';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'transparent';
                    (e.currentTarget as HTMLElement).style.paddingLeft = '0';
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Instrument Serif', serif",
                      fontStyle: 'italic',
                      fontSize: 28,
                      lineHeight: 1,
                      color: c.blue,
                    }}
                  >
                    {p.num}
                  </span>
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        marginBottom: 3,
                      }}
                    >
                      <Icon size={13} color={c.ink} strokeWidth={1.7} />
                      <span
                        style={{
                          fontFamily: "'Instrument Serif', serif",
                          fontSize: 19,
                          color: c.ink,
                          letterSpacing: '-0.005em',
                        }}
                      >
                        {p.title}
                      </span>
                    </div>
                    <div style={{ fontSize: 12.5, lineHeight: 1.45, color: c.warm }}>
                      {p.desc}
                    </div>
                  </div>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 9.5,
                      letterSpacing: '0.18em',
                      color: isLive ? c.blue : c.sec,
                      padding: isLive ? '3px 7px' : 0,
                      border: isLive ? `1px solid ${c.blue}` : 'none',
                      borderRadius: 4,
                      whiteSpace: 'nowrap',
                      alignSelf: 'center',
                    }}
                  >
                    {p.status.toUpperCase()}
                  </span>
                </li>
              );
            })}
          </ul>

          <div
            style={{
              marginTop: 16,
              paddingTop: 14,
              borderTop: `1px solid ${c.border}`,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <img
              src="/__mockup/v4u-badge.png"
              alt=""
              aria-hidden
              style={{ width: 28, height: 28, display: 'block' }}
            />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                letterSpacing: '0.18em',
                color: c.warm,
              }}
            >
              Eén lidmaatschap · zes pijlers · vforunity.be
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default StoryDriven;
