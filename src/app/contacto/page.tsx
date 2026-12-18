import type { Metadata } from "next";
import Migas from "@/components/Migas";
import { contacto, empresa } from "@/data/sitio";
import { enlaceWhatsApp } from "@/lib/precios";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Contacta con ${empresa.nombre} en ${empresa.ciudad} por WhatsApp o correo.`,
  alternates: { canonical: "/contacto" },
};

export default function Contacto() {
  return (
    <>
      <Migas elementos={[{ nombre: "Contacto", ruta: "/contacto" }]} />
      <h1>Contacto</h1>
      <p>Cuéntanos tu proyecto. Estamos en {empresa.ciudad}.</p>
      <p>
        <a className="boton" href={enlaceWhatsApp("Hola, quiero pedir información.")}>
          Escribir por WhatsApp al {contacto.whatsapp}
        </a>
      </p>
      <p>
        <a className="boton" href={`mailto:${contacto.correo}`}>Enviar correo a {contacto.correo}</a>
      </p>
      <p>Esta web no tiene formularios de contacto ni guarda datos: los enlaces abren tu propia aplicación.</p>
    </>
  );
}
