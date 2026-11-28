/**
 * Every string and link on the page. Nothing is hardcoded in a component.
 *
 * A heading is a list of segments so a word can carry its own colour:
 * `{ text: "beneficios", tone: "lime" }`. A segment with no tone takes
 * the ink colour.
 */

export type Tone = "blue" | "violet" | "lime";

export interface Segment {
  /** Highlighted with a marker stroke behind it. */
  mark?: boolean;
  text: string;
  tone?: Tone;
}

export const site = {
  name: "Bumelio",
  title: "Bumelio · Cashback y descuentos en negocios de tu colonia",
  description:
    "Gratis y solo con tu celular: cashback, descuentos, sellos y productos gratis en cafés, taquerías, barberías y más negocios de tu colonia.",
};

export const nav = {
  home: "/",
  /* The tab the nav sits in is cut into the panel artwork, so it cannot be
     widened: four labels is what fits. The last one is the door to the
     business landing. */
  links: [
    { label: "Beneficios", href: "#benefits" },
    { label: "Cómo funciona", href: "#demo" },
    { label: "Precios", href: "#pricing" },
    { label: "Afilia tu negocio", href: "/negocios/" },
  ],
};

export const hero = {
  badge: "Gratis · en menos de 1 minuto",
  title: [
    { text: "Hay miles de negocios esperando darte" },
    { text: "beneficios", tone: "violet" as Tone },
  ] satisfies Segment[],
  lead: "Seguro ya vas muy seguido a varios de ellos. Y a los que no, es un buen momento para conocerlos.",
  cta: { label: "Crea tu cuenta gratis", href: "/registro/" },
  note: "Solo con tu número de celular",
  /* Real kinds of business with real kinds of benefit: the point of the hero
     is that there are many of each. `pos` is the card's place in the frame as
     a share of it, `drift` how far it floats while the page scrolls past. */
  cards: [
    { key: "cafe", photo: "cafe1", biz: "Café Tostado", benefit: "Bebida gratis", note: "en tu 6.ª visita", tag: "Producto gratis", pos: { x: 11, y: 40.5, w: 22, r: -6 }, m: { x: 2, y: 41, w: 35 }, drift: { y: -0.06, x: 0.012, turn: 1.6 } },
    { key: "barber", photo: "barb1", biz: "Barbería La Navaja", benefit: "-20%", note: "en horas bajas", tag: "Descuento directo", pos: { x: 67, y: 36.5, w: 22, r: 5 }, m: { x: 63, y: 37, w: 35 }, drift: { y: -0.045, x: -0.014, turn: -1.8 } },
    { key: "taco", photo: "taq", biz: "Taquería Los Güeros", benefit: "5% de cashback", note: "en cada cuenta", tag: "Cashback", pos: { x: 10, y: 63, w: 22, r: -4 }, m: { x: 2, y: 62, w: 35 }, drift: { y: -0.03, x: 0.01, turn: 1.2 } },
    { key: "spa", photo: "spa", biz: "Spa Raíz", benefit: "-15%", note: "en tu primera visita", tag: "Primera visita", pos: { x: 68, y: 58, w: 21, r: 4 }, m: { x: 63, y: 58, w: 35 }, drift: { y: -0.07, x: -0.01, turn: -1.4 } },
    { key: "hardware", photo: "ferr", biz: "Ferretería El Tornillo", benefit: "1 sello", note: "por cada visita", pop: true, pos: { x: 2.5, y: 54, w: 17, r: 5 }, drift: { y: -0.085, x: 0.012, turn: 2 } },
    { key: "shoes", photo: "zap", biz: "Zapatería Paso Firme", benefit: "2x1", note: "los martes", pop: true, pos: { x: 80.5, y: 47, w: 17, r: -5 }, drift: { y: -0.08, x: -0.012, turn: -2 } },
    { key: "restaurant", photo: "rest", biz: "Restaurante El Fogón", benefit: "Postre gratis", note: "en tu cumpleaños", pop: true, pos: { x: 76, y: 73, w: 21, r: 3 }, drift: { y: -0.055, x: -0.008, turn: -1.5 } },
  ],
};

