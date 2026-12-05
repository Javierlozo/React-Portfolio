import { ImageResponse } from "next/og";

export const alt = "Luis Javier Lozoya, Application Security Engineer. Author of llm-audit. GIAC GCIH, GSEC, GFACT.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#15171B";
const MUTED = "#4E535C";
const SUBTLE = "#6A6F79";
const RULE = "#E2E4E7";
const PAPER = "#FAFAFB";
const ACCENT = "#A65E0A";

// The card in a link preview: name, role, and the same title block the site
// footer uses, so the preview and the page look like one thing.
const CELLS: { label: string; value: string }[] = [
  { label: "Shipped", value: "llm-audit, OWASP LLM Top 10 scanner" },
  { label: "Certified", value: "GIAC GCIH, GSEC, GFACT" },
  { label: "Based in", value: "Charleston, SC. Remote US" },
];

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px 64px",
          background: PAPER,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: MUTED }}>Application Security Engineer</div>
          <div
            style={{
              marginTop: 18,
              fontSize: 92,
              fontWeight: 700,
              color: INK,
              letterSpacing: "-3px",
              lineHeight: 1,
            }}
          >
            Luis Javier Lozoya
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: MUTED, lineHeight: 1.35, maxWidth: 900 }}>
            I secure AI applications and the AWS systems they run on.
          </div>
        </div>

        <div style={{ display: "flex", border: `2px solid ${INK}` }}>
          {CELLS.map((c, i) => (
            <div
              key={c.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "18px 22px",
                borderLeft: i === 0 ? "none" : `1px solid ${RULE}`,
              }}
            >
              <div style={{ fontSize: 17, color: SUBTLE }}>{c.label}</div>
              <div style={{ marginTop: 6, fontSize: 22, color: INK }}>{c.value}</div>
            </div>
          ))}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              padding: "18px 22px",
              borderLeft: `1px solid ${RULE}`,
              fontSize: 20,
              color: ACCENT,
            }}
          >
            luislozoya.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
