/**
 * Texto para modelos de lenguaje (formato llmstxt.org), armado con los mismos
 * datos que las páginas, así nunca se desactualiza.
 */
import { site, biz } from "../data/landing";
import { about, benefitTypes, contentPages, faqPeople, giros, guides, type ContentPage } from "../data/content";

const text = (segments: { text: string }[]) => segments.map((s) => s.text).join(" ");

export function llmsSummary(base: string): string {
  const link = (p: ContentPage) => `- [${p.title.replace(/ · .*$/, "")}](${base}${p.path}): ${p.description}`;
  const facts = about.sections[0].facts!.map(([k, v]) => `- ${k}: ${v}`).join("\n");
  return `# ${site.name}

> ${about.lead}

${facts}

## Para personas

- [Inicio](${base}/): ${site.description}
- [Crear cuenta gratis](${base}/registro/): registro en menos de 1 minuto, solo con el celular.
${link(contentPages.find((p) => p.path === "/como-funciona/")!)}
${benefitTypes.map((b) => link(b.page)).join("\n")}
${link(faqPeople)}

## Para negocios

- [Bumelio para negocios](${base}/negocios/): ${biz.description}
- [Afiliar un negocio](${base}/afiliar/): alta en menos de 3 minutos.
${giros.map((g) => link(g.page)).join("\n")}

## Guías

${guides.map((g) => link(g.page)).join("\n")}

## Optional

- [Acerca de Bumelio](${base}/acerca/): hoja de datos de la empresa.
- [Texto completo de las páginas](${base}/llms-full.txt)
- [Aviso de privacidad](${base}/privacidad/)
- [Términos y condiciones](${base}/terminos/)
`;
}

export function llmsFull(base: string): string {
  const page = (p: ContentPage) => {
    const out = [`# ${text(p.h1)}`, `URL: ${base}${p.path}`, "", p.lead];
    for (const s of p.sections) {
      out.push("", `## ${s.h2}`);
      s.body?.forEach((b) => out.push("", b));
      s.list?.forEach((l) => out.push(`- ${l}`));
      s.steps?.forEach((st, i) => out.push(`${i + 1}. ${st.title}: ${st.text}`));
      s.facts?.forEach(([k, v]) => out.push(`- ${k}: ${v}`));
      if (s.example) {
        out.push("", `${s.example.label}:`);
        s.example.rows.forEach(([k, v]) => out.push(`- ${k}: ${v}`));
        if (s.example.note) out.push(`(${s.example.note})`);
      }
    }
    if (p.faq?.length) {
      out.push("", "## Preguntas frecuentes");
      p.faq.forEach(({ q, a }) => out.push("", `### ${q}`, a));
    }
    return out.join("\n");
  };
  const bizFaq = [`# Preguntas de negocios`, `URL: ${base}/negocios/`, ...biz.faq.items.flatMap(({ q, a }) => ["", `### ${q}`, a])].join("\n");
  return [`# ${site.name}: texto completo`, "", about.lead, "", ...contentPages.filter((p) => !p.noindex).map(page), bizFaq]
    .join("\n\n---\n\n");
}
