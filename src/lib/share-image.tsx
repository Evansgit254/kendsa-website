// The share preview image (spec section 11.1): the logo and the organisation's
// name on the footer colour. A notice's image carries the notice title.
//
// These pictures are drawn outside the page, where the stylesheet's colour
// tokens cannot be read, so the three colours are repeated here. Keep them the
// same as --color-footer-bg, --color-footer-text and --color-accent in
// src/app/globals.css.

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const FOOTER_BG = "#050807";
const FOOTER_TEXT = "#e8efe9";
const ACCENT = "#11a24a";

export const shareImageSize = { width: 1200, height: 630 };
export const shareImageType = "image/png";

// The logo does not depend on the request, so it is read once.
const logoSrc = `data:image/png;base64,${await readFile(
  join(process.cwd(), "public/brand/logo-192.png"),
  "base64",
)}`;

type Props = {
  /** The organisation's names, from the site content. */
  site: { name: string; shortName: string };
  /** The main line. Long text is cut so that it fits. */
  title: string;
  /** A small line above the title, such as a notice's category and date. */
  label?: string;
};

function fit(text: string, limit: number): string {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export function shareImage({ site, title, label }: Props): ImageResponse {
  const text = fit(title, 150);
  const fontSize = text.length > 90 ? 48 : text.length > 50 ? 58 : 72;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        backgroundColor: FOOTER_BG,
        color: FOOTER_TEXT,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        {/* The logo as supplied, at well under 200px wide. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={132} height={132} alt="" />
        <div style={{ display: "flex", fontSize: 56, fontWeight: 700 }}>
          {site.shortName}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {label && (
          <div style={{ display: "flex", fontSize: 30, color: ACCENT }}>
            {label}
          </div>
        )}
        <div
          style={{
            display: "flex",
            fontSize,
            fontWeight: 700,
            lineHeight: 1.15,
          }}
        >
          {text}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          borderTop: `4px solid ${ACCENT}`,
          paddingTop: 24,
          fontSize: 28,
        }}
      >
        {site.name}
      </div>
    </div>,
    shareImageSize,
  );
}
