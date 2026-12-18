import type { MetadataRoute } from "next";
import { actualizado, paginas, servicios } from "@/data/sitio";
import { absoluta } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  const rutas = [...paginas.map((p) => p.ruta), ...servicios.map((s) => `/servicios/${s.slug}`)];
  return rutas.map((ruta) => ({ url: absoluta(ruta), lastModified: actualizado }));
}
