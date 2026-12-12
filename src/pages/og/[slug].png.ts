import { readFile } from "node:fs/promises";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";
import satori from "satori";
import sharp from "sharp";
import { site } from "@/data/profile";

type Card = { title: string; tag: string };

/** One 1200x630 share image per page. Words only: the owner asked for no numbers here. */
export async function getStaticPaths() {
  const projects = await getCollection("projects");
  const writing = await getCollection("writing");
  const card = (slug: string, title: string, tag: string) => ({ params: { slug }, props: { title, tag } satisfies Card });
  return [
    card("home", site.idea, site.role),
    ...projects.map((p) => card(`projects-${p.id}`, p.data.title, `Case study: ${p.data.domain}`)),
    ...writing.map((w) => card(`writing-${w.id}`, w.data.title, "Engineering notes")),
  ];
}

const font = (weight: 400 | 700) => readFile(`node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`);

const box = (style: Record<string, string | number>, children: unknown) => ({ type: "div", props: { style: { display: "flex", ...style }, children } });

export async function GET({ props }: APIContext) {
  const { title, tag } = props as Card;
  const svg = await satori(
    box(
      { width: 1200, height: 630, boxSizing: "border-box", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0f172a", color: "#f8fafc", fontFamily: "Inter" },
      [
        box({ fontSize: 32, color: "#38bdf8" }, tag),
        box({ fontSize: title.length > 48 ? 76 : 88, fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em" }, title),
        box({ fontSize: 32, color: "#a9b8cd" }, site.name),
      ],
    ) as Parameters<typeof satori>[0],
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Inter", data: await font(400), weight: 400 },
        { name: "Inter", data: await font(700), weight: 700 },
      ],
    },
  );
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
