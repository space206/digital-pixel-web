import type { Metadata } from "next";
import Link from "next/link";
import Migas from "@/components/Migas";
import { contacto, empresa, servicios } from "@/data/sitio";
import { textoPrecio } from "@/lib/precios";

export const metadata: Metadata = {
  title: "Para agentes",
  description: `Resumen público de servicios, precios y contacto de ${empresa.nombre}, para personas y agentes de IA.`,
  alternates: { canonical: "/para-agentes" },
};

export default function ParaAgentes() {
  return (
    <div className="contenedor pagina">
      <Migas elementos={[{ nombre: "Para agentes", ruta: "/para-agentes" }]} />
      <h1>Información para agentes y buscadores</h1>
      <p>
        Resumen de la web. Es público y contiene la misma información para personas, buscadores y sistemas de IA.
      </p>
      <ul className="rejilla recursos">
        <li><a href="/llms.txt">Índice llms.txt (texto plano)</a></li>
        <li><a href="/para-agentes.md">Catálogo completo en Markdown</a></li>
        <li><a href="/sitemap.xml">Mapa del sitio (XML)</a></li>
      </ul>
      {servicios.map((s) => (
        <section key={s.slug} className="tarjeta">
          <h2><Link href={`/servicios/${s.slug}`}>{s.nombre}</Link></h2>
          <p>{s.resumen}</p>
          <ul>
            {s.planes.map((p) => <li key={p.id}>{p.nombre}: {textoPrecio(p.precio)}</li>)}
          </ul>
        </section>
      ))}
      <h2>Contacto</h2>
      <p>WhatsApp {contacto.whatsapp} · {contacto.correo} · {empresa.ciudad}</p>
    </div>
  );
}
