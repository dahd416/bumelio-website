/**
 * Las páginas de contenido: cómo funciona, tipos de beneficio, giros, preguntas
 * frecuentes, acerca de, guías y legales. Todas usan la misma plantilla
 * (`src/layouts/ContentPage.astro`); aquí solo vive el texto.
 *
 * Reglas para escribir aquí (ver SEO_PLAN.md):
 * - La primera frase de cada página responde la pregunta de quien llega.
 * - Las cifras de ejemplo dicen que son de ejemplo. Nada de estadísticas sin fuente.
 * - Los hechos (precio, tiempos, tipos de beneficio) son los mismos que en landing.ts.
 */
import type { Segment, Tone } from "./landing";

export type Audience = "people" | "biz";

export interface Link {
  label: string;
  href: string;
  text?: string;
}

export interface QA {
  q: string;
  a: string;
}

export interface Section {
  h2: string;
  body?: string[];
  list?: string[];
  steps?: { title: string; text: string }[];
  /** Una tabla corta de dos columnas, para ejemplos con cifras. */
  example?: { label: string; rows: [string, string][]; note?: string };
  /** Datos clave en pares, para la hoja de datos de /acerca/. */
  facts?: [string, string][];
}

export interface ContentPage {
  path: string;
  audience: Audience;
  /** <title> y descripción para buscadores. */
  title: string;
  description: string;
  /** Migas de pan: de la raíz a esta página (sin incluir el inicio). */
  crumbs: Link[];
  eyebrow: string;
  h1: Segment[];
  lead: string;
  sections: Section[];
  faq?: QA[];
  related?: Link[];
  /** Guías: fecha de publicación (ISO). */
  published?: string;
  /** Mientras falten datos (legales), la página no se indexa. */
  noindex?: boolean;
}

const violet = "violet" as Tone;

/* ---- Datos de la empresa -------------------------------------------------
   Completa estos campos antes del lanzamiento. Mientras falte alguno, las
   páginas legales llevan `noindex` y muestran "por definir". */
export const company = {
  name: "Bumelio",
  legalName: "", // Razón social, p. ej. "Bumelio S.A.P.I. de C.V."
  address: "", // Domicilio fiscal completo
  email: "", // Correo de contacto y de privacidad (derechos ARCO)
  updated: "2026-11-27",
};

const missing = (v: string) => v || "por definir";
const legalReady = Boolean(company.legalName && company.address && company.email);

/* ---- Cómo funciona -------------------------------------------------------- */

export const howItWorks: ContentPage = {
  path: "/como-funciona/",
  audience: "people",
  title: "Cómo funciona Bumelio · Beneficios en 4 pasos",
  description:
    "Crea tu cuenta gratis con tu celular, elige un negocio, muestra tu código en caja y recibe tu beneficio al momento. Así funciona Bumelio.",
  crumbs: [{ label: "Cómo funciona", href: "/como-funciona/" }],
  eyebrow: "Cómo funciona",
  h1: [{ text: "Así se usa Bumelio," }, { text: "paso a paso", tone: violet }],
  lead:
    "Bumelio es una app gratuita que te da cashback, descuentos, sellos y productos gratis en los negocios de tu colonia. Te registras con tu celular, muestras tu código al pagar y el beneficio se aplica en ese momento.",
  sections: [
    {
      h2: "Los cuatro pasos",
      steps: [
        { title: "Crea tu cuenta gratis", text: "Solo con tu número de celular, en menos de 1 minuto. No necesitas tarjeta." },
        { title: "Elige dónde usarlo", text: "Cada negocio muestra sus beneficios: cashback, descuento directo, primera visita, sellos o productos gratis." },
        { title: "Muestra tu código en caja", text: "Al pagar, el cajero escanea tu código. Cambia cada 25 segundos, así que nadie puede copiarlo." },
        { title: "Recibe tu beneficio", text: "El descuento se aplica al momento y tu cashback se suma a tu saldo en ese negocio." },
      ],
    },
    {
      h2: "Un solo código para todos los negocios",
      body: [
        "No juntas tarjetas de sellos ni cupones. Tu código de Bumelio sirve en todos los negocios afiliados, y en la app ves cuánto cashback llevas en cada uno y cuántos sellos te faltan para tu premio.",
        "Si tu lugar favorito todavía no está, puedes proponerlo desde la app.",
      ],
    },
    {
      h2: "Gratis o Pro",
      body: [
        "La cuenta gratis te da los beneficios de todos los negocios, para siempre. Pro cuesta $99 MXN al mes y está pensado para quien sale seguido.",
      ],
      list: ["El triple de beneficios en cada salida", "Hasta 12% de cashback", "Más de 15 promociones exclusivas"],
    },
  ],
  faq: [
    { q: "¿Cuánto cuesta Bumelio?", a: "La cuenta es gratis para siempre. Si quieres el triple de beneficios, Pro cuesta $99 MXN al mes." },
    { q: "¿Qué necesito para registrarme?", a: "Solo tu número de celular. El registro toma menos de 1 minuto." },
    { q: "¿Dónde uso mi cashback?", a: "En el mismo negocio donde lo ganaste. Así cada negocio te da una razón para regresar." },
  ],
  related: [
    { label: "Tipos de beneficio", href: "/beneficios/" },
    { label: "Preguntas frecuentes", href: "/preguntas-frecuentes/" },
    { label: "Crea tu cuenta gratis", href: "/registro/" },
  ],
};

/* ---- Tipos de beneficio --------------------------------------------------- */

