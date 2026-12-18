import type { Metadata } from "next";
import Migas from "@/components/Migas";
import { contacto, empresa } from "@/data/sitio";

export const metadata: Metadata = {
  title: "Aviso legal (borrador)",
  robots: { index: false, follow: true },
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegal() {
  return (
    <div className="contenedor pagina">
      <Migas elementos={[{ nombre: "Aviso legal", ruta: "/aviso-legal" }]} />
      <h1>Aviso legal</h1>
      <p className="borrador">
        BORRADOR: sin validez legal. Faltan datos del titular y revisión antes de publicar.
      </p>
      <h2>Titular del sitio</h2>
      <dl>
        <dt>Nombre comercial</dt><dd>{empresa.nombre}</dd>
        <dt>Razón social o titular</dt><dd>[pendiente]</dd>
        <dt>NIF / CIF</dt><dd>[pendiente]</dd>
        <dt>Domicilio</dt><dd>[pendiente], {empresa.ciudad}</dd>
        <dt>Datos registrales</dt><dd>[pendiente]</dd>
        <dt>Correo</dt><dd>{contacto.correo}</dd>
      </dl>
      <h2>Condiciones de uso y propiedad intelectual</h2>
      <p>[pendiente]</p>
      <h2>Privacidad y cookies</h2>
      <p>
        Este sitio no incluye formularios, cuentas ni analítica propia. El texto de privacidad está [pendiente]
        de revisión, incluido lo relativo al alojamiento.
      </p>
    </div>
  );
}
