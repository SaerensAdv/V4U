import { useEffect, useState } from "react";

type ThemeKey = "current" | "studio" | "twilight" | "azure";

const THEMES: { key: ThemeKey; label: string; swatch: string }[] = [
  { key: "current", label: "Current", swatch: "#E66B2C" },
  { key: "studio", label: "Studio", swatch: "#A8552B" },
  { key: "twilight", label: "Twilight", swatch: "#D4AF6A" },
  { key: "azure", label: "Azure", swatch: "#2A5FBF" },
];

function setThemeParam(key: ThemeKey) {
  const url = new URL(window.location.href);
  if (key === "current") url.searchParams.delete("theme");
  else url.searchParams.set("theme", key);
  window.location.href = url.toString();
}

export function getActiveTheme(): ThemeKey {
  if (typeof window === "undefined") return "current";
  const t = new URLSearchParams(window.location.search).get("theme");
  if (t === "studio" || t === "twilight" || t === "azure") return t;
  return "current";
}

export default function ThemeSwitcher() {
  const [active, setActive] = useState<ThemeKey>("current");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setActive(getActiveTheme());
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        zIndex: 9999,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {open && (
        <div
          style={{
            position: "absolute",
            bottom: 56,
            right: 0,
            background: "rgba(20,20,22,0.96)",
            color: "#fff",
            borderRadius: 14,
            padding: 10,
            minWidth: 200,
            boxShadow: "0 10px 40px rgba(0,0,0,0.35)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              opacity: 0.55,
              padding: "6px 10px 8px",
              fontFamily: "ui-monospace, Menlo, monospace",
            }}
          >
            Kies thema
          </div>
          {THEMES.map((t) => {
            const isActive = active === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setThemeParam(t.key)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  width: "100%",
                  padding: "10px 10px",
                  background: isActive ? "rgba(255,255,255,0.10)" : "transparent",
                  border: 0,
                  borderRadius: 8,
                  color: "#fff",
                  cursor: "pointer",
                  fontSize: 14,
                  textAlign: "left",
                }}
                onMouseEnter={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "rgba(255,255,255,0.06)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "transparent";
                }}
              >
                <span
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: t.swatch,
                    boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.2)",
                    flex: "none",
                  }}
                />
                <span style={{ flex: 1 }}>{t.label}</span>
                {isActive && (
                  <span style={{ fontSize: 11, opacity: 0.65 }}>actief</span>
                )}
              </button>
            );
          })}
          <div
            style={{
              fontSize: 10,
              opacity: 0.45,
              padding: "8px 10px 4px",
              lineHeight: 1.4,
            }}
          >
            Vier richtingen — zelfde inhoud, ander gevoel.
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Wissel thema"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 16px",
          background: "rgba(20,20,22,0.92)",
          color: "#fff",
          border: 0,
          borderRadius: 999,
          cursor: "pointer",
          fontSize: 13,
          letterSpacing: "0.02em",
          boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
          backdropFilter: "blur(8px)",
        }}
      >
        <span
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            background:
              THEMES.find((t) => t.key === active)?.swatch ?? "#E66B2C",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.25)",
          }}
        />
        <span style={{ fontWeight: 500 }}>
          Thema: {THEMES.find((t) => t.key === active)?.label ?? "Current"}
        </span>
        <span style={{ opacity: 0.55, fontSize: 11 }}>
          {open ? "✕" : "▾"}
        </span>
      </button>
    </div>
  );
}