interface BenefitType {
  slug: string;
  name: string;
  short: string;
  page: ContentPage;
}

const benefit = (b: Omit<BenefitType, "page"> & { page: Omit<ContentPage, "path" | "audience" | "crumbs"> }): BenefitType => ({
  ...b,
  page: {
    ...b.page,
    path: `/beneficios/${b.slug}/`,
    audience: "people",
    crumbs: [
      { label: "Beneficios", href: "/beneficios/" },
      { label: b.name, href: `/beneficios/${b.slug}/` },
    ],
  },
});

/* Cada beneficio enlaza a los otros cuatro y a cómo funciona. */
const linkBenefits = (list: BenefitType[]) =>
  list.map((b) => {
    b.page.related = [
      ...list.filter((o) => o !== b).map((o) => ({ label: o.name, href: o.page.path, text: o.short })),
      { label: "Cómo funciona", href: "/como-funciona/", text: "Bumelio en cuatro pasos." },
    ];
    return b;
  });

export const benefitTypes: BenefitType[] = linkBenefits([
  benefit({
    slug: "cashback",
    name: "Cashback",
    short: "Una parte de cada cuenta regresa a tu saldo en ese negocio.",
    page: {
      title: "Cashback en negocios locales · Bumelio",
      description:
        "Con Bumelio, una parte de lo que pagas en cafés, taquerías y más negocios de tu colonia regresa a tu saldo. Gratis, solo con tu celular.",
      eyebrow: "Beneficio · Cashback",
      h1: [{ text: "Cashback en los negocios" }, { text: "de tu colonia", tone: violet }],
      lead:
        "El cashback de Bumelio devuelve un porcentaje de cada cuenta a tu saldo en ese negocio. Lo usas la próxima vez que vas, como dinero para pagar.",
      sections: [
        {
          h2: "Cómo funciona el cashback",
          body: [
            "Cada negocio decide su porcentaje. Al pagar muestras tu código; el cajero captura el total y el porcentaje se suma a tu saldo en ese lugar. Ese saldo solo se usa ahí, por eso es un beneficio que el negocio puede darte sin perder.",
          ],
          example: {
            label: "Ejemplo",
            rows: [
              ["Cuenta en la taquería", "$190"],
              ["Cashback del negocio", "5%"],
              ["Regresa a tu saldo", "$9.50"],
            ],
            note: "Cifras de ejemplo. Cada negocio define su porcentaje.",
          },
        },
        {
          h2: "Con Pro, más cashback",
          body: ["Con Pro ($99 MXN al mes) recibes el triple de beneficios y hasta 12% de cashback."],
        },
      ],
      faq: [
        { q: "¿El cashback es dinero en efectivo?", a: "No. Es saldo que usas para pagar en el mismo negocio donde lo ganaste." },
        { q: "¿Cuánto cashback me dan?", a: "Depende de cada negocio; lo ves en su ficha antes de ir. Con Pro puede llegar al 12%." },
      ],
    },
  }),
  benefit({
    slug: "descuentos",
    name: "Descuento directo",
    short: "Un porcentaje menos al pagar, sin cupones.",
    page: {
      title: "Descuentos en negocios cerca de ti · Bumelio",
      description:
        "Descuentos directos al pagar en barberías, restaurantes, spas y más negocios de tu colonia. Sin cupones: solo muestras tu código de Bumelio.",
      eyebrow: "Beneficio · Descuento directo",
      h1: [{ text: "Descuentos que se aplican" }, { text: "al pagar", tone: violet }],
      lead:
        "El descuento directo de Bumelio se aplica en la caja, en el momento: muestras tu código y pagas menos. Sin cupones impresos ni letras chiquitas.",
      sections: [
        {
          h2: "Cuándo aparecen",
          body: [
            "Muchos negocios usan el descuento en sus horas o días más tranquilos: la barbería entre semana por la tarde, el restaurante a media tarde. Tú aprovechas el precio y ellos llenan su hora baja.",
          ],
          example: {
            label: "Ejemplo",
            rows: [
              ["Corte en la barbería", "$180"],
              ["Descuento en horas bajas", "-20%"],
              ["Pagas", "$144"],
            ],
            note: "Cifras de ejemplo. Cada negocio define su descuento y su horario.",
          },
        },
      ],
      faq: [
        { q: "¿Necesito un cupón?", a: "No. El descuento está ligado a tu código de Bumelio; el cajero lo aplica al escanearlo." },
        { q: "¿Puedo combinarlo con otros beneficios?", a: "Depende del negocio: en su ficha ves qué beneficios tiene y cómo se combinan." },
      ],
    },
  }),
  benefit({
    slug: "primera-visita",
    name: "Primera visita",
    short: "Un regalo de bienvenida por conocer un lugar nuevo.",
    page: {
      title: "Beneficios por tu primera visita · Bumelio",
      description:
        "Conoce lugares nuevos con un beneficio de bienvenida: descuentos y regalos en tu primera visita a negocios de tu colonia con Bumelio.",
      eyebrow: "Beneficio · Primera visita",
      h1: [{ text: "Un regalo por" }, { text: "conocer un lugar nuevo", tone: violet }],
      lead:
        "El beneficio de primera visita es la bienvenida de un negocio que todavía no conoces: un descuento o un detalle la primera vez que pagas con tu código de Bumelio.",
      sections: [
        {
          h2: "Para animarte a probar",
          body: [
            "Es la forma más fácil de descubrir el spa, la cafetería o la taquería que tienes a dos cuadras y nunca has probado. Si te gusta, los demás beneficios del negocio te esperan para la siguiente.",
          ],
          example: {
            label: "Ejemplo",
            rows: [
              ["Masaje en el spa", "$650"],
              ["Primera visita", "-15%"],
              ["Pagas", "$552.50"],
            ],
            note: "Cifras de ejemplo.",
          },
        },
      ],
      faq: [{ q: "¿Cuántas veces lo puedo usar?", a: "Una vez por negocio: es el beneficio de tu primera visita." }],
    },
  }),
  benefit({
    slug: "sellos",
    name: "Sellos por visita",
    short: "Cada visita suma; al completar te llevas el premio.",
    page: {
      title: "Tarjeta de sellos digital · Bumelio",
      description:
        "La tarjeta de sellos, en tu celular: cada visita a la cafetería, la ferretería o tu negocio favorito suma un sello y al completarla te llevas el premio.",
      eyebrow: "Beneficio · Sellos",
      h1: [{ text: "La tarjeta de sellos," }, { text: "en tu celular", tone: violet }],
      lead:
        "Los sellos de Bumelio son la tarjeta de sellos de siempre, sin cartón: cada visita confirmada suma un sello y, al completar la tarjeta, te llevas el premio del negocio.",
      sections: [
        {
          h2: "Ya no se pierde",
          body: [
            "No se moja, no se olvida en otra cartera y no hay una por cada negocio. En la app ves todas tus tarjetas y cuántos sellos te faltan en cada una.",
          ],
          example: {
            label: "Ejemplo",
            rows: [
              ["Café de la esquina", "1 sello por visita"],
              ["Tarjeta", "6 sellos"],
              ["Premio", "Bebida gratis"],
            ],
            note: "Ejemplo. Cada negocio define cuántos sellos y qué premio.",
          },
        },
      ],
      faq: [{ q: "¿Cómo se registra un sello?", a: "Al pagar con tu código de Bumelio; la visita confirmada suma el sello sola." }],
    },
  }),
  benefit({
    slug: "productos-gratis",
    name: "Productos gratis",
    short: "Una bebida, un postre o algo de la casa.",
    page: {
      title: "Productos gratis en negocios de tu colonia · Bumelio",
      description:
        "Una bebida, un postre o un 2x1 en los negocios de tu colonia, solo por ir como siempre. Productos gratis con tu código de Bumelio.",
      eyebrow: "Beneficio · Productos gratis",
      h1: [{ text: "Algo de la casa," }, { text: "solo por ir", tone: violet }],
      lead:
        "Los productos gratis de Bumelio son los detalles que un negocio te da por ser cliente: una bebida, un postre de cumpleaños, un 2x1 un día de la semana.",
      sections: [
        {
          h2: "Ejemplos de lo que encuentras",
          list: ["Postre gratis en tu cumpleaños", "2x1 los martes", "Bebida gratis con tu comida", "Un producto de regalo al completar tus sellos"],
          body: ["Cada negocio elige qué regala y cuándo; lo ves en su ficha dentro de la app."],
        },
      ],
      faq: [{ q: "¿Tengo que comprar algo?", a: "Depende de la promoción: algunas son con tu consumo (como el 2x1) y otras son un regalo, como el postre de cumpleaños." }],
    },
  }),
]);