/* The scroll demo right under the hero: one journey, four screens of the app. */
export const demo = {
  eyebrow: "Así funciona",
  title: [
    { text: "Usar un beneficio toma" },
    { text: "unos segundos", tone: "lime" as Tone },
  ] satisfies Segment[],
  cta: { label: "Crea tu cuenta gratis", href: "/registro/" },
  steps: [
    {
      key: "home",
      icon: "wallet",
      title: "Mira lo que tienes",
      body: "Tu cashback y tus beneficios disponibles en miles de negocios, siempre a la mano.",
      chip: "Cashback $98.50",
    },
    {
      key: "biz",
      icon: "tag",
      title: "Elige dónde usarlo",
      body: "Cada negocio muestra sus beneficios: cashback, descuentos y productos gratis.",
      chip: "-15% en tu primera visita",
    },
    {
      key: "qr",
      icon: "qr",
      title: "Muestra tu código",
      body: "Lo escanean en caja y cambia cada 25 segundos. Sin tarjetas ni cupones.",
      chip: "Cambia cada 25 s",
    },
    {
      key: "done",
      icon: "check",
      title: "Beneficio aplicado",
      body: "Tu descuento se aplica al momento y tu cashback sigue creciendo.",
      chip: "-$20.10 aplicado",
    },
  ],
};

/* The eyebrow over each section names that section, and matches the word the
   nav uses for it. The frame said "Benefits" over three of the four — the
   block was copied down the page and the label came with it. */
export const benefits = {
  eyebrow: "Beneficios",
  title: [
    { text: "Hay un beneficio para cada forma de" },
    { text: "salir", tone: "violet" as Tone },
  ] satisfies Segment[],
  lead: "Cafés, barberías, taquerías, spas, ferreterías… cada negocio elige cómo darte más por visitarlo. Tú solo disfruta y aplica tus beneficios cada vez que sales.",
  pro: { badge: "Pro", text: "Imagina salir igual y recibir el triple", note: "Con Pro, cada salida te da el triple de beneficios. $99\u00a0MXN al mes.", href: "#pricing" },
  cta: { label: "Crea tu cuenta gratis", href: "/registro/" },
  /* Five kinds of benefit, back to front. The last one is the card in front,
     so it is the only one seen whole. `stamps` draws the stamp row instead of
     a big figure. */
  cards: [
    { key: "cashback", tint: "mint", title: "Cashback", body: "Una parte de cada cuenta vuelve a tu saldo, para usarla en ese mismo lugar.", photo: "taq", biz: "Taquería Los Güeros", value: "5%", note: "de cashback en cada cuenta" },
    { key: "directo", tint: "peach", title: "Descuento directo", body: "Se aplica al pagar. Sin cupones, sin letras chiquitas.", photo: "barb1", biz: "Barbería La Navaja", value: "-20%", note: "en horas bajas" },
    { key: "primera", tint: "lilac", title: "Primera visita", body: "Un regalo de bienvenida por conocer un lugar nuevo.", photo: "spa", biz: "Spa Raíz", value: "-15%", note: "en tu primera visita" },
    { key: "sellos", tint: "blue", title: "Sellos por visita", body: "Cada vez que vas suma, y al completar te llevas el premio.", photo: "ferr", biz: "Ferretería El Tornillo", stamps: { done: 4, total: 6 }, note: "a la 6.ª visita, premio" },
    { key: "gratis", tint: "lime", title: "Productos gratis", body: "Una bebida, un postre, algo de la casa. Solo por ir como siempre.", photo: "rest", biz: "Restaurante El Fogón", value: "Postre gratis", note: "en tu cumpleaños" },
  ],
};

export const features = {
  eyebrow: "Con Bumelio",
  title: [
    [{ text: "Un solo código." }],
    [{ text: "Cientos de negocios." }],
  ] satisfies Segment[][],
  lead: "Así se siente salir cuando cada lugar tiene algo para ti.",
  cards: [
    {
      key: "interface",
      tint: "peach-deep",
      title: "Un solo código para todos tus beneficios",
      body: "Sin una app ni una wallet por cada negocio. Con tu código de Bumelio recibes cada beneficio en cada lugar.",
      orbit: ["cafe1", "barb1", "spa", "zap"],
    },
    {
      key: "security",
      tint: "lilac",
      title: "Cada día se suman cientos de negocios",
      body: "Más lugares donde salir y recibir beneficios, sin que tengas que buscarlos.",
      art: {
        head: "Se afiliaron hoy",
        items: [
          { photo: "taq", biz: "Taquería Los Güeros", when: "hace 12 min", tag: "5% cashback" },
          { photo: "barb1", biz: "Barbería La Navaja", when: "hace 1 h", tag: "-20%" },
          { photo: "rest", biz: "Restaurante El Fogón", when: "hace 3 h", tag: "Postre gratis" },
        ],
      },
    },
    {
      key: "automated",
      tint: "blue-deep",
      /* PROVISIONAL: the real daily-users figure goes here. */
      title: "Más de 10,000 personas lo usan cada día",
      body: "Salen como siempre y aplican sus beneficios.",
      art: { people: ["A", "M", "L", "R", "D"], more: "+" },
    },
    {
      key: "transactions",
      tint: "lime",
      title: "Propón tu lugar favorito",
      body: "Desde la app, invita al negocio que aún no está y gana sus beneficios.",
      art: { label: "En la app", title: "Proponer un negocio", placeholder: "Cafetería La Esquina" },
    },
  ],
};

