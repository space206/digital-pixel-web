/**
 * Código isomórfico: estas funciones se ejecutan igual en el servidor (HTML,
 * llms.txt, JSON-LD) y en el navegador (selector de planes).
 * El formato es propio, sin Intl, para que servidor y cliente coincidan siempre.
 */
import { contacto, servicios, type Plan, type Precio, type Servicio } from "@/data/sitio";

export function euros(valor: number): string {
  const texto = Number.isInteger(valor) ? String(valor) : valor.toFixed(2).replace(".", ",");
  return `${texto} €`;
}

export function textoPrecio(precio: Precio): string {
  if (precio.tipo === "consultar") return "A consultar";
  if (precio.anual) return `De ${precio.anual.min} a ${euros(precio.anual.max)} al año`;
  const partes: string[] = [];
  if (precio.importe) partes.push(euros(precio.importe));
  if (precio.mensual) partes.push(`${euros(precio.mensual)} al mes`);
  return `${precio.desde ? "Desde " : ""}${partes.join(" + ")}`;
}

export type Filtro = "todos" | (string & {});

export function leerFiltro(valor: string | null | undefined): Filtro {
  return servicios.some((s) => s.slug === valor) ? (valor as string) : "todos";
}

export function contarPlanes(filtro: Filtro): number {
  return servicios
    .filter((s) => filtro === "todos" || s.slug === filtro)
    .reduce((total, s) => total + s.planes.length, 0);
}

export function enlaceWhatsApp(texto?: string): string {
  const base = `https://wa.me/${contacto.whatsapp.replace(/\D/g, "")}`;
  return texto ? `${base}?text=${encodeURIComponent(texto)}` : base;
}

export function mensajePlan(plan: Plan): string {
  return `Hola, me interesa el plan "${plan.nombre}".`;
}

/** Precio de entrada de un servicio, para las tarjetas del catálogo. */
export function precioDesde(servicio: Servicio): string {
  const precios = servicio.planes.flatMap((p) => (p.precio.tipo === "eur" ? [p.precio] : []));
  const porImporte = precios.filter((p) => p.importe).sort((a, b) => a.importe! - b.importe!);
  const porMes = precios.filter((p) => p.mensual).sort((a, b) => a.mensual! - b.mensual!);
  const minimo = porImporte[0] ?? porMes[0];
  return minimo ? textoPrecio({ ...minimo, desde: true }) : "A consultar";
}