export const benefitsIndex: ContentPage = {
  path: "/beneficios/",
  audience: "people",
  title: "Tipos de beneficio: cashback, descuentos, sellos y más · Bumelio",
  description:
    "Cashback, descuento directo, primera visita, sellos y productos gratis: los cinco beneficios que te dan los negocios de tu colonia con Bumelio.",
  crumbs: [{ label: "Beneficios", href: "/beneficios/" }],
  eyebrow: "Beneficios",
  h1: [{ text: "Cinco formas de" }, { text: "salir ganando", tone: violet }],
  lead:
    "En Bumelio cada negocio elige cómo darte más por visitarlo. Hay cinco tipos de beneficio y un mismo negocio puede combinarlos.",
  sections: [],
  related: benefitTypes.map((b) => ({ label: b.name, href: b.page.path, text: b.short })),
};

/* ---- Giros (para negocios) ------------------------------------------------ */

interface Giro {
  slug: string;
  name: string;
  page: ContentPage;
}

const giro = (g: { slug: string; name: string; page: Omit<ContentPage, "path" | "audience" | "crumbs"> }): Giro => ({
  ...g,
  page: {
    ...g.page,
    path: `/negocios/${g.slug}/`,
    audience: "biz",
    crumbs: [
      { label: "Negocios", href: "/negocios/" },
      { label: g.name, href: `/negocios/${g.slug}/` },
    ],
  },
});

/* Cada giro enlaza a los demás y a la guía: así ninguna página queda aislada. */
const withRelated = (list: Giro[]) =>
  list.map((g) => {
    g.page.related = [
      ...list.filter((o) => o !== g).map((o) => ({ label: o.name, href: o.page.path })),
      { label: "Guía: cómo crear un programa de lealtad", href: "/guias/programa-de-lealtad-para-negocios/" },
    ];
    return g;
  });

const bizFacts: Section = {
  h2: "Lo que incluye",
  list: [
    "Las cinco promociones: cashback, descuento directo, primera visita, sellos y productos gratis",
    "Tu caja sigue igual: el cajero escanea el código, captura el cobro y toma foto del ticket",
    "Cada cajero entra con su PIN y al cierre ves tu corte de beneficios",
    "Bummy, el asistente que te dice qué promoción activar",
    "Primer mes gratis; después, $99 MXN + IVA al mes por sucursal",
  ],
};

