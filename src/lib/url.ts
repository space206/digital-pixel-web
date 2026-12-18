/** URL pública: SITE_URL (dominio propio) > dominio de producción de Vercel > local. */
export const urlBase = (
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/** Las previsualizaciones de Vercel no deben indexarse. */
export const esPreview = process.env.VERCEL_ENV === "preview";

export const absoluta = (ruta: string) => `${urlBase}${ruta === "/" ? "" : ruta}`;
