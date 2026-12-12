import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import pagefind from "astro-pagefind";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.mukundanramesh.com",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [react(), mdx(), sitemap(), pagefind()],
  vite: { plugins: [tailwindcss()] },
});