export const giros: Giro[] = withRelated([
  giro({
    slug: "cafeterias",
    name: "Cafeterías",
    page: {
      title: "Programa de lealtad para cafeterías · Bumelio",
      description:
        "Tarjeta de sellos digital, cashback y promociones para tu cafetería, sin cambiar tu caja. Primer mes gratis; después $99 MXN + IVA por sucursal.",
      eyebrow: "Para cafeterías",
      h1: [{ text: "Que el café de la mañana" }, { text: "sea el tuyo", tone: violet }],
      lead:
        "Bumelio es un programa de lealtad para cafeterías: tus clientes juntan sellos y cashback con su celular y tú ves quién regresa, sin cambiar tu punto de venta.",
      sections: [
        {
          h2: "La promoción que mejor funciona",
          body: [
            "En una cafetería la visita es frecuente y el ticket es chico, así que los sellos son la forma natural de premiar la costumbre: cada café suma y el sexto va por tu cuenta. Súmale un beneficio de primera visita para que los vecinos que pasan de largo se animen a entrar.",
          ],
          example: {
            label: "Ejemplo de configuración",
            rows: [
              ["Sellos", "Bebida gratis en la 6.ª visita"],
              ["Primera visita", "-15% en su primer pedido"],
              ["Hora baja", "2x1 en pan de 4 a 6 pm"],
            ],
            note: "Configuración de ejemplo: tú eliges las tuyas.",
          },
        },
        bizFacts,
      ],
      faq: [
        { q: "¿Necesito cambiar mi punto de venta?", a: "No. Tu cajero escanea el código del cliente, captura el cobro y toma foto del ticket." },
        { q: "¿Cuánto cuesta?", a: "El primer mes es gratis. Después, $99 MXN + IVA al mes por sucursal." },
      ],
    },
  }),
  giro({
    slug: "restaurantes",
    name: "Restaurantes y taquerías",
    page: {
      title: "Programa de lealtad para restaurantes y taquerías · Bumelio",
      description:
        "Cashback, 2x1 y postre de cumpleaños para que tus comensales regresen. Programa de lealtad para restaurantes y taquerías, sin cambiar tu caja.",
      eyebrow: "Para restaurantes y taquerías",
      h1: [{ text: "Que regresen por" }, { text: "la otra orden", tone: violet }],
      lead:
        "Bumelio es un programa de lealtad para restaurantes y taquerías: tus comensales ganan cashback que solo pueden usar contigo, y tú llenas las horas tranquilas con promociones.",
      sections: [
        {
          h2: "La promoción que mejor funciona",
          body: [
            "El cashback encaja con cuentas medianas y familias que vuelven: el saldo solo sirve en tu negocio, así que es una razón concreta para regresar. Un 2x1 entre semana o un postre de cumpleaños completan la mezcla.",
          ],
          example: {
            label: "Ejemplo de configuración",
            rows: [
              ["Cashback", "5% en cada cuenta"],
              ["Martes", "2x1 en tacos de pastor"],
              ["Cumpleaños", "Postre gratis"],
            ],
            note: "Configuración de ejemplo: tú eliges las tuyas.",
          },
        },
        bizFacts,
      ],
      faq: [
        { q: "¿El cashback me cuesta dinero?", a: "El saldo que acumula tu cliente solo se usa en tu negocio, cuando regresa a consumir." },
        { q: "¿Puedo tener varias sucursales?", a: "Sí. Cada sucursal suma $99 MXN + IVA al mes y tiene sus propios cajeros." },
      ],
    },
  }),
  giro({
    slug: "barberias",
    name: "Barberías y salones",
    page: {
      title: "Programa de lealtad para barberías y salones · Bumelio",
      description:
        "Llena tus horas bajas con descuentos y haz que tus clientes vuelvan cada mes. Programa de lealtad para barberías y salones de belleza.",
      eyebrow: "Para barberías y salones",
      h1: [{ text: "Llena la silla" }, { text: "en tus horas bajas", tone: violet }],
      lead:
        "Bumelio es un programa de lealtad para barberías y salones: das descuentos justo en tus horas tranquilas y premias a quien vuelve cada mes, sin cambiar cómo cobras.",
      sections: [
        {
          h2: "La promoción que mejor funciona",
          body: [
            "Tu agenda tiene horas llenas y horas vacías. Un descuento directo solo en las vacías mueve clientes sin regalar tus horas buenas, y los sellos premian a quien se corta contigo cada mes.",
          ],
          example: {
            label: "Ejemplo de configuración",
            rows: [
              ["Horas bajas", "-20% de lunes a jueves, 3 a 6 pm"],
              ["Sellos", "Corte gratis en la 8.ª visita"],
              ["Primera visita", "-15%"],
            ],
            note: "Configuración de ejemplo: tú eliges las tuyas.",
          },
        },
        bizFacts,
      ],
      faq: [{ q: "¿Puedo limitar el descuento a ciertos horarios?", a: "Sí. Tú decides los días y las horas en que aplica." }],
    },
  }),
  giro({
    slug: "spas",
    name: "Spas y bienestar",
    page: {
      title: "Programa de lealtad para spas y centros de bienestar · Bumelio",
      description:
        "Atrae clientes nuevos con un beneficio de primera visita y haz que regresen. Programa de lealtad para spas y centros de bienestar.",
      eyebrow: "Para spas y bienestar",
      h1: [{ text: "Que te prueben" }, { text: "y se queden", tone: violet }],
      lead:
        "Bumelio es un programa de lealtad para spas y centros de bienestar: un beneficio de primera visita atrae a quien no te conoce y el cashback lo trae de regreso.",
      sections: [
        {
          h2: "La promoción que mejor funciona",
          body: [
            "En servicios de ticket alto, la primera visita es la barrera. Un descuento de bienvenida baja esa barrera, y el cashback convierte esa visita en la segunda.",
          ],
          example: {
            label: "Ejemplo de configuración",
            rows: [
              ["Primera visita", "-15%"],
              ["Cashback", "5% en cada servicio"],
            ],
            note: "Configuración de ejemplo: tú eliges las tuyas.",
          },
        },
        bizFacts,
      ],
      faq: [{ q: "¿Me sirve si trabajo con citas?", a: "Sí. El beneficio se aplica al cobrar, sin importar cómo agendes." }],
    },
  }),
  giro({
    slug: "gimnasios",
    name: "Gimnasios",
    page: {
      title: "Programa de lealtad para gimnasios · Bumelio",
      description:
        "Premia la constancia con sellos por visita y atrae nuevos socios con primera visita gratis o con descuento. Programa de lealtad para gimnasios.",
      eyebrow: "Para gimnasios",
      h1: [{ text: "Premia la" }, { text: "constancia", tone: violet }],
      lead:
        "Bumelio es un programa de lealtad para gimnasios: los sellos premian a quien entrena seguido y el beneficio de primera visita trae vecinos a probar tus clases.",
      sections: [
        {
          h2: "La promoción que mejor funciona",
          body: [
            "La visita frecuente es justo lo que quieres reforzar. Los sellos convierten cada entrenamiento en progreso hacia un premio, como un mes con descuento o un producto de tu tienda.",
          ],
          example: {
            label: "Ejemplo de configuración",
            rows: [
              ["Sellos", "Bebida de proteína gratis cada 10 visitas"],
              ["Primera visita", "Clase de prueba gratis"],
            ],
            note: "Configuración de ejemplo: tú eliges las tuyas.",
          },
        },
        bizFacts,
      ],
      faq: [{ q: "¿Funciona con membresías?", a: "Sí. Los beneficios se aplican a lo que cobras en caja: visitas, clases o productos." }],
    },
  }),
  giro({
    slug: "ferreterias",
    name: "Ferreterías y tiendas",
    page: {
      title: "Programa de lealtad para ferreterías y tiendas de barrio · Bumelio",
      description:
        "Que tus clientes no se vayan a la cadena: cashback y sellos para ferreterías, papelerías y tiendas de barrio, sin cambiar tu caja.",
      eyebrow: "Para ferreterías y tiendas",
      h1: [{ text: "Que no se vayan" }, { text: "a la cadena", tone: violet }],
      lead:
        "Bumelio es un programa de lealtad para ferreterías, papelerías y tiendas de barrio: tus clientes acumulan cashback y sellos contigo, como en las cadenas, pero en el negocio de su colonia.",
      sections: [
        {
          h2: "La promoción que mejor funciona",
          body: [
            "Las cadenas tienen programas de puntos; la tienda de la esquina casi nunca. Con cashback y sellos le das a tu cliente lo mismo, y él ve en su celular lo que lleva acumulado contigo.",
          ],
          example: {
            label: "Ejemplo de configuración",
            rows: [
              ["Cashback", "3% en cada compra"],
              ["Sellos", "Producto de regalo en la 6.ª visita"],
            ],
            note: "Configuración de ejemplo: tú eliges las tuyas.",
          },
        },
        bizFacts,
      ],
      faq: [{ q: "¿Necesito internet en la caja?", a: "Necesitas un celular o tableta con internet para escanear el código del cliente." }],
    },
  }),
]);

