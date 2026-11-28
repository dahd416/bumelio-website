// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Public URL, used for the sitemap and canonical links. Override with SITE_URL.
// Placeholder until the domain is decided: build production with SITE_URL set.
const SITE = process.env.SITE_URL || "https://bumelio.workers.dev";

export default defineConfig({
  site: SITE,
  output: "static",
  integrations: [sitemap()],
});
