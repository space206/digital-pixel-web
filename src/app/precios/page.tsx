import type { Metadata } from "next";
import Cabecera from "@/components/Cabecera";
import Icono from "@/components/Iconos";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import SelectorPlanes from "@/components/SelectorPlanes";
import { condiciones, empresa } from "@/data/sitio";
import { catalogo } from "@/lib/jsonld";

// Renderizado en el servidor en cada petición: el filtro ?servicio= se resuelve allí.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Precios de web, SEO y apps en ${empresa.ciudad}`,
  description: `Precios en euros de diseño web, tiendas online, auditoría SEO, SEO local y software en ${empresa.ciudad}. Sin permanencia.`,
  alternates: { canonical: "/precios" },
};

export default function Precios() {
  const generadoEn = new Date().toLocaleTimeString("es-ES", { timeZone: "Europe/Madrid" });
  return (
    <div className="contenedor pagina">
      <Migas elementos={[{ nombre: "Precios", ruta: "/precios" }]} />
      <Cabecera titulo={`Precios de diseño web, SEO y desarrollo en ${empresa.ciudad}`}>
        <p className="lead">Importes en euros. Sin permanencia.</p>
      </Cabecera>
      <SelectorPlanes generadoEn={generadoEn} />
      <h2>Condiciones</h2>
      <ul className="lista-check">
        {condiciones.map((c) => <li key={c}><Icono nombre="check" />{c}</li>)}
      </ul>
      <JsonLd datos={catalogo()} />
    </div>
  );
}