/* ---- Preguntas frecuentes (personas) -------------------------------------- */

export const faqPeople: ContentPage = {
  path: "/preguntas-frecuentes/",
  audience: "people",
  title: "Preguntas frecuentes · Bumelio",
  description:
    "Qué es Bumelio, cuánto cuesta, cómo se usa el código, dónde se usa el cashback y qué es Pro. Respuestas cortas a lo que más nos preguntan.",
  crumbs: [{ label: "Preguntas frecuentes", href: "/preguntas-frecuentes/" }],
  eyebrow: "Dudas",
  h1: [{ text: "Lo que más" }, { text: "nos preguntan", tone: violet }],
  lead: "Respuestas cortas sobre cómo funciona Bumelio para personas. Si tienes un negocio, las dudas de dueños están en la página para negocios.",
  sections: [],
  faq: [
    { q: "¿Qué es Bumelio?", a: "Una app gratuita que te da cashback, descuentos, sellos y productos gratis en los negocios de tu colonia. Muestras tu código al pagar y el beneficio se aplica al momento." },
    { q: "¿Cuánto cuesta?", a: "La cuenta es gratis para siempre. Pro cuesta $99 MXN al mes y te da el triple de beneficios, hasta 12% de cashback y más de 15 promociones exclusivas." },
    { q: "¿Qué datos me piden?", a: "Solo tu número de celular para crear la cuenta. Tus datos viajan cifrados y tú decides qué compartes." },
    { q: "¿Cómo uso un beneficio?", a: "Al pagar en un negocio afiliado, muestra tu código de Bumelio. El cajero lo escanea y el beneficio se aplica en ese momento." },
    { q: "¿Por qué mi código cambia?", a: "Cambia cada 25 segundos para que nadie pueda copiarlo ni usarlo por ti." },
    { q: "¿Dónde uso mi cashback?", a: "En el mismo negocio donde lo ganaste. Lo ves en la app, negocio por negocio." },
    { q: "¿Qué tipos de beneficio hay?", a: "Cinco: cashback, descuento directo, primera visita, sellos por visita y productos gratis. Cada negocio elige los suyos." },
    { q: "Mi negocio favorito no está, ¿qué hago?", a: "Propónlo desde la app. Así sabemos dónde quieres usar tus beneficios." },
  ],
  related: [
    { label: "Cómo funciona", href: "/como-funciona/" },
    { label: "Tipos de beneficio", href: "/beneficios/" },
    { label: "Preguntas de negocios", href: "/negocios/#dudas" },
  ],
};

