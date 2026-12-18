import type { Metadata } from "next";
import Cabecera from "@/components/Cabecera";
import Icono from "@/components/Iconos";
import Migas from "@/components/Migas";
import { contacto, empresa } from "@/data/sitio";
import { enlaceWhatsApp } from "@/lib/precios";

export const metadata: Metadata = {
  title: `Contacto y presupuesto web en ${empresa.ciudad}`,
  description: `Pide presupuesto para tu web, SEO o app en ${empresa.ciudad}. Escríbenos por WhatsApp al ${contacto.whatsapp} o por correo.`,
  alternates: { canonical: "/contacto" },
};

export default function Contacto() {
  return (
    <div className="contenedor pagina">
      <Migas elementos={[{ nombre: "Contacto", ruta: "/contacto" }]} />
      <Cabecera titulo={`Hablemos de tu proyecto digital en ${empresa.ciudad}`}>
        <p className="lead">Cuéntanos qué necesitas por el canal que prefieras.</p>
      </Cabecera>
      <div className="dos">
        <section className="tarjeta elevable">
          <p className="insignia">Chat directo</p>
          <h2>WhatsApp</h2>
          <p className="dato">{contacto.whatsapp}</p>
          <a className="boton whatsapp ancho" href={enlaceWhatsApp("Hola, quiero pedir información.")}>
            <Icono nombre="whatsapp" />Escribir por WhatsApp
          </a>
        </section>
        <section className="tarjeta elevable">
          <p className="insignia">Presupuestos y documentación</p>
          <h2>Correo</h2>
          <p className="dato">{contacto.correo}</p>
          <a className="boton ancho" href={`mailto:${contacto.correo}`}>
            <Icono nombre="correo" />Enviar un correo
          </a>
        </section>
      </div>
      <p>Estamos en {empresa.ciudad}.</p>
      <p>Esta web no tiene formularios de contacto ni guarda datos: los enlaces abren tu propia aplicación.</p>
    </div>
  );
}
