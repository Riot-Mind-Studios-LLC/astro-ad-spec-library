// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // site = the full live domain (no project path). Used for the sitemap and canonical URLs.
  site: "https://riot-mind-studios-llc.github.io",
  // base = the repo's sub-path on GitHub Pages. Every page and asset URL starts with this.
  // Must match the repo name exactly, or every link and asset 404s on the live site.
  base: "/astro-ad-spec-library",
  vite: {
    plugins: [tailwindcss()],
  },
});