/* ---- Acerca de ------------------------------------------------------------ */

export const about: ContentPage = {
  path: "/acerca/",
  audience: "people",
  title: "Acerca de Bumelio · Qué es y cómo funciona",
  description:
    "Bumelio es una red de beneficios que conecta a las personas con los negocios de su ciudad. Qué es, para quién es, cuánto cuesta y cómo gana dinero.",
  crumbs: [{ label: "Acerca de", href: "/acerca/" }],
  eyebrow: "Acerca de",
  h1: [{ text: "Una red que" }, { text: "premia salir", tone: violet }],
  lead:
    "Bumelio es una red de beneficios en México que conecta a las personas con los negocios de su colonia. Las personas reciben cashback, descuentos, sellos y productos gratis; los negocios ganan clientes que regresan y saben quiénes son.",
  sections: [
    {
      h2: "Datos clave",
      facts: [
        ["Qué es", "Red de beneficios y programa de lealtad para negocios locales"],
        ["Dónde", "México"],
        ["Para personas", "Gratis, solo con el celular. Pro: $99 MXN al mes"],
        ["Para negocios", "Primer mes gratis; después $99 MXN + IVA al mes por sucursal"],
        ["Beneficios", "Cashback, descuento directo, primera visita, sellos y productos gratis"],
        ["Cómo se usa", "Código en el celular que cambia cada 25 segundos; se escanea en caja"],
        ["Lema", "Salir tiene sus beneficios"],
      ],
    },
    {
      h2: "Por qué existe",
      body: [
        "Las cadenas grandes tienen programas de puntos; la cafetería, la barbería o la taquería de la esquina casi nunca. Bumelio le da a cualquier negocio local un programa de lealtad completo, sin cambiar su caja, y a las personas una sola app para todos sus lugares.",
      ],
    },
    {
      h2: "Cómo gana dinero Bumelio",
      body: [
        "Los negocios pagan una suscripción mensual por sucursal. Las personas usan Bumelio gratis; quien quiere más beneficios puede pagar Pro.",
      ],
    },
  ],
  related: [
    { label: "Cómo funciona", href: "/como-funciona/" },
    { label: "Para negocios", href: "/negocios/" },
    { label: "Preguntas frecuentes", href: "/preguntas-frecuentes/" },
  ],
};

/* ---- Guías (para dueños de negocio) --------------------------------------- */

interface Guide {
  slug: string;
  short: string;
  page: ContentPage;
}

const guide = (g: { slug: string; short: string; page: Omit<ContentPage, "path" | "audience" | "crumbs"> }): Guide => ({
  ...g,
  page: {
    ...g.page,
    path: `/guias/${g.slug}/`,
    audience: "biz",
    crumbs: [
      { label: "Guías", href: "/guias/" },
      { label: g.page.eyebrow, href: `/guias/${g.slug}/` },
    ],
  },
});