/* The signs a business puts up: the table tent and the window sticker. */
export const signs = {
  eyebrow: "Búscalo",
  title: [
    { text: "Búscalo en tu" },
    { text: "negocio favorito", tone: "violet" as Tone },
  ] satisfies Segment[],
  lead: "En la vitrina, junto a la caja o en el mostrador: cuando veas el letrero de Bumelio, ahí tienes beneficios. Escanea tu código y listo.",
  places: ["En la vitrina", "Junto a la caja", "En el mostrador"],
  cta: { label: "Crea tu cuenta gratis", href: "/registro/" },
  biz: {
    title: "¿Tienes un negocio?",
    text: "Afíliate y recibe tus letreros para que tus clientes sepan que aquí hay beneficios.",
    cta: { label: "Afilia tu negocio", href: "/negocios/" },
  },
  headline: ["Aquí tienes", "beneficios"],
  caption: "Descarga la app y empieza a disfrutar",
  chip: "Escanea y recibe tu beneficio",
};

export const pricing = {
  eyebrow: "Precios",
  lead: [
    { text: "Salir ya es lo mejor de tu semana. Con Pro," },
    { text: "te devuelve el triple", mark: true },
  ] satisfies Segment[],
  title: [
    { text: "Empieza gratis, sube a" },
    { text: "Pro", tone: "violet" as Tone },
    { text: "cuando quieras" },
  ] satisfies Segment[],
  cta: { label: "Crea tu cuenta gratis", href: "/registro/" },
  plans: [
    {
      key: "free",
      tint: "blue-deep",
      name: "Gratis",
      price: "$0",
      period: "para siempre",
      body: "Tu cuenta en menos de 1 minuto, solo con tu celular.",
      features: [
        "Beneficios en miles de negocios",
        "Un solo código para todos",
        "Propón tus lugares favoritos",
      ],
      button: "Crear cuenta gratis",
      href: "/registro/?plan=free",
    },
    {
      key: "pro",
      tint: "violet",
      badge: "Triple de beneficios",
      name: "Pro",
      price: "$99",
      period: "MXN al mes",
      body: "Para quien sale seguido y quiere sacarle el máximo.",
      features: [
        "El triple de beneficios",
        "Hasta 12% de cashback",
        "+15 promociones exclusivas",
      ],
      button: "Quiero Pro",
      href: "/registro/?plan=pro",
    },
  ],
  biz: { text: "¿Tienes un negocio?", link: { label: "Conoce el plan para negocios", href: "/negocios/" } },
};

export const testimonials = {
  eyebrow: "Historias",
  title: [
    { text: "Así se siente usar" },
    { text: "Bumelio", tone: "violet" as Tone },
    { text: "en tus salidas" },
  ] satisfies Segment[],
  /* Textos de ejemplo: sustituir por testimonios reales cuando los haya. */
  quotes: [
    {
      key: "left",
      tint: "lilac",
      quote:
        "“Empecé con la cuenta gratis. Cuando vi todo lo que me estaba perdiendo, me cambié a Pro y ahora recibo el triple en cada salida.”",
      name: "Daniela Ruiz",
      role: "Pasó de Gratis a Pro",
      initials: "DR",
    },
    {
      key: "center",
      tint: "mint",
      quote:
        "“Me animé a crear mi cuenta gratis solo por probar y me enganché. Ya tengo beneficios en casi todos los lugares a los que voy.”",
      name: "Luis Ángel Mora",
      role: "Beneficios en todo",
      initials: "LM",
    },
    {
      key: "right",
      tint: "peach",
      quote:
        "“Además de los beneficios, Bumelio me enseña qué otros negocios hay cerca. Ya conocí lugares que ni sabía que existían.”",
      name: "Mariana Torres",
      role: "Descubre lugares nuevos",
      initials: "MT",
    },
  ],
};

/* La frase que cierra la página. Se escribe sola mientras se baja y, al final,
   el isotipo se abre como una burbuja que deja paso al pie. */
export const closing = {
  /* Cada palabra es una pieza; la marcada va en lima. */
  words: [{ text: "Salir" }, { text: "tiene" }, { text: "sus" }, { text: "beneficios.", mark: true }],
};

