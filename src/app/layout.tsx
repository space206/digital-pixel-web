import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import Icono, { Isotipo } from "@/components/Iconos";
import JsonLd from "@/components/JsonLd";
import Navegacion from "@/components/Navegacion";
import { contacto, empresa, servicios } from "@/data/sitio";
import { organizacion } from "@/lib/jsonld";
import { enlaceWhatsApp } from "@/lib/precios";
import { urlBase } from "@/lib/url";
import "./globals.css";

const texto = Inter({ subsets: ["latin"], variable: "--fuente-texto" });
const titulares = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--fuente-titulares" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--fuente-mono", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(urlBase),
  title: {
    default: `Diseño Web, SEO y Software en ${empresa.ciudad} | ${empresa.nombre}`,
    template: `%s | ${empresa.nombre}`,
  },
  description: `${empresa.descripcion} En ${empresa.ciudad}.`,
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${texto.variable} ${titulares.variable} ${mono.variable}`}>
      <body>
        <a className="salto" href="#contenido">Saltar al contenido principal</a>
        <header className="cabecera">
          <div className="contenedor">
            <Link className="logo" href="/"><Isotipo />{empresa.nombre}</Link>
            <Navegacion />
            <a className="boton cta-cabecera" href={enlaceWhatsApp("Hola, quiero pedir presupuesto.")}>
              Pedir presupuesto
            </a>
          </div>
        </header>
        <main id="contenido" tabIndex={-1}>
          {children}
        </main>
        <footer className="pie">
          <div className="contenedor columnas">
            <div>
              <h2>{empresa.nombre} · {empresa.ciudad}</h2>
              <p>{empresa.descripcion}</p>
              <ul>
                <li><a href={enlaceWhatsApp()}><Icono nombre="whatsapp" />WhatsApp {contacto.whatsapp}</a></li>
                <li><a href={`mailto:${contacto.correo}`}><Icono nombre="correo" />Correo {contacto.correo}</a></li>
                <li><Icono nombre="seo-local" />{empresa.ciudad}</li>
              </ul>
            </div>
            <nav aria-label="Servicios">
              <h2>Servicios</h2>
              <ul>
                {servicios.map((s) => (
                  <li key={s.slug}><Link href={`/servicios/${s.slug}`}>{s.nombre}</Link></li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Información y recursos">
              <h2>Información</h2>
              <ul>
                <li><Link href="/precios">Precios</Link></li>
                <li><Link href="/contacto">Contacto</Link></li>
                <li><Link href="/para-agentes">Para agentes</Link></li>
                <li><a href="/llms.txt">llms.txt (texto plano)</a></li>
                <li><a href="/para-agentes.md">Catálogo en Markdown</a></li>
                <li><Link href="/aviso-legal">Aviso legal (borrador)</Link></li>
              </ul>
            </nav>
          </div>
        </footer>
        <JsonLd datos={organizacion()} />
      </body>
    </html>
  );
}
