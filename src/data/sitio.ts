/**
 * ÚNICA fuente de datos de la web: empresa, contacto, servicios y precios.
 * Las páginas, llms.txt, para-agentes.md, el sitemap y el JSON-LD salen de aquí.
 * Fuente: https://digitalpixel.com.co/ (leída el 18/12/2026).
 */

export const empresa = {
  nombre: "Digital Píxel",
  ciudad: "Tarragona",
  pais: "ES",
  descripcion:
    "Diseño web a medida, posicionamiento SEO, SEO local, gestión de redes sociales y software a medida.",
};

export const contacto = {
  whatsapp: "+34 633642715",
  // Confirmado por el usuario (decisión del 18/12/2026).
  correo: "jhostinmco@gmail.com",
};

export const cambio = {
  monedaOriginal: "COP",
  nombreMoneda: "pesos colombianos",
  copPorEur: 3687.14,
  fecha: "18/12/2026",
  fechaIso: "2026-12-18",
  fuente: "open.er-api.com",
};

export const condiciones = [
  "Sin permanencia.",
  "Los enlaces externos (linkbuilding) se presupuestan aparte.",
  "Se mejoran webs existentes y se gestionan dominios ya contratados.",
  "Precios orientativos, pendientes de aprobación. Impuestos (IVA): pendiente de indicar.",
];

export const marketingDigital = [
  "Auditoría inicial",
  "Estudio de la competencia",
  "Dashboard inicial",
  "Informes mensuales",
];

export type Precio =
  /** Importes en la moneda original (COP); los euros se calculan. */
  | { tipo: "cop"; importe?: number; mensual?: number; desde?: boolean }
  /** Importes que la web de origen ya publica en euros. */
  | { tipo: "eur"; importe: number; maximo?: number; periodo: "mes" | "año"; desde?: boolean }
  | { tipo: "consultar" };

export type Plan = {
  id: string;
  nombre: string;
  precio: Precio;
  incluye: string[];
  nota?: string;
};

export type Servicio = {
  slug: string;
  nombre: string;
  resumen: string;
  detalles: { titulo: string; puntos: string[] }[];
  planes: Plan[];
};

