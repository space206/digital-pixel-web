import { contacto, empresa, servicios, type Plan, type Servicio } from "@/data/sitio";
import { aEuros, textoPrecio } from "@/lib/precios";
import { absoluta } from "@/lib/url";

const idEmpresa = () => `${absoluta("/")}#empresa`;

export function organizacion() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": idEmpresa(),
    name: empresa.nombre,
    description: empresa.descripcion,
    url: absoluta("/"),
    email: contacto.correo,
    telephone: contacto.whatsapp.replace(/\s/g, ""),
    address: { "@type": "PostalAddress", addressLocality: empresa.ciudad, addressCountry: empresa.pais },
  };
}

function especificacion(valor: number, desde?: boolean, unidad?: "MON" | "ANN", maximo?: number) {
  return {
    "@type": unidad ? "UnitPriceSpecification" : "PriceSpecification",
    priceCurrency: "EUR",
    ...(maximo ? { minPrice: valor, maxPrice: maximo } : desde ? { minPrice: valor } : { price: valor }),
    ...(unidad ? { unitCode: unidad } : {}),
  };
}

function oferta(plan: Plan) {
  const p = plan.precio;
  const precios =
    p.tipo === "eur"
      ? [especificacion(p.importe, p.desde, p.periodo === "mes" ? "MON" : "ANN", p.maximo)]
      : p.tipo === "cop"
        ? [
            ...(p.importe ? [especificacion(aEuros(p.importe), p.desde)] : []),
            ...(p.mensual ? [especificacion(aEuros(p.mensual), p.desde, "MON")] : []),
          ]
        : [];
  return {
    "@type": "Offer",
    name: plan.nombre,
    description: `${textoPrecio(p)}. ${plan.incluye.join("; ")}`,
    ...(precios.length ? { priceSpecification: precios } : {}),
  };
}

export function servicio(s: Servicio) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.nombre,
    description: s.resumen,
    url: absoluta(`/servicios/${s.slug}`),
    areaServed: empresa.ciudad,
    provider: { "@type": "Organization", "@id": idEmpresa(), name: empresa.nombre },
    hasOfferCatalog: { "@type": "OfferCatalog", name: s.nombre, itemListElement: s.planes.map(oferta) },
  };
}

export function catalogo() {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `Precios de ${empresa.nombre}`,
    url: absoluta("/precios"),
    itemListElement: servicios.flatMap((s) => s.planes.map(oferta)),
  };
}

export function migas(elementos: { nombre: string; ruta: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ nombre: "Inicio", ruta: "/" }, ...elementos].map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: e.nombre,
      item: absoluta(e.ruta),
    })),
  };
}
