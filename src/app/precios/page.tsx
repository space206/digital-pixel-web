import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import SelectorPlanes from "@/components/SelectorPlanes";
import { condiciones, empresa } from "@/data/sitio";
import { catalogo } from "@/lib/jsonld";
import { notaCambio } from "@/lib/precios";

// Renderizado en el servidor en cada petición: el filtro ?servicio= se resuelve allí.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Precios",
  description: `Precios orientativos en euros de diseño web, SEO y software de ${empresa.nombre}.`,
  alternates: { canonical: "/precios" },
};

export default function Precios() {
  const generadoEn = new Date().toLocaleTimeString("es-ES", { timeZone: "Europe/Madrid" });
  return (
    <>
      <Migas elementos={[{ nombre: "Precios", ruta: "/precios" }]} />
      <h1>Precios y planes</h1>
      <p>{notaCambio}</p>
      <SelectorPlanes generadoEn={generadoEn} />
      <h2>Condiciones</h2>
      <ul>
        {condiciones.map((c) => <li key={c}>{c}</li>)}
      </ul>
      <JsonLd datos={catalogo()} />
    </>
  );
}
