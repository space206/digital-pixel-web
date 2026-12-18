import type { Metadata } from "next";
import Cabecera from "@/components/Cabecera";
import ListaServicios from "@/components/ListaServicios";
import Migas from "@/components/Migas";
import { empresa, marketingDigital } from "@/data/sitio";

export const metadata: Metadata = {
  title: `Servicios digitales en ${empresa.ciudad}`,
  description: `Diseño web, SEO, SEO local, redes sociales y software a medida en ${empresa.ciudad}. Conoce los servicios de ${empresa.nombre}.`,
  alternates: { canonical: "/servicios" },
};

export default function Servicios() {
  return (
    <div className="contenedor pagina">
      <Migas elementos={[{ nombre: "Servicios", ruta: "/servicios" }]} />
      <Cabecera titulo={`Servicios digitales en ${empresa.ciudad}`}>
        <p className="lead">{empresa.descripcion}</p>
      </Cabecera>
      <ListaServicios nivel={2} />
      <h2>Marketing digital</h2>
      <p>El servicio de marketing digital incluye:</p>
      <ol className="pasos">
        {marketingDigital.map((m) => <li key={m}>{m}</li>)}
      </ol>
    </div>
  );
}