export const guides: Guide[] = [
  guide({
    slug: "programa-de-lealtad-para-negocios",
    short: "Qué es, qué promoción elegir y cómo medir si funciona.",
    page: {
      title: "Cómo crear un programa de lealtad para tu negocio · Guía Bumelio",
      description:
        "Guía práctica para dueños de negocio: qué es un programa de lealtad, qué promoción elegir según tu giro, cuánto ofrecer y cómo medir si funciona.",
      eyebrow: "Guía",
      h1: [{ text: "Cómo crear un programa de lealtad" }, { text: "que sí funcione", tone: violet }],
      lead:
        "Un programa de lealtad es una regla sencilla que premia a tus clientes por regresar. Funciona cuando el premio es fácil de entender, se gana pronto y no le cuesta trabajo a tu cajero.",
      published: "2026-11-27",
      sections: [
        {
          h2: "1. Define qué quieres que pase",
          body: [
            "Antes de elegir la promoción, elige el objetivo. No es lo mismo querer clientes nuevos que querer que los de siempre vengan más seguido, o llenar tus horas tranquilas.",
          ],
          list: [
            "Clientes nuevos: beneficio de primera visita",
            "Que regresen más seguido: sellos por visita o cashback",
            "Llenar horas bajas: descuento directo solo en esos horarios",
            "Que te recuerden: un producto gratis en una fecha especial",
          ],
        },
        {
          h2: "2. Elige la promoción según tu giro",
          body: [
            "Si tu cliente viene seguido y gasta poco (café, pan, tortillas), los sellos funcionan mejor: el premio llega pronto. Si gasta más y viene menos (restaurante, spa), el cashback deja un saldo que lo invita a regresar. Si tienes horas muertas claras (barbería, cine, restaurante a media tarde), el descuento directo en esas horas mueve clientes sin regalar tus horas buenas.",
          ],
        },
        {
          h2: "3. Calcula cuánto ofrecer",
          body: [
            "Haz la cuenta con tu margen, no con el precio. Un beneficio que solo se usa cuando el cliente regresa (sellos, cashback) se paga con la visita extra que provoca.",
          ],
          example: {
            label: "Ejemplo de cálculo",
            rows: [
              ["Ticket promedio", "$85"],
              ["Sellos para el premio", "6 visitas"],
              ["Lo que vendiste en esas visitas", "$510"],
              ["Costo de tu bebida de premio", "$15"],
              ["El premio equivale a", "≈ 3% de lo vendido"],
            ],
            note: "Cifras de ejemplo. Usa tu ticket promedio y el costo real de tu premio.",
          },
        },
        {
          h2: "4. Que no le cueste trabajo a tu caja",
          body: [
            "Si aplicar el beneficio toma más de unos segundos, tu cajero lo va a olvidar en las horas pico. Por eso en Bumelio el cajero solo escanea el código del cliente, captura el cobro y toma foto del ticket; la app hace el resto.",
          ],
        },
        {
          h2: "5. Mide y ajusta",
          body: [
            "Revisa cada mes cuántos beneficios se aplicaron, cuánto dinero entró con ellos y cuántos clientes regresaron. Si una promoción no se usa, el premio está muy lejos o no se entiende: cámbiala.",
          ],
        },
      ],
      faq: [
        { q: "¿Qué es un programa de lealtad?", a: "Una regla que premia a tus clientes por regresar: sellos, cashback, descuentos o regalos." },
        { q: "¿Cuál es la mejor promoción para empezar?", a: "La que responde a tu objetivo: primera visita para atraer, sellos o cashback para que regresen, descuento en horas bajas para llenar tu agenda." },
      ],
      related: [
        { label: "Cashback o descuento: qué conviene", href: "/guias/cashback-o-descuento/" },
        { label: "Bumelio para negocios", href: "/negocios/" },
      ],
    },
  }),
  guide({
    slug: "cashback-o-descuento",
    short: "Las diferencias, cuándo usar cada uno y cómo combinarlos.",
    page: {
      title: "Cashback o descuento: qué le conviene a tu negocio · Guía Bumelio",
      description:
        "Cashback y descuento parecen lo mismo, pero no lo son: uno trae al cliente de regreso y el otro lo atrae hoy. Cuándo usar cada uno en tu negocio.",
      eyebrow: "Guía",
      h1: [{ text: "Cashback o descuento:" }, { text: "qué te conviene", tone: violet }],
      lead:
        "El descuento premia la compra de hoy; el cashback premia la siguiente. Por eso el descuento sirve para atraer y el cashback para que el cliente regrese.",
      published: "2026-11-27",
      sections: [
        {
          h2: "La diferencia en una frase",
          body: [
            "Con un descuento, el cliente paga menos ahora y no tiene por qué volver. Con cashback, paga lo mismo hoy pero se lleva un saldo que solo puede usar contigo, así que tiene una razón para regresar.",
          ],
          example: {
            label: "Ejemplo con la misma cuenta",
            rows: [
              ["Cuenta", "$200"],
              ["Descuento del 5%", "Paga $190 hoy"],
              ["Cashback del 5%", "Paga $200 y se lleva $10 para su próxima visita"],
            ],
            note: "Cifras de ejemplo.",
          },
        },
        {
          h2: "Cuándo usar descuento",
          list: [
            "Para llenar horas o días tranquilos",
            "Para que alguien te pruebe por primera vez",
            "Cuando tu competencia está a la vuelta y el precio decide",
          ],
        },
        {
          h2: "Cuándo usar cashback",
          list: [
            "Cuando quieres que el cliente regrese",
            "Cuando tus cuentas son medianas o altas",
            "Cuando no quieres bajar tu precio de lista",
          ],
        },
        {
          h2: "Combinarlos",
          body: [
            "Muchos negocios usan los dos: descuento de primera visita para atraer y cashback para las siguientes. En Bumelio puedes activar ambos y ver cuál te deja más dinero.",
          ],
        },
      ],
      faq: [
        { q: "¿El cashback es más caro que el descuento?", a: "No necesariamente: el cashback solo se usa cuando el cliente regresa a consumir contigo, y parte del saldo puede no usarse." },
      ],
      related: [
        { label: "Cómo crear un programa de lealtad", href: "/guias/programa-de-lealtad-para-negocios/" },
        { label: "Bumelio para negocios", href: "/negocios/" },
      ],
    },
  }),
];

export const guidesIndex: ContentPage = {
  path: "/guias/",
  audience: "biz",
  title: "Guías para dueños de negocio · Bumelio",
  description:
    "Guías prácticas para traer clientes de regreso: programas de lealtad, cashback, descuentos y promociones para negocios locales en México.",
  crumbs: [{ label: "Guías", href: "/guias/" }],
  eyebrow: "Guías",
  h1: [{ text: "Guías para que" }, { text: "regresen", tone: violet }],
  lead: "Ideas prácticas para dueños de negocio: cómo atraer clientes nuevos, hacer que regresen y medir qué funciona.",
  sections: [],
  related: guides.map((g) => ({ label: g.page.h1.map((s) => s.text).join(" "), href: g.page.path, text: g.short })),
};

/* ---- Legales -------------------------------------------------------------- */

