import type { Metadata } from "next";
import ListaServicios from "@/components/ListaServicios";
import Migas from "@/components/Migas";
import { empresa, marketingDigital } from "@/data/sitio";

export const metadata: Metadata = {
  title: "Servicios",
  description: `Servicios de ${empresa.nombre}: ${empresa.descripcion}`,
  alternates: { canonical: "/servicios" },
};

export default function Servicios() {
  return (
    <>
      <Migas elementos={[{ nombre: "Servicios", ruta: "/servicios" }]} />
      <h1>Servicios</h1>
      <ListaServicios nivel={2} />
      <h2>Marketing digital</h2>
      <p>El servicio de marketing digital incluye:</p>
      <ul>
        {marketingDigital.map((m) => <li key={m}>{m}</li>)}
      </ul>
    </>
  );
}
