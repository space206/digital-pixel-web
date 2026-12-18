import { condiciones, contacto, empresa, marketingDigital, paginas, servicios } from "@/data/sitio";
import { notaCambio, textoOrigen, textoPrecio } from "@/lib/precios";
import { absoluta } from "@/lib/url";

const cabecera = () => [`# ${empresa.nombre}`, "", `> ${empresa.descripcion} ${empresa.ciudad}.`, ""];

const bloqueContacto = () => [
  "## Contacto",
  "",
  `- WhatsApp: ${contacto.whatsapp}`,
  `- Correo: ${contacto.correo}`,
  `- Ciudad: ${empresa.ciudad}`,
  "",
];

/** Contenido de /llms.txt: índice breve. */
export function llmsTxt(): string {
  return [
    ...cabecera(),
    "## Servicios",
    "",
    ...servicios.map((s) => `- [${s.nombre}](${absoluta(`/servicios/${s.slug}`)}): ${s.resumen}`),
    "",
    "## Páginas",
    "",
    ...paginas.map((p) => `- [${p.nombre}](${absoluta(p.ruta)})`),
    `- [Catálogo completo en Markdown](${absoluta("/para-agentes.md")}): servicios, precios, condiciones y contacto`,
    "",
    ...bloqueContacto(),
  ].join("\n");
}

/** Contenido de /para-agentes.md: el mismo catálogo que ven las personas. */
export function catalogoMarkdown(): string {
  return [
    ...cabecera(),
    notaCambio,
    "",
    ...servicios.flatMap((s) => [
      `## ${s.nombre}`,
      "",
      s.resumen,
      "",
      ...s.detalles.map((d) => `- ${d.titulo}: ${d.puntos.join(", ")}`),
      "",
      ...s.planes.flatMap((p) => [
        `### ${p.nombre}`,
        "",
        `- Precio: ${textoPrecio(p.precio)}`,
        ...(textoOrigen(p.precio) ? [`- ${textoOrigen(p.precio)}`] : []),
        `- Incluye: ${p.incluye.join("; ")}`,
        ...(p.nota ? [`- Nota: ${p.nota}`] : []),
        "",
      ]),
    ]),
    "## Marketing digital",
    "",
    ...marketingDigital.map((m) => `- ${m}`),
    "",
    "## Condiciones",
    "",
    ...condiciones.map((c) => `- ${c}`),
    "",
    ...bloqueContacto(),
  ].join("\n");
}
