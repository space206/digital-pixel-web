import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Navegacion from "@/components/Navegacion";
import { contacto, empresa, servicios } from "@/data/sitio";
import { organizacion } from "@/lib/jsonld";
import { enlaceWhatsApp } from "@/lib/precios";
import { urlBase } from "@/lib/url";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(urlBase),
  title: { default: `${empresa.nombre} | Diseño web, SEO y software a medida`, template: `%s | ${empresa.nombre}` },
  description: `${empresa.descripcion} En ${empresa.ciudad}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a className="salto" href="#contenido">Saltar al contenido principal</a>
        <header className="cabecera">
          <div className="contenedor">
            <Link className="logo" href="/">{empresa.nombre}</Link>
            <Navegacion />
          </div>
        </header>
        <main id="contenido" className="contenedor" tabIndex={-1}>
          {children}
        </main>
        <footer className="pie">
          <div className="contenedor">
            <h2>Contacto</h2>
            <ul>
              <li><a href={enlaceWhatsApp()}>WhatsApp {contacto.whatsapp}</a></li>
              <li><a href={`mailto:${contacto.correo}`}>Correo {contacto.correo}</a></li>
              <li>{empresa.ciudad}</li>
            </ul>
            <nav aria-label="Pie de página">
              <ul>
                {servicios.map((s) => (
                  <li key={s.slug}><Link href={`/servicios/${s.slug}`}>{s.nombre}</Link></li>
                ))}
                <li><Link href="/aviso-legal">Aviso legal (borrador)</Link></li>
                <li><Link href="/para-agentes">Para agentes</Link></li>
              </ul>
            </nav>
          </div>
        </footer>
        <JsonLd datos={organizacion()} />
      </body>
    </html>
  );
}
