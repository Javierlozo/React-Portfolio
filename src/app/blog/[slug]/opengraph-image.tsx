import { ImageResponse } from "next/og";
import { getStandalonePost } from "../../../lib/blog-mdx";

export const alt = "Blog post on luislozoya.com";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#15171B";
const MUTED = "#4E535C";
const SUBTLE = "#6A6F79";
const RULE = "#E2E4E7";
const PAPER = "#FAFAFB";
const ACCENT = "#A65E0A";

function formatDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Same paper, ink and title-block strip as the site-wide card in
// src/app/opengraph-image.tsx, with the post in place of the name.
export default async function BlogOGImage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getStandalonePost(params.slug);

  const title = post?.title ?? "luislozoya.com";
  const description = post?.description ?? "";
  const tags = post?.tags?.slice(0, 3) ?? [];

  const cells: { label: string; value: string }[] = [
    { label: "Written by", value: "Luis Javier Lozoya" },
    ...(post?.date ? [{ label: "Published", value: formatDate(post.date) }] : []),
    ...(tags.length ? [{ label: "Topics", value: tags.join(", ") }] : []),
  ];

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
          <div style={{ fontSize: 24, color: MUTED }}>Writing</div>
          <div
            style={{
              marginTop: 18,
              fontSize: title.length > 60 ? 54 : 66,
              fontWeight: 700,
              color: INK,
              letterSpacing: "-2px",
              lineHeight: 1.08,
            }}
          >
            {title}
          </div>
          {description && (
            <div style={{ marginTop: 24, fontSize: 26, color: MUTED, lineHeight: 1.4, maxWidth: 1000 }}>
              {description.length > 150 ? description.slice(0, 148) + "..." : description}
            </div>
          )}
        </div>

        <div style={{ display: "flex", border: `2px solid ${INK}` }}>
          {cells.map((c, i) => (
            <div
              key={c.label}
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                padding: "16px 22px",
                borderLeft: i === 0 ? "none" : `1px solid ${RULE}`,
              }}
            >
              <div style={{ fontSize: 16, color: SUBTLE }}>{c.label}</div>
              <div style={{ marginTop: 6, fontSize: 21, color: INK }}>{c.value}</div>
            </div>
          ))}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              padding: "16px 22px",
              borderLeft: `1px solid ${RULE}`,
              fontSize: 19,
              color: ACCENT,
            }}
          >
            luislozoya.com/blog
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