export const privacy: ContentPage = {
  path: "/privacidad/",
  audience: "people",
  title: "Aviso de privacidad · Bumelio",
  description: "Aviso de privacidad de Bumelio: qué datos personales recabamos, para qué los usamos y cómo ejercer tus derechos ARCO.",
  crumbs: [{ label: "Aviso de privacidad", href: "/privacidad/" }],
  eyebrow: "Legal",
  h1: [{ text: "Aviso de privacidad" }],
  lead: `Última actualización: ${company.updated}. Este aviso se emite conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.`,
  noindex: !legalReady,
  sections: [
    {
      h2: "Responsable",
      body: [
        `${missing(company.legalName)} (“Bumelio”), con domicilio en ${missing(company.address)}, es responsable del tratamiento de tus datos personales. Contacto: ${missing(company.email)}.`,
      ],
    },
    {
      h2: "Datos que recabamos",
      list: [
        "Personas: número de celular y, si los proporcionas, nombre y correo.",
        "Negocios: nombre del negocio, ciudad, nombre y datos de contacto del responsable, y datos de facturación.",
        "Uso del servicio: beneficios aplicados, negocio, fecha, monto capturado y foto del ticket.",
      ],
    },
    {
      h2: "Para qué los usamos",
      body: ["Finalidades necesarias:"],
      list: [
        "Crear y administrar tu cuenta.",
        "Aplicar y registrar beneficios, cashback y sellos.",
        "Verificar los beneficios aplicados y prevenir fraudes.",
        "Cobrar y facturar la suscripción de negocios y de Pro.",
        "Atender dudas y solicitudes.",
      ],
    },
    {
      h2: "Finalidades adicionales",
      body: [
        "Enviarte promociones y mostrar a los negocios información agregada sobre hábitos de consumo. Puedes negarte en cualquier momento escribiendo al correo de contacto, sin que eso afecte el servicio.",
      ],
    },
    {
      h2: "Transferencias",
      body: [
        "Los negocios afiliados ven los beneficios que aplicaste con ellos. No vendemos tus datos. Podemos compartirlos con proveedores que nos prestan servicios (alojamiento, mensajería, pagos) bajo contrato, y con autoridades cuando la ley lo exija.",
      ],
    },
    {
      h2: "Derechos ARCO y revocación",
      body: [
        `Puedes acceder, rectificar, cancelar u oponerte al tratamiento de tus datos, o revocar tu consentimiento, escribiendo a ${missing(company.email)} con tu nombre, el derecho que quieres ejercer y una identificación. Te respondemos en un máximo de 20 días hábiles.`,
      ],
    },
    {
      h2: "Cambios a este aviso",
      body: ["Publicaremos cualquier cambio en esta página, con su fecha de actualización."],
    },
  ],
};

export const terms: ContentPage = {
  path: "/terminos/",
  audience: "people",
  title: "Términos y condiciones · Bumelio",
  description: "Términos y condiciones de uso de Bumelio para personas y negocios afiliados.",
  crumbs: [{ label: "Términos y condiciones", href: "/terminos/" }],
  eyebrow: "Legal",
  h1: [{ text: "Términos y condiciones" }],
  lead: `Última actualización: ${company.updated}. Al crear una cuenta o afiliar un negocio aceptas estos términos.`,
  noindex: !legalReady,
  sections: [
    {
      h2: "El servicio",
      body: [
        `Bumelio, operado por ${missing(company.legalName)}, es una plataforma que conecta a personas con negocios afiliados que ofrecen beneficios: cashback, descuentos, primera visita, sellos y productos gratis.`,
      ],
    },
    {
      h2: "Beneficios",
      list: [
        "Cada negocio define sus beneficios, condiciones y vigencia, y es responsable de cumplirlos.",
        "El cashback es saldo para consumir en el negocio que lo otorgó; no es dinero en efectivo ni se puede transferir.",
        "Bumelio puede anular beneficios obtenidos con información falsa o mediante fraude.",
      ],
    },
    {
      h2: "Cuentas",
      body: ["Tu cuenta es personal. Cuida el acceso a tu celular: tu código cambia cada 25 segundos, pero quien tenga tu teléfono desbloqueado puede usarlo."],
    },
    {
      h2: "Suscripciones",
      list: [
        "Pro cuesta $99 MXN al mes y se renueva mensualmente hasta que lo canceles.",
        "Negocios: primer mes gratis; después, $99 MXN + IVA al mes por sucursal. Puedes cancelar cuando quieras y sin costo.",
      ],
    },
    {
      h2: "Contacto",
      body: [`Para dudas sobre estos términos escribe a ${missing(company.email)}.`],
    },
  ],
};

/* ---- Todas las páginas, para rutas, sitemap y llms.txt -------------------- */

export const contentPages: ContentPage[] = [
  howItWorks,
  benefitsIndex,
  ...benefitTypes.map((b) => b.page),
  ...giros.map((g) => g.page),
  faqPeople,
  about,
  guidesIndex,
  ...guides.map((g) => g.page),
  privacy,
  terms,
];

/* Enlaces del pie: aprender y legales. */
export const footerLearn: Link[] = [
  { label: "Cómo funciona", href: "/como-funciona/" },
  { label: "Tipos de beneficio", href: "/beneficios/" },
  { label: "Preguntas frecuentes", href: "/preguntas-frecuentes/" },
  { label: "Guías para negocios", href: "/guias/" },
  { label: "Acerca de Bumelio", href: "/acerca/" },
];

export const footerLegal: Link[] = [
  { label: "Aviso de privacidad", href: "/privacidad/" },
  { label: "Términos", href: "/terminos/" },
];
