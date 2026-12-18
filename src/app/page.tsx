import type { Metadata } from "next";
import Link from "next/link";
import ListaServicios from "@/components/ListaServicios";
import { condiciones, empresa } from "@/data/sitio";
import { enlaceWhatsApp } from "@/lib/precios";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Inicio() {
  return (
    <>
      <h1>Diseño web, SEO y software a medida en {empresa.ciudad}</h1>
      <p>{empresa.descripcion}</p>
      <p className="acciones">
        <a className="boton" href={enlaceWhatsApp("Hola, quiero pedir presupuesto.")}>Pedir presupuesto por WhatsApp</a>
        <Link href="/precios">Ver planes y precios</Link>
      </p>
      <h2>Servicios</h2>
      <ListaServicios />
      <h2>Condiciones</h2>
      <ul>
        {condiciones.map((c) => <li key={c}>{c}</li>)}
      </ul>
    </>
  );
}
