/**
 * Datos estructurados (JSON-LD, schema.org). Salen de los mismos datos que el
 * texto visible, para que nunca se contradigan.
 *
 * No marcar como `Review` ni `AggregateRating` los testimonios: son ilustrativos.
 */
import { site } from "../data/landing";
import type { Link, QA } from "../data/content";

type Thing = Record<string, unknown>;

export const abs = (base: string, path: string) => `${base}${path}`;

export function organization(base: string): Thing {
  return {
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: site.name,
    url: `${base}/`,
    logo: { "@type": "ImageObject", url: `${base}/logo-512.png`, width: 512, height: 512 },
    image: `${base}/og-default.jpg`,
    slogan: "Salir tiene sus beneficios",
    description:
      "Red de beneficios en México que conecta a las personas con los negocios que tienen cerca: cashback, descuentos, sellos y productos gratis.",
    areaServed: { "@type": "Country", name: "México" },
    // ponytail: sin `sameAs` hasta que existan las cuentas de redes; agrégalas aquí.
  };
}

export function website(base: string): Thing {
  return {
    "@type": "WebSite",
    "@id": `${base}/#website`,
    url: `${base}/`,
    name: site.name,
    inLanguage: "es-MX",
    publisher: { "@id": `${base}/#organization` },
  };
}

export function breadcrumbs(base: string, crumbs: Link[]): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Inicio", href: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: abs(base, c.href),
    })),
  };
}

export function faqPage(items: QA[]): Thing {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/** La app para personas: gratis y Pro. */
export function webApp(base: string): Thing {
  return {
    "@type": "WebApplication",
    name: site.name,
    url: `${base}/`,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Web, iOS, Android",
    inLanguage: "es-MX",
    description: site.description,
    publisher: { "@id": `${base}/#organization` },
    offers: [
      { "@type": "Offer", name: "Gratis", price: "0", priceCurrency: "MXN" },
      {
        "@type": "Offer",
        name: "Pro",
        price: "99",
        priceCurrency: "MXN",
        priceSpecification: { "@type": "UnitPriceSpecification", price: "99", priceCurrency: "MXN", unitCode: "MON" },
      },
    ],
  };
}

/** El plan para negocios: $99 MXN + IVA al mes por sucursal, primer mes gratis. */
export function bizService(base: string): Thing {
  return {
    "@type": "Service",
    name: "Bumelio para negocios",
    serviceType: "Programa de lealtad para negocios",
    url: `${base}/negocios/`,
    provider: { "@id": `${base}/#organization` },
    areaServed: { "@type": "Country", name: "México" },
    description:
      "Programa de lealtad para negocios locales: cashback, descuento directo, primera visita, sellos y productos gratis, sin cambiar el punto de venta.",
    offers: {
      "@type": "Offer",
      description: "Primer mes gratis; después $99 MXN + IVA al mes por sucursal.",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "99",
        priceCurrency: "MXN",
        unitCode: "MON",
        valueAddedTaxIncluded: false,
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitText: "sucursal" },
      },
    },
  };
}

export function article(base: string, a: { path: string; title: string; description: string; published: string }): Thing {
  return {
    "@type": "Article",
    headline: a.title,
    description: a.description,
    url: abs(base, a.path),
    datePublished: a.published,
    dateModified: a.published,
    inLanguage: "es-MX",
    image: `${base}/og-default.jpg`,
    author: { "@id": `${base}/#organization` },
    publisher: { "@id": `${base}/#organization` },
  };
}