export const servicios: Servicio[] = [
  {
    slug: "diseno-web",
    nombre: "Diseño web a medida",
    resumen:
      "Diseños personalizados adaptados a tu marca con WordPress, WooCommerce, Prestashop o Shopify.",
    detalles: [
      { titulo: "Plataformas", puntos: ["WordPress", "WooCommerce", "Prestashop", "Shopify"] },
      { titulo: "Proceso de trabajo", puntos: ["Formulario", "Reunión", "Cotización y plan", "Desarrollo y entrega"] },
    ],
    planes: [
      {
        id: "web-basica",
        nombre: "Diseño web básico",
        precio: { tipo: "cop", importe: 600000, mensual: 70000 },
        incluye: [
          "Páginas de inicio, nosotros, contacto, servicios y aviso legal",
          "Contenido preparado para SEO",
          "Optimización de velocidad",
          "Google Analytics 4 y Search Console",
          "Hosting y dominio durante 1 año",
          "Formulario, WhatsApp y llamada",
        ],
      },
      {
        id: "web-corporativa",
        nombre: "Web corporativa",
        precio: { tipo: "cop", importe: 1000000, mensual: 100000 },
        incluye: ["Todo lo del plan básico", "Una página por servicio", "Mockup en Figma"],
        nota: "La cifra publicada en origen contiene una errata; se interpreta como 1.000.000 COP.",
      },
      {
        id: "ecommerce",
        nombre: "Ecommerce",
        precio: { tipo: "cop", importe: 1500000, desde: true },
        incluye: [
          "Mockup",
          "Pasarelas de pago",
          "Plugins",
          "SEO para ecommerce",
          "Informe de seguimiento",
          "Chat de soporte",
          "Formación y posventa",
        ],
      },
      {
        id: "mantenimiento",
        nombre: "Mantenimiento web",
        precio: { tipo: "eur", importe: 60, periodo: "mes", desde: true },
        incluye: ["Mantenimiento de tu sitio web"],
      },
      {
        id: "renovacion",
        nombre: "Renovación de hosting y dominio",
        precio: { tipo: "eur", importe: 50, maximo: 90, periodo: "año" },
        incluye: ["Renovación anual de hosting y dominio"],
      },
    ],
  },
  {
    slug: "posicionamiento-seo",
    nombre: "Posicionamiento web (SEO)",
    resumen: "SEO on-page, off-page, auditoría y planes para mejorar tu visibilidad en buscadores.",
    detalles: [
      {
        titulo: "SEO on-page",
        puntos: ["Palabras clave", "Velocidad", "Enlazado interno", "Imágenes", "Email marketing"],
      },
      { titulo: "SEO off-page", puntos: ["Backlinks", "Inbound marketing", "Contenidos", "Autoridad"] },
    ],
    planes: [
      {
        id: "auditoria-seo",
        nombre: "Auditoría SEO",
        precio: { tipo: "cop", importe: 1000000 },
        incluye: ["Auditoría con entrega en 15 a 30 días hábiles"],
      },
      {
        id: "seo-pymes",
        nombre: "SEO Business para pymes",
        precio: { tipo: "consultar" },
        incluye: ["Sitios de hasta 100 URL"],
      },
      {
        id: "seo-grandes",
        nombre: "SEO Business para grandes sitios",
        precio: { tipo: "consultar" },
        incluye: ["Sitios de más de 100 URL"],
      },
    ],
  },
  {
    slug: "seo-local",
    nombre: "SEO local",
    resumen: "Optimización de tu ficha de Google Business.",
    detalles: [{ titulo: "Qué hacemos", puntos: ["Optimización de fichas de Google Business"] }],
    planes: [
      {
        id: "seo-local-1",
        nombre: "SEO local, 1 ficha",
        precio: { tipo: "cop", mensual: 250000 },
        incluye: ["1 ficha de Google Business"],
      },
      {
        id: "seo-local-2",
        nombre: "SEO local, 2 fichas",
        precio: { tipo: "cop", mensual: 350000 },
        incluye: ["2 fichas de Google Business"],
      },
      {
        id: "seo-local-3",
        nombre: "SEO local, 3 fichas",
        precio: { tipo: "cop", mensual: 450000 },
        incluye: ["3 fichas de Google Business"],
      },
      {
        id: "seo-local-4",
        nombre: "SEO local, 4 fichas",
        precio: { tipo: "cop", mensual: 500000 },
        incluye: ["4 fichas de Google Business"],
        nota: "En origen la cifra aparece con el símbolo €; se interpreta como 500.000 COP.",
      },
    ],
  },
  {
    slug: "redes-sociales",
    nombre: "Gestión de redes sociales",
    resumen: "Planificación y creación de contenido para tus redes sociales.",
    detalles: [{ titulo: "Qué hacemos", puntos: ["Planificación de contenido", "Creación de contenido"] }],
    planes: [
      {
        id: "redes",
        nombre: "Gestión de redes sociales",
        precio: { tipo: "consultar" },
        incluye: ["Planificación y creación de contenido"],
      },
    ],
  },
  {
    slug: "software-a-medida",
    nombre: "Software a medida",
    resumen: "Aplicaciones para Android e iOS y software para empresas.",
    detalles: [
      { titulo: "Modalidades", puntos: ["Desarrollo a medida", "Equipo dedicado", "Outsourcing"] },
      {
        titulo: "Tecnologías",
        puntos: [
          "HTML", "CSS", "JavaScript", "React", "Angular", "Bootstrap", ".NET", "C#",
          "Java", "Python", "PHP", "Node.js", "Swift", "Objective-C", "React Native",
        ],
      },
    ],
    planes: [
      {
        id: "software",
        nombre: "Software a medida",
        precio: { tipo: "cop", importe: 500000, desde: true },
        incluye: ["Apps Android e iOS y software para empresas"],
        nota: "En origen este precio inicial figura para software a medida y diseño web.",
      },
    ],
  },
];

/** Páginas fijas indexables (las de servicio se añaden desde `servicios`). */
export const paginas = [
  { ruta: "/", nombre: "Inicio" },
  { ruta: "/servicios", nombre: "Servicios" },
  { ruta: "/precios", nombre: "Precios" },
  { ruta: "/contacto", nombre: "Contacto" },
  { ruta: "/para-agentes", nombre: "Para agentes" },
];
