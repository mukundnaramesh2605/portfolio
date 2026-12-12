import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role}. ${site.idea}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (file: string) => readFile(join(process.cwd(), "node_modules/@fontsource", file));

// The light theme's colors. CSS variables are not available here.
const paper = "#f4f1ea";
const ink = "#1a1a1a";
const soft = "#57524a";
const gold = "#b8862b";

export default async function OpenGraphImage() {
  const [cormorant, jetbrains] = await Promise.all([
    font("cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff"),
    font("jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 72px",
          background: paper,
          color: ink,
          fontFamily: "Cormorant",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 44 }}>{site.name}</div>
          <div style={{ fontFamily: "JetBrains", fontSize: 24, color: soft }}>{site.role}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 112, lineHeight: 1, letterSpacing: "-0.02em" }}>
          {/* One line per clause, so the break always falls after the comma. */}
          {site.idea.split(/(?<=,) /).map((clause) => (
            <div key={clause}>{clause}</div>
          ))}
        </div>
        <div style={{ display: "flex", height: 3, background: gold }} />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cormorant", data: cormorant, weight: 600 },
        { name: "JetBrains", data: jetbrains, weight: 400 },
      ],
    },
  );
}
