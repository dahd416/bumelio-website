// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Public URL, used for the sitemap, canonical links, robots.txt and llms.txt.
// Placeholder until the domain is decided: build production with SITE_URL set.
const SITE = process.env.SITE_URL || "https://bumelio.workers.dev";

import { contentPages } from "./src/data/content.ts";

// Pages that must stay out of search: the sign-in screen, the 404 and any
// content page marked `noindex` (the legal pages until the company data is in).
const PRIVATE = ["/negocios/login/", "/404/", ...contentPages.filter((p) => p.noindex).map((p) => p.path)];

export default defineConfig({
  site: SITE,
  output: "static",
  // One URL per page: every page ends in "/", and nginx redirects the bare form.
  trailingSlash: "always",
  integrations: [sitemap({ filter: (page) => !PRIVATE.some((p) => page.endsWith(p)) })],
});
