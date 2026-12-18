/**
 * Código isomórfico: estas funciones se ejecutan igual en el servidor (HTML,
 * llms.txt, JSON-LD) y en el navegador (selector de planes).
 * El formato es propio, sin Intl, para que servidor y cliente coincidan siempre.
 */
import { cambio, contacto, servicios, type Plan, type Precio } from "@/data/sitio";

export function aEuros(cop: number): number {
  return Math.round((cop / cambio.copPorEur) * 100) / 100;
}

export function euros(valor: number): string {
  const texto = Number.isInteger(valor) ? String(valor) : valor.toFixed(2).replace(".", ",");
  return `${texto} €`;
}

function pesos(valor: number): string {
  return `${String(valor).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} COP`;
}

export function textoPrecio(precio: Precio): string {
  if (precio.tipo === "consultar") return "A consultar";
  const desde = precio.desde ? "Desde " : "";
  if (precio.tipo === "eur") {
    const cantidad = precio.maximo
      ? `De ${precio.importe} a ${euros(precio.maximo)}`
      : `${desde}${euros(precio.importe)}`;
    return `${cantidad} al ${precio.periodo}`;
  }
  const partes: string[] = [];
  if (precio.importe) partes.push(euros(aEuros(precio.importe)));
  if (precio.mensual) partes.push(`${euros(aEuros(precio.mensual))} al mes`);
  return `${desde}${partes.join(" + ")}`;
}

export function textoOrigen(precio: Precio): string | null {
  if (precio.tipo === "consultar") return null;
  if (precio.tipo === "eur") return "Publicado en euros en origen";
  const partes: string[] = [];
  if (precio.importe) partes.push(pesos(precio.importe));
  if (precio.mensual) partes.push(`${pesos(precio.mensual)} al mes`);
  return `Original: ${precio.desde ? "desde " : ""}${partes.join(" + ")}`;
}

export const notaCambio = `Importes convertidos desde ${cambio.nombreMoneda} (${cambio.monedaOriginal}) a razón de 1 € = ${String(cambio.copPorEur).replace(".", ",")} ${cambio.monedaOriginal} (${cambio.fuente}, ${cambio.fecha}).`;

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