export const footer = {
  title: [{ text: "Tu próxima salida" }, { text: "ya tiene beneficios", tone: "violet" as Tone }] satisfies Segment[],
  lead: "Crea tu cuenta gratis en menos de 1 minuto, solo con tu número de celular.",
  button: { label: "Crea tu cuenta gratis", href: "/registro/" },
  tagline: "Salir tiene sus\u00a0beneficios.",
  columns: [
    { heading: "Explora", links: nav.links.filter((l) => !l.href.startsWith("/")) },
    {
      heading: "Negocios",
      links: [
        { label: "Afilia tu negocio", href: "/negocios/" },
        { label: "Plan para negocios", href: "/negocios/" },
      ],
    },
  ],
  locale: "Español (México)",
  copyright: "© 2026 Bumelio. Todos los derechos reservados.",
  /* Las cuentas aún no existen: los iconos quedan sin enlace. */
  social: [
    { label: "Facebook", icon: "facebook" },
    { label: "Instagram", icon: "instagram" },
    { label: "LinkedIn", icon: "linkedin" },
    { label: "TikTok", icon: "tiktok" },
  ],
};

/* La pantalla de alta del usuario (/registro). Es el mismo recorrido del
   prototipo: celular, código, acceso, plan, pago (solo Pro) y listo. */
export const signup = {
  description: "Crea tu cuenta de Bumelio gratis en menos de 1 minuto, solo con tu número de celular, y recibe beneficios en negocios de tu colonia.",
  side: {
    title: "Estás a un minuto de tu primer beneficio",
    text: "Crea tu cuenta, muestra tu código en tu lugar favorito y empieza a recibir beneficios desde hoy.",
    safe: "Tus datos viajan cifrados y tú decides qué compartes.",
  },
};

/* ==========================================================================
   /negocios — la página para quien quiere afiliar su negocio.
   Bumelio le habla de frente al dueño: ligero, cercano, de tú.
   Las cifras y nombres de las ilustraciones son de ejemplo.
   ========================================================================== */
