import { ArrowRight, ChevronDown } from "lucide-react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500&family=JetBrains+Mono:wght@400;500&display=swap');

.v4uhc { font-family: 'Inter', system-ui, sans-serif; color: #0A1838; }
.v4uhc-display { font-family: 'Instrument Serif', serif; font-weight: 400; letter-spacing: -0.025em; line-height: 0.98; }
.v4uhc-italic { font-family: 'Instrument Serif', serif; font-style: italic; font-weight: 400; }
.v4uhc-mono { font-family: 'JetBrains Mono', monospace; }

.v4uhc-orb { position: absolute; border-radius: 9999px; filter: blur(90px); will-change: transform; }
.v4uhc-orb-1 { animation: v4uhc-drift1 22s ease-in-out infinite alternate; }
.v4uhc-orb-2 { animation: v4uhc-drift2 28s ease-in-out infinite alternate; }
.v4uhc-orb-3 { animation: v4uhc-drift3 34s ease-in-out infinite alternate; }
.v4uhc-orb-4 { animation: v4uhc-drift4 26s ease-in-out infinite alternate; }
.v4uhc-breathe { animation: v4uhc-breathe 6s ease-in-out infinite; }
.v4uhc-fade-up { animation: v4uhc-fadeup 1s cubic-bezier(0.22, 1, 0.36, 1) both; }
.v4uhc-bounce { animation: v4uhc-bounce 2.4s ease-in-out infinite; }

@keyframes v4uhc-drift1 { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(60px,-40px) scale(1.15); } }
@keyframes v4uhc-drift2 { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(-80px,50px) scale(1.1); } }
@keyframes v4uhc-drift3 { 0% { transform: translate(0,0) scale(0.95); } 100% { transform: translate(40px,60px) scale(1.2); } }
@keyframes v4uhc-drift4 { 0% { transform: translate(0,0) scale(1.05); } 100% { transform: translate(-50px,-30px) scale(0.95); } }
@keyframes v4uhc-breathe { 0%,100% { opacity: 1; } 50% { opacity: 0.85; } }
@keyframes v4uhc-fadeup { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
@keyframes v4uhc-bounce { 0%,100% { transform: translateY(0); opacity: 0.55; } 50% { transform: translateY(8px); opacity: 1; } }

.v4uhc-grain { position: absolute; inset: 0; opacity: 0.18; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }

.v4uhc-cta { transition: transform 0.3s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s, background 0.3s; }
.v4uhc-cta:hover { transform: translateY(-2px); box-shadow: 0 20px 50px -18px rgba(46,91,230,0.65), 0 0 0 1px rgba(255,255,255,0.5) inset; }
`;

const BEVESTIGING_URL = "/v4u-bevestiging/";

const PIJLERS = [
  "Lifestyle Coaching",
  "Shop",
  "Members",
  "Partners",
  "Events",
  "Tools",
];

export function CinematicAurora() {
  return (
    <section
      className="v4uhc relative w-full overflow-hidden"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #F4F7FF 0%, #E4ECFF 35%, #CFDDFF 70%, #B9CCFF 100%)",
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: FONTS }} />

      {/* Layered atmospheric orbs */}
      <div
        className="v4uhc-orb v4uhc-orb-1"
        style={{
          width: 720,
          height: 720,
          top: "-180px",
          left: "-160px",
          background:
            "radial-gradient(circle, rgba(168,192,255,0.85) 0%, rgba(168,192,255,0) 70%)",
        }}
      />
      <div
        className="v4uhc-orb v4uhc-orb-2"
        style={{
          width: 640,
          height: 640,
          top: "-120px",
          right: "-140px",
          background:
            "radial-gradient(circle, rgba(140,110,230,0.55) 0%, rgba(140,110,230,0) 70%)",
        }}
      />
      <div
        className="v4uhc-orb v4uhc-orb-3"
        style={{
          width: 820,
          height: 820,
          bottom: "-260px",
          left: "20%",
          background:
            "radial-gradient(circle, rgba(46,91,230,0.45) 0%, rgba(46,91,230,0) 70%)",
        }}
      />
      <div
        className="v4uhc-orb v4uhc-orb-4"
        style={{
          width: 520,
          height: 520,
          bottom: "10%",
          right: "-80px",
          background:
            "radial-gradient(circle, rgba(0,200,255,0.4) 0%, rgba(0,200,255,0) 70%)",
        }}
      />

      {/* Subtle grain overlay */}
      <div className="v4uhc-grain" />

      {/* Top vignette for depth */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{
          background:
            "linear-gradient(180deg, rgba(244,247,255,0.7), rgba(244,247,255,0))",
        }}
      />
      {/* Bottom vignette to seat the pijler-strip */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56"
        style={{
          background:
            "linear-gradient(0deg, rgba(11,24,56,0.18), rgba(11,24,56,0))",
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center justify-center text-center"
        style={{
          minHeight: "100vh",
          padding: "120px 24px 140px",
        }}
      >
        {/* Brand mark */}
        <div className="v4uhc-fade-up" style={{ animationDelay: "0ms" }}>
          <div
            className="v4uhc-breathe relative mx-auto flex items-center justify-center"
            style={{
              width: 84,
              height: 84,
              borderRadius: 9999,
              background: "rgba(255,255,255,0.55)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.7)",
              boxShadow:
                "0 12px 40px -12px rgba(46,91,230,0.35), 0 0 0 1px rgba(46,91,230,0.08)",
            }}
          >
            <img
              src="/__mockup/v4u-badge.png"
              alt="V4U"
              style={{ width: 64, height: 64, display: "block" }}
            />
          </div>
        </div>

        {/* Eyebrow */}
        <div
          className="v4uhc-fade-up v4uhc-mono mt-8 inline-flex items-center gap-3 rounded-full px-4 py-2"
          style={{
            animationDelay: "120ms",
            fontSize: 11,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#1E47C7",
            background: "rgba(255,255,255,0.55)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(46,91,230,0.18)",
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: 9999,
              background: "#2E5BE6",
              boxShadow: "0 0 12px rgba(46,91,230,0.9)",
            }}
          />
          Vforunity.be · Een platform in opbouw
        </div>

        {/* Headline */}
        <h1
          className="v4uhc-display v4uhc-fade-up mt-10"
          style={{
            animationDelay: "240ms",
            fontSize: "clamp(56px, 9vw, 132px)",
            maxWidth: 980,
          }}
        >
          Eén beweging.
          <br />
          <span className="v4uhc-italic" style={{ color: "#2E5BE6" }}>
            Zes pijlers.
          </span>{" "}
          <span style={{ color: "#0A1838" }}>Eindeloos </span>
          <span className="v4uhc-italic" style={{ color: "#2E5BE6" }}>
            verweven.
          </span>
        </h1>

        {/* Tagline */}
        <p
          className="v4uhc-fade-up mx-auto mt-8"
          style={{
            animationDelay: "380ms",
            maxWidth: 620,
            fontSize: 19,
            lineHeight: 1.55,
            color: "#3A4768",
          }}
        >
          Het Belgische lifestyle-platform dat coaching, shop, members, partners,
          events en tools samenbrengt in één lidmaatschap. We bouwen het publiek —
          jij stapt nu in.
        </p>

        {/* Single CTA */}
        <div
          className="v4uhc-fade-up mt-12"
          style={{ animationDelay: "520ms" }}
        >
          <a
            href={BEVESTIGING_URL}
            className="v4uhc-cta inline-flex items-center gap-3 rounded-full"
            style={{
              padding: "20px 34px",
              background:
                "linear-gradient(135deg, #2E5BE6 0%, #1E47C7 100%)",
              color: "#FFFFFF",
              fontSize: 16,
              fontWeight: 500,
              textDecoration: "none",
              boxShadow:
                "0 14px 40px -14px rgba(46,91,230,0.55), 0 0 0 1px rgba(255,255,255,0.25) inset",
            }}
          >
            Bevestig jouw plek
            <span
              className="flex items-center justify-center rounded-full"
              style={{
                width: 28,
                height: 28,
                background: "rgba(255,255,255,0.18)",
              }}
            >
              <ArrowRight size={14} />
            </span>
          </a>
          <div
            className="v4uhc-mono mt-4"
            style={{
              fontSize: 10,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#6E83B8",
            }}
          >
            → /v4u-bevestiging/
          </div>
        </div>
      </div>

      {/* Pijler-strip near the bottom */}
      <div
        className="absolute inset-x-0 z-10"
        style={{ bottom: 56 }}
      >
        <div
          className="v4uhc-fade-up mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-6"
          style={{ animationDelay: "700ms" }}
        >
          {PIJLERS.map((p, i) => (
            <div
              key={p}
              className="v4uhc-mono flex items-center gap-5"
              style={{
                fontSize: 11,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: "#0A1838",
              }}
            >
              <span style={{ opacity: 0.85 }}>{p}</span>
              {i < PIJLERS.length - 1 && (
                <span style={{ color: "#2E5BE6" }}>·</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#pijlers"
        className="absolute z-10 flex flex-col items-center gap-2"
        style={{
          left: "50%",
          bottom: 16,
          transform: "translateX(-50%)",
          color: "#0A1838",
          textDecoration: "none",
        }}
        aria-label="Scroll naar pijlers"
      >
        <span
          className="v4uhc-mono"
          style={{
            fontSize: 9,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            opacity: 0.6,
          }}
        >
          Verken
        </span>
        <ChevronDown size={16} className="v4uhc-bounce" />
      </a>
    </section>
  );
}
