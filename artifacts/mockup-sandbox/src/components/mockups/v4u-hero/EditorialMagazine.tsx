import { ArrowUpRight, ArrowRight } from "lucide-react";

const c = {
  ink: "#0A1838",
  inkDeep: "#06122A",
  bone: "#EEF3FF",
  blue: "#2E5BE6",
  blueTint: "#A8C0FF",
  warm: "#3A4768",
  sec: "#6E83B8",
  border: "rgba(46, 91, 230, 0.18)",
};

const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap";

const BEVESTIGING_URL = "/v4u-bevestiging/";

export function EditorialMagazine() {
  const pijlers = [
    "Lifestyle Coaching",
    "Shop",
    "Members & Affiliates",
    "Partners",
    "Events",
    "Tools & Extra",
  ];

  return (
    <>
      <link rel="stylesheet" href={FONTS_HREF} />
      <section
        style={{
          minHeight: "100vh",
          fontFamily: "'Inter', system-ui, sans-serif",
          color: c.ink,
          background:
            "linear-gradient(180deg, #F4F7FF 0%, #E6EEFF 45%, #D6E3FF 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Aurora radial washes */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: `
              radial-gradient(ellipse 65% 38% at 12% 10%, rgba(168, 192, 255, 0.55), transparent 65%),
              radial-gradient(ellipse 55% 45% at 88% 18%, rgba(107, 91, 217, 0.28), transparent 60%),
              radial-gradient(ellipse 75% 50% at 60% 95%, rgba(46, 91, 230, 0.18), transparent 65%),
              radial-gradient(ellipse 45% 35% at 95% 75%, rgba(0, 200, 255, 0.20), transparent 60%)
            `,
            filter: "blur(2px)",
          }}
        />

        {/* Top masthead bar */}
        <header
          style={{
            position: "relative",
            zIndex: 1,
            borderBottom: `1px solid ${c.border}`,
            padding: "22px 56px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img
              src="/__mockup/v4u-badge.png"
              alt="V4U"
              style={{ height: 36, width: 36, display: "block" }}
            />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.28em",
                color: c.blue,
                textTransform: "uppercase",
              }}
            >
              V For Unity · Vforunity.be
            </span>
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              letterSpacing: "0.28em",
              color: c.warm,
              textTransform: "uppercase",
            }}
          >
            Editie 01 — Mei 2026 — In opbouw
          </div>
        </header>

        {/* Main editorial content */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: 1320,
            margin: "0 auto",
            padding: "140px 56px 120px",
          }}
        >
          {/* 12-col grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(12, 1fr)",
              gap: 32,
              alignItems: "start",
            }}
          >
            {/* Eyebrow row spanning 12 */}
            <div
              style={{
                gridColumn: "1 / span 12",
                display: "flex",
                alignItems: "center",
                gap: 18,
                marginBottom: 56,
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  letterSpacing: "0.32em",
                  color: c.blue,
                  textTransform: "uppercase",
                }}
              >
                № 01
              </span>
              <span
                aria-hidden
                style={{
                  flex: 1,
                  height: 1,
                  background: c.border,
                  maxWidth: 120,
                }}
              />
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11,
                  letterSpacing: "0.28em",
                  color: c.warm,
                  textTransform: "uppercase",
                }}
              >
                Een Lifestyle-Platform Uit Vlaanderen
              </span>
            </div>

            {/* HEADLINE — spans 9 cols */}
            <h1
              style={{
                gridColumn: "1 / span 9",
                fontFamily: "'Instrument Serif', 'Times New Roman', serif",
                fontWeight: 400,
                fontSize: "clamp(72px, 11vw, 184px)",
                lineHeight: 0.93,
                letterSpacing: "-0.025em",
                margin: 0,
                color: c.ink,
              }}
            >
              <span
                style={{
                  float: "left",
                  fontSize: "1.18em",
                  lineHeight: 0.85,
                  paddingRight: "0.05em",
                  paddingTop: "0.02em",
                  color: c.ink,
                }}
              >
                E
              </span>
              en stille
              <br />
              tegenbeweging,
              <br />
              <span
                style={{
                  fontStyle: "italic",
                  color: c.blue,
                }}
              >
                verweven
              </span>{" "}
              tot één geheel.
            </h1>

            {/* Caption / metadata column — spans 3 */}
            <aside
              style={{
                gridColumn: "10 / span 3",
                paddingTop: 18,
                borderTop: `1px solid ${c.border}`,
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  letterSpacing: "0.28em",
                  color: c.blue,
                  textTransform: "uppercase",
                }}
              >
                Thesis
              </div>
              <p
                style={{
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: "italic",
                  fontSize: 22,
                  lineHeight: 1.35,
                  color: c.warm,
                  margin: 0,
                }}
              >
                "Gezond leven mag geen luxegoed worden. We bouwen één weefsel —
                coaching, voeding, beweging, gemeenschap — waar de prijs samen
                gedragen wordt."
              </p>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  letterSpacing: "0.22em",
                  color: c.sec,
                  textTransform: "uppercase",
                }}
              >
                — De oprichter, Antwerpen
              </div>
            </aside>
          </div>

          {/* Thin rule */}
          <div
            style={{
              height: 1,
              background: c.ink,
              opacity: 0.85,
              margin: "112px 0 36px",
            }}
          />

          {/* Footer-row: pijlers + CTA */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(12, 1fr)",
              gap: 32,
              alignItems: "start",
            }}
          >
            <div style={{ gridColumn: "1 / span 8" }}>
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  letterSpacing: "0.28em",
                  color: c.blue,
                  textTransform: "uppercase",
                  marginBottom: 14,
                }}
              >
                In dit nummer · Zes pijlers, één lidmaatschap
              </div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: c.warm,
                  margin: 0,
                  maxWidth: 720,
                }}
              >
                {pijlers.map((p, i) => (
                  <span key={p}>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 10,
                        color: c.blue,
                        marginRight: 6,
                        letterSpacing: "0.1em",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{ color: c.ink }}>{p}</span>
                    {i < pijlers.length - 1 && (
                      <span
                        style={{
                          color: c.sec,
                          margin: "0 14px",
                          opacity: 0.6,
                        }}
                      >
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>

            <div
              style={{
                gridColumn: "9 / span 4",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 18,
              }}
            >
              <a
                href={BEVESTIGING_URL}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "16px 26px",
                  border: `1px solid ${c.ink}`,
                  borderRadius: 999,
                  textDecoration: "none",
                  color: c.ink,
                  fontSize: 14,
                  fontWeight: 500,
                  fontFamily: "'Inter', sans-serif",
                  background: "transparent",
                  transition: "background 0.2s, color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = c.ink;
                  e.currentTarget.style.color = c.bone;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = c.ink;
                }}
              >
                Bevestig je plaats
                <ArrowUpRight size={16} strokeWidth={1.6} />
              </a>
              <a
                href="#pijlers"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: "'Instrument Serif', serif",
                  fontStyle: "italic",
                  fontSize: 20,
                  color: c.blue,
                  textDecoration: "none",
                  borderBottom: `1px solid ${c.blue}`,
                  paddingBottom: 2,
                }}
              >
                Lees verder over de zes pijlers
                <ArrowRight size={16} strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Bottom folio */}
          <div
            style={{
              marginTop: 80,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 10,
              letterSpacing: "0.28em",
              color: c.sec,
              textTransform: "uppercase",
            }}
          >
            <span>Vforunity.be</span>
            <span>Folio 01 / VI</span>
            <span>Verweven · Veritas · Victory</span>
          </div>
        </div>
      </section>
    </>
  );
}