export const biz = {
  title: "Programa de lealtad para tu negocio · Bumelio",
  description:
    "Trae clientes de regreso con cashback, sellos y descuentos sin cambiar tu caja. Primer mes gratis; después, $99 MXN + IVA por sucursal.",
  nav: {
    links: [
      { label: "La red", href: "#red" },
      { label: "Promociones", href: "#promos" },
      { label: "Bummy", href: "#bummy" },
      { label: "Cómo empezar", href: "#empezar" },
      { label: "Precio", href: "#precio" },
    ],
    client: { label: "Soy cliente", href: "/" },
    login: { label: "Iniciar sesión", href: "/negocios/login/" },
    cta: { label: "Afíliate gratis", href: "/afiliar/" },
  },
  /* Where the owner goes to sign up, sign in or ask for help. */
  links: { join: "/afiliar/", login: "/negocios/login/" },
  talk: {
    label: "Hablar con alguien",
    /* Fill one of these in when there is a real line: with a WhatsApp number
       the button opens the chat, otherwise it opens the form (a demo). */
    whatsapp: "",
    dialog: {
      title: "Cuéntanos y te ayudamos",
      text: "Una persona de Bumelio te contesta lo que quieras saber antes de afiliarte.",
      name: "Tu nombre",
      phone: "Tu WhatsApp (10 dígitos)",
      doubt: "¿Qué quieres saber?",
      doubtPlaceholder: "Por ejemplo: tengo 3 sucursales, ¿cómo funciona?",
      send: "Quiero que me escriban",
      thanksTitle: "Listo, ya quedó tu mensaje",
      thanksText: "Demostración: por ahora no se envía a nadie. Cuando la línea de ayuda esté activa, aquí empieza la conversación.",
      close: "Cerrar",
    },
  },
  incl: "Incluido en tus $99 MXN",
  hero: {
    eyebrow: "Para negocios",
    title: [[{ text: "Entra a la red que trae" }], [{ text: "nuevos clientes a tu negocio.", tone: "violet" as Tone }]] satisfies Segment[][],
    text: "Fidelízalos, dales beneficios y haz que vuelvan a tu sucursal una y otra vez.",
    cta: { label: "Afíliate gratis", href: "/afiliar/" },
    form: {
      brand: "Nombre de tu negocio",
      city: "Tu ciudad",
      phone: "Tu celular",
      button: "Afíliate gratis",
      errBrand: "Escribe el nombre de tu negocio.",
      errPhone: "Escribe tu celular a 10 dígitos.",
      errCity: "Escribe tu ciudad.",
      cities: ["Ciudad de México", "Guadalajara", "Monterrey", "Puebla", "Querétaro", "León", "Mérida", "Tijuana", "Cancún", "Toluca", "San Luis Potosí", "Aguascalientes"],
    },
    /* Una sola oferta bajo el formulario: gratis ahora, $99 MXN después. */
    offer: { strong: "Primer mes gratis.", rest: "Después, $99 MXN + IVA por sucursal. Cancelas cuando quieras." },
    /* La red en movimiento: personas (retratos generados con IA, provisionales)
       que van a negocios y se llevan un beneficio. La quinta columna es el
       negocio del dueño que mira la página. */
    scene: {
      cols: [
        { name: "Ana", img: "p1", spent: "Gastó $85", perk: "Bebida gratis", biz: { name: "Café Tostado", photo: "cafe1" } },
        { name: "Luis", img: "p8", spent: "Gastó $190", perk: "2x1 los martes", biz: { name: "Taquería Los Güeros", photo: "taq" } },
        { name: "Mariana", img: "p3", spent: "Gastó $245", perk: "-15% primera visita", biz: { name: "Tu negocio", photo: "" }, yours: true },
        { name: "Carlos", img: "p2", spent: "Gastó $180", perk: "-20% en horas bajas", biz: { name: "Barbería La Navaja", photo: "barb1" } },
        { name: "Lupita", img: "p5", spent: "Gastó $320", perk: "Cashback 5%", biz: { name: "Spa Raíz", photo: "spa" } },
      ],
      /* Gente que va de un negocio a otro, y llega al tuyo. */
      travelers: ["p6", "p7", "p4"],
      yours: "Tu negocio",
    },
    /* Lo esencial, en tres frases, cada una con su pequeña ilustración. */
    pointsTitle: "Y esto es lo que pasa cuando te sumas",
    points: [
      {
        kind: "new",
        title: "Te llegan clientes nuevos",
        text: "Personas de la red que no te conocían te encuentran y ven tus beneficios.",
        badge: "Nuevos",
      },
      {
        kind: "till",
        title: "Los conoces desde la caja",
        text: "Preguntas “¿tienes Bumelio?”. Si no, se registra ahí mismo y desde ese día sabes cuándo regresa.",
        ask: "¿Tienes Bumelio?",
        answer: "Me registro ahorita",
      },
      {
        kind: "trend",
        title: "Ves a dónde van",
        text: "Conoce hábitos y tendencias de tus clientes: dónde más compran y qué los hace volver.",
        label: "Ejemplo",
        bars: [
          { name: "Cafeterías", pct: 82 },
          { name: "Taquerías", pct: 58 },
          { name: "Barberías", pct: 34 },
        ],
      },
    ],
    girosLead: "En la red ya hay clientes de",
    giros: ["Cafeterías", "Taquerías", "Barberías", "Spas", "Zapaterías", "Restaurantes", "Ferreterías", "Gimnasios", "Papelerías", "Florerías", "Dentistas", "Pastelerías"],
  },
  /* Cómo crece la red: tres negocios, cada uno con sus clientes. Al sumarse
     uno, sus clientes conocen a los demás negocios y los de los demás lo
     conocen a él. Sin cifras inventadas: es una ilustración. */
  network: {
    eyebrow: "La red",
    title: "Cada negocio que se suma trae a sus clientes.",
    lead: "Mira qué pasa en la red cuando se suman tres negocios.",
    steps: [
      { n: "1", title: "Se suma un negocio", text: "Café Tostado entra y trae a sus clientes." },
      { n: "2", title: "Se suma otro", text: "La Taquería llega con los suyos. Ahora los de uno descubren al otro." },
      { n: "3", title: "Entras tú", text: "Te encuentran personas que ya consumen en la red, y tus clientes descubren más lugares." },
    ],
    hint: "Toca cada paso",
    /* Los círculos: dos negocios que ya están y el del dueño. */
    bizs: [
      { key: "a", name: "Café Tostado", photo: "cafe1" },
      { key: "b", name: "Taquería Los Güeros", photo: "taq" },
      { key: "c", name: "Tu negocio", photo: "" },
    ],
  },
  /* Dales una razón para volver: las cinco promociones en las mismas tarjetas
     que la página de usuarios (`Benefits.astro`). Cada tarjeta dice lo que ve
     el cliente en tu negocio y por qué regresa. */
  promos: {
    eyebrow: "Fidelízalos",
    title: [{ text: "Dales una razón para" }, { text: "volver.", tone: "violet" as Tone }] satisfies Segment[],
    lead: "Tú eliges cómo enamorar a tus clientes. Cada tarjeta muestra lo que ve el cliente y por qué regresa. Y las puedes combinar.",
    cta: { label: "Afíliate gratis", href: "/afiliar/" },
    cards: [
      { key: "cashback", tint: "mint", title: "Cashback", body: "Su saldo solo sirve en tu negocio. Para usarlo, regresa.", biz: "Tu negocio", value: "5%", note: "de regreso en su saldo" },
      { key: "directo", tint: "peach", title: "Descuento directo", body: "Viene justo en tus horas bajas, cuando más lo necesitas.", biz: "Tu negocio", value: "-20%", note: "en tus horas bajas" },
      { key: "primera", tint: "lilac", title: "Primera visita", body: "Se anima a probarte. Si le gusta, se queda.", biz: "Tu negocio", value: "-15%", note: "en su primera visita" },
      { key: "sellos", tint: "blue", title: "Sellos por visita", body: "Cada visita la acerca al premio. Quiere completar su tarjeta.", biz: "Tu negocio", stamps: { done: 4, total: 6 }, note: "a la 6.ª visita, premio" },
      { key: "gratis", tint: "lime", title: "Productos gratis", body: "Un detalle que se recuerda. Regresa a celebrarlo contigo.", biz: "Tu negocio", value: "Postre gratis", note: "de cumpleaños" },
    ],
  },
  /* Sección 4: conocerlos y que Bummy te diga qué hacer, en un solo panel. */
  know: {
    eyebrow: "Conócelos",
    title: "Ya no tienes que adivinar quién regresa.",
    lead: "Qué campaña te deja dinero, quién regresa y qué activar con Bummy.",
    camp: {
      title: "Qué campaña te deja dinero",
      text: "Beneficios aplicados y dinero que dejó cada una.",
      unit: "beneficios aplicados",
      earned: "ingresados",
      rows: [
        { name: "2x1 en cafés", applied: 128, income: "$14,300", width: 86 },
        { name: "-20% en horas bajas", applied: 74, income: "$8,900", width: 58 },
        { name: "Postre gratis", applied: 31, income: "$1,150", width: 22 },
      ],
    },
    freq: {
      title: "Quién regresa",
      text: "Cuándo vino cada uno por última vez. Pasados 30 días, en rojo.",
      rows: [
        { who: "Ana", days: 2, img: "p1" },
        { who: "Luis", days: 6, img: "p2" },
        { who: "Lupita", days: 13, img: "p5" },
        { who: "Ramón", days: 21, img: "p7" },
        { who: "Mariana", days: 34, img: "p3" },
        { who: "Carlos", days: 47, img: "p4" },
      ],
    },
    bummy: {
      title: "Y Bummy te dice qué hacer",
      text: "Te dice qué activar, por qué y cuánto podrías ganar. Tú solo dices que sí.",
    },
    note: "Datos de ejemplo.",
  },
  ai: {
    gain: { label: "Si lo activas", big: "+$1,860", note: "estimados al mes" },
    chat: [
      "Tus martes de 4 a 6 pm son tu hora más floja: vienen la mitad de clientes que los demás días.",
      "Y 62 de tus clientes frecuentes casi nunca vienen por la tarde. Un descuento a esa hora les da una razón para venir.",
    ],
    ask: "¿Activamos -15% los martes de 4 a 6 pm para tus clientes frecuentes?",
    yes: "Sí, actívalo",
    no: "Ahora no",
  },
  till: {
    eyebrow: "Tu caja",
    title: "Cobras igual que siempre.",
    lead: "No conectas nada a tu sistema de cobro. Tu cajero escanea, captura y listo: tres pasos.",
    steps: [
      { n: 1, title: "Escanea el código", text: "El cliente muestra su código y tu cajero lo escanea desde la app." },
      { n: 2, title: "Captura el cobro", text: "Anota el total y toma foto del ticket. Bumelio checa que coincidan." },
      { n: 3, title: "Listo", text: "El cliente recibe su beneficio y tú lo ves al instante." },
    ],
    more: "Y para tener el control de tu caja",
    cut: {
      title: "Tu corte del día",
      text: "Al cierre ves cuánto beneficio diste, para compararlo con tu caja.",
      rows: [
        { label: "Cashback", value: "$320.00" },
        { label: "Descuentos", value: "$1,240.00" },
        { label: "Productos gratis", value: "12" },
      ],
    },
    pin: {
      title: "Un PIN por cajero",
      text: "Cada cajero entra con su PIN, así sabes quién dio cada beneficio.",
      people: [
        { name: "Mariana", box: "Caja 1" },
        { name: "Luis", box: "Caja 2" },
      ],
    },
  },
  price: {
    eyebrow: "Precio",
    title: "Empieza gratis. Después, $99 MXN al mes.",
    lead: "Tu primer mes no cuesta nada. Después son unos $3 al día por sucursal, más IVA, y cancelas cuando quieras. Sin planes escondidos: todo lo que viste viene incluido.",
    fast: {
      big: "Menos de 3 minutos",
      text: "Es lo que tardas en afiliarte. Y desde ese momento ya puedes dar beneficios a tus nuevos clientes.",
    },
    plan: {
      name: "Negocio",
      first: { big: "Gratis", note: "tu primer mes" },
      then: "Después, $99 MXN + IVA por sucursal, al mes.",
      chip: "Sin compromiso",
      features: [
        "Tu negocio dentro de la red de Bumelio",
        "Promociones de todo tipo",
        "Frecuencia de tus clientes y ROI de cada campaña",
        "Bummy, tu agente de IA",
        "App para tu caja, con PIN por cajero",
        "Corte de beneficios",
        "Cancelas cuando quieras, sin costo",
      ],
      button: { label: "Afíliate gratis", href: "/afiliar/" },
    },
    promo: {
      label: "¿Tienes un código de promoción?",
      placeholder: "Escríbelo aquí",
      apply: "Aplicar",
      ok: "Listo, guardamos tu código. Lo aplicaremos al afiliarte.",
    },
  },
  /* "Afíliate en 3 minutos": la línea que se enciende al bajar. Los pasos
     siguen los del alta en /afiliar. */
  flow: {
    eyebrow: "Cómo empezar",
    title: "En 3 minutos ya estás dentro.",
    lead: "Sin papeleos largos y sin cambiar tu caja. Hoy te afilias y hoy ya puedes dar beneficios.",
    steps: [
      { n: "1", title: "Crea tu cuenta", text: "Con ella entras al administrador web y a la app de tu caja." },
      { n: "2", title: "Cuéntanos de tu negocio", text: "Tu razón social, tus marcas y tus sucursales. Cada sucursal es de $99 MXN + IVA al mes." },
      { n: "3", title: "Elige tu primera campaña", text: "Parte de una plantilla: cashback, descuento, primera visita… y ajústala a tu gusto." },
      { n: "4", title: "Recibe tu código de caja", text: "Te identifica cuando escaneas. Instala la app de tu caja y ya puedes dar beneficios." },
    ],
    cta: { label: "Afíliate gratis", href: "/afiliar/" },
    micro: "Menos de 3 minutos · Primer mes gratis",
  },
  /* Textos de ejemplo: sustituir por testimonios reales de dueños cuando los haya. */
  wall: {
    eyebrow: "Dueños",
    title: "Dueños como tú ya están dentro.",
    note: "Textos de ejemplo",
    columns: [
      [
        { quote: "Por fin sé quién regresa y quién dejó de venir. Ya no mando descuentos a ciegas.", name: "Karla Núñez", role: "Cafetería", initials: "KN", tint: "mint" },
        { quote: "Mi cajero aprendió en una tarde. Escanea, captura y toma la foto del ticket.", name: "Héctor Salinas", role: "Taquería", initials: "HS", tint: "peach" },
        { quote: "Lancé la primera visita con -15% y la dejé corriendo todo el mes.", name: "Paola Ibarra", role: "Barbería", initials: "PI", tint: "lilac" },
      ],
      [
        { quote: "Lo que más me gusta es que mi caja sigue igual. No tuve que cambiar nada.", name: "Ricardo Vela", role: "Papelería", initials: "RV", tint: "blue" },
        { quote: "Bummy me avisó qué activar un martes flojo. Lo hice y se llenó.", name: "Sofía Montaño", role: "Panadería", initials: "SM", tint: "lemon" },
        { quote: "Con el corte de beneficios cuadro mi caja al cierre sin dolor de cabeza.", name: "Andrés Lozano", role: "Fonda", initials: "AL", tint: "mint" },
      ],
      [
        { quote: "Tengo tres sucursales y cada una tiene sus cajeros con su PIN. Sé quién activó qué.", name: "Mónica Treviño", role: "Estética", initials: "MT", tint: "lilac" },
        { quote: "Los sellos por visita hicieron que mis clientes de siempre vinieran un poco más.", name: "Iván Cabrera", role: "Lavandería", initials: "IC", tint: "peach" },
        { quote: "Me afilié un viernes en la tarde y el sábado ya estaba dando beneficios.", name: "Lupita Ferrer", role: "Dulcería", initials: "LF", tint: "blue" },
      ],
    ],
  },
  faq: {
    eyebrow: "Dudas",
    title: "Lo que todo dueño pregunta antes de empezar.",
    lead: "Si la tuya no está aquí, una persona de Bumelio te contesta.",
    items: [
      { q: "¿Cuánto cuesta?", a: "Tu primer mes es gratis. Después, $99 MXN + IVA por sucursal, al mes. Es un solo plan y todo lo que viste en esta página viene incluido." },
      { q: "¿Puedo cancelar?", a: "Sí, cuando quieras y sin costo. Si cancelas durante el primer mes gratis, no pagas nada." },
      { q: "¿Tengo que integrar mi punto de venta?", a: "No. Tu caja sigue igual: tu cajero escanea el código del cliente, captura el cobro y toma foto del ticket." },
      { q: "¿Cómo sé que cada beneficio es real?", a: "Bumelio compara el total que captura tu cajero con la foto del ticket. Además, cada cajero entra con su PIN y al cierre ves tu corte de beneficios." },
      { q: "¿Qué promociones puedo dar?", a: "Cashback, descuento directo, primera visita, sellos por visita y productos gratis. Puedes combinarlas y medir cuál te deja más." },
      { q: "¿Y si tengo más de una sucursal?", a: "Las das de alta al afiliarte. Cada sucursal suma $99 MXN + IVA al mes y cada una tiene sus propios cajeros." },
      { q: "Tengo un código de promoción, ¿dónde lo uso?", a: "En la sección de precio de esta página o en el último paso del alta. Lo aplicamos al afiliarte." },
      { q: "¿Cuánto tardo en afiliarme?", a: "Menos de 3 minutos. Desde ese momento ya puedes dar beneficios a tus clientes." },
    ],
    talk: { text: "¿Algo más?", label: "Hablar con alguien" },
  },
  close: {
    title: [{ text: "Ana ya está en Bumelio." }, { text: "Falta tu negocio.", tone: "violet" as Tone }] satisfies Segment[],
    text: "Ana ya busca dónde usar sus beneficios. Que sea en tu sucursal.",
    cta: { label: "Afíliate gratis", href: "/afiliar/" },
    micro: "Menos de 3 minutos · Primer mes gratis · Cancela cuando quieras",
  },
  footer: {
    title: [] as Segment[],
    lead: "",
    button: { label: "", href: "" },
    tagline: "Salir tiene sus beneficios.",
    columns: [
      {
        heading: "Para negocios",
        links: [
          { label: "La red", href: "#red" },
          { label: "Promociones", href: "#promos" },
          { label: "Bummy", href: "#bummy" },
          { label: "Precio", href: "#precio" },
        ],
      },
      {
        heading: "Para clientes",
        links: [
          { label: "Soy cliente", href: "/" },
          { label: "Crear mi cuenta", href: "/registro/" },
        ],
      },
    ],
    locale: "Español (México)",
    copyright: "© 2026 Bumelio. Todos los derechos reservados.",
    social: [
      { label: "Facebook", icon: "facebook" },
      { label: "Instagram", icon: "instagram" },
      { label: "LinkedIn", icon: "linkedin" },
      { label: "TikTok", icon: "tiktok" },
    ],
  },
};

