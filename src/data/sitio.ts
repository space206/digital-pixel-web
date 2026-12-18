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

/** Fecha de la última revisión del contenido (lastmod del sitemap). */
export const actualizado = "2026-12-18";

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

/** Precios de venta, en euros. */
export type Precio =
  | {
      tipo: "eur";
      importe?: number;
      mensual?: number;
      anual?: { min: number; max: number };
      desde?: boolean;
    }
  | { tipo: "consultar" };

export type Plan = {
  id: string;
  nombre: string;
  precio: Precio;
  incluye: string[];
};

export type Servicio = {
  slug: string;
  nombre: string;
  resumen: string;
  detalles: { titulo: string; puntos: string[] }[];
  seo: { titulo: string; h1: string; descripcion: string };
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
    seo: {
      titulo: "Diseño web y tiendas online en Tarragona",
      h1: "Diseño web a medida y tiendas online en Tarragona",
      descripcion: "Webs corporativas y tiendas online en Tarragona con WordPress, WooCommerce, Prestashop o Shopify. Precios claros en euros y sin permanencia.",
    },
    planes: [
      {
        id: "web-basica",
        nombre: "Diseño web básico",
        precio: { tipo: "eur", importe: 162.73, mensual: 18.98 },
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
        precio: { tipo: "eur", importe: 271.21, mensual: 27.12 },
        incluye: ["Todo lo del plan básico", "Una página por servicio", "Mockup en Figma"],
      },
      {
        id: "ecommerce",
        nombre: "Ecommerce",
        precio: { tipo: "eur", importe: 406.82, desde: true },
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
        precio: { tipo: "eur", mensual: 60, desde: true },
        incluye: ["Mantenimiento de tu sitio web"],
      },
      {
        id: "renovacion",
        nombre: "Renovación de hosting y dominio",
        precio: { tipo: "eur", anual: { min: 50, max: 90 } },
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
    seo: {
      titulo: "SEO y auditoría web en Tarragona",
      h1: "Posicionamiento web SEO y auditoría en Tarragona",
      descripcion: "Mejora tu visibilidad en buscadores con SEO on-page, off-page y auditoría en Tarragona. Sin permanencia y con precios en euros.",
    },
    planes: [
      {
        id: "auditoria-seo",
        nombre: "Auditoría SEO",
        precio: { tipo: "eur", importe: 271.21 },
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
    seo: {
      titulo: "SEO local en Tarragona y Google Business",
      h1: "SEO local en Tarragona para tu ficha de Google",
      descripcion: "Optimización de fichas de Google Business para negocios de Tarragona. Planes mensuales en euros para 1 a 4 fichas, sin permanencia.",
    },
    planes: [
      {
        id: "seo-local-1",
        nombre: "SEO local, 1 ficha",
        precio: { tipo: "eur", mensual: 67.8 },
        incluye: ["1 ficha de Google Business"],
      },
      {
        id: "seo-local-2",
        nombre: "SEO local, 2 fichas",
        precio: { tipo: "eur", mensual: 94.92 },
        incluye: ["2 fichas de Google Business"],
      },
      {
        id: "seo-local-3",
        nombre: "SEO local, 3 fichas",
        precio: { tipo: "eur", mensual: 122.05 },
        incluye: ["3 fichas de Google Business"],
      },
      {
        id: "seo-local-4",
        nombre: "SEO local, 4 fichas",
        precio: { tipo: "eur", mensual: 135.61 },
        incluye: ["4 fichas de Google Business"],
      },
    ],
  },
  {
    slug: "redes-sociales",
    nombre: "Gestión de redes sociales",
    resumen: "Planificación y creación de contenido para tus redes sociales.",
    detalles: [{ titulo: "Qué hacemos", puntos: ["Planificación de contenido", "Creación de contenido"] }],
    seo: {
      titulo: "Redes sociales en Tarragona",
      h1: "Gestión de redes sociales en Tarragona",
      descripcion: "Planificación y creación de contenido para las redes sociales de tu negocio en Tarragona. Pide presupuesto sin permanencia.",
    },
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
    seo: {
      titulo: "Software y apps a medida en Tarragona",
      h1: "Desarrollo de apps y software a medida en Tarragona",
      descripcion: "Apps Android e iOS y software para empresas en Tarragona: desarrollo a medida, equipo dedicado u outsourcing.",
    },
    planes: [
      {
        id: "software",
        nombre: "Software a medida",
        precio: { tipo: "eur", importe: 135.61, desde: true },
        incluye: ["Apps Android e iOS y software para empresas"],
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
