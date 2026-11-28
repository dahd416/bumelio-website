import type { APIRoute } from "astro";

/* Todos los motores y asistentes pueden leer el sitio, incluidos los bots de
   entrenamiento: para una marca nueva conviene que los modelos la conozcan.
   Para excluir el entrenamiento, cambia `Allow` por `Disallow` en ese bloque. */
export const GET: APIRoute = ({ site }) => {
  const base = site!.toString().replace(/\/$/, "");
  const body = `User-agent: *
Allow: /
Disallow: /negocios/login/

# Búsqueda y acciones pedidas por una persona
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Allow: /
Disallow: /negocios/login/

# Entrenamiento de modelos
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
Allow: /
Disallow: /negocios/login/

Sitemap: ${base}/sitemap-index.xml
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