/* The owner's sign-in and sign-up, in the same voice as the page. */
export const bizAuth = {
  login: {
    title: "Qué bueno verte de vuelta",
    text: "Entra al administrador de tu negocio.",
    email: "Correo",
    emailPlaceholder: "tu@negocio.mx",
    password: "Contraseña",
    passwordPlaceholder: "Tu contraseña",
    button: "Entrar al administrador",
    forgot: "¿Olvidaste tu contraseña?",
    forgotNote: "Demostración: aquí te mandaríamos un enlace para crear una nueva.",
    demoNote: "Demostración: el administrador todavía no está conectado, así que no se entra a ningún lado.",
    noAccount: "¿Aún no tienes negocio en Bumelio?",
    join: "Afíliate",
    /* El panel habla como la landing: mismo titular y misma frase. */
    side: {
      title: biz.hero.title,
      text: biz.hero.text,
      foot: "",
    },
  },
  join: {
    title: "Afilia tu negocio en 3 minutos",
    description: "Afilia tu negocio a Bumelio en menos de 3 minutos: elige tu promoción y empieza a dar beneficios hoy. Primer mes gratis.",
    side: {
      title: [{ text: "En 3 minutos" }, { text: "ya estás dentro.", tone: "violet" as Tone }] satisfies Segment[],
      text: biz.flow.lead,
      foot: "",
    },
    giros: [
      ["cafe", "Cafetería o restaurante"],
      ["barb", "Barbería o salón"],
      ["ferr", "Ferretería"],
      ["spa", "Spa o bienestar"],
      ["tien", "Tienda"],
      ["gym", "Gimnasio"],
    ],
    templates: [
      { key: "cashback", name: "Cashback", text: "Devuelve un % de la cuenta como saldo", offer: "8% de cashback", note: "En toda la cuenta. El saldo vence a los 60 días." },
      { key: "sellos", name: "Sellos", text: "Premio después de varias visitas", offer: "Bebida gratis en tu 6.ª visita", note: "Cada visita confirmada suma un sello." },
      { key: "pct", name: "Descuento", text: "Hora baja o día específico", offer: "20% en horas bajas", note: "De lunes a jueves, de 3 a 6 pm." },
    ],
    price: 99,
  },
};

