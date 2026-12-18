import type { Metadata } from "next";
import Link from "next/link";
import EscenaPixel3D from "@/components/EscenaPixel3D";
import Icono from "@/components/Iconos";
import ListaServicios from "@/components/ListaServicios";
import Reveal from "@/components/Reveal";
import TarjetaPlan from "@/components/TarjetaPlan";
import { condiciones, contacto, empresa, servicios } from "@/data/sitio";
import { contarPlanes, enlaceWhatsApp } from "@/lib/precios";

export const metadata: Metadata = {
  description:
    "Diseño web, posicionamiento SEO y software a medida en Tarragona. Precios claros en euros y sin permanencia. Pide tu presupuesto.",
  alternates: { canonical: "/" },
};

const destacados = servicios
  .flatMap((s) => s.planes)
  .filter((p) => ["web-basica", "web-corporativa", "seo-local-1"].includes(p.id));

const proceso = servicios[0].detalles.find((d) => d.titulo === "Proceso de trabajo")!.puntos;

export default function Inicio() {
  return (
    <>
      <section className="hero">
        <div className="orbe orbe-azul" aria-hidden="true" />
        <div className="orbe orbe-cian" aria-hidden="true" />
        <div className="contenedor hero-columnas">
          <div className="hero-texto">
            <p className="insignia punto">{empresa.ciudad} · Agencia digital</p>
            <h1>
              Agencia de diseño web, <span className="degradado">SEO y software a medida</span> en {empresa.ciudad}
            </h1>
            <p className="lead">{empresa.descripcion}</p>
            <p className="acciones">
              <a className="boton" href={enlaceWhatsApp("Hola, quiero pedir presupuesto.")}>
                <Icono nombre="whatsapp" />Pedir presupuesto por WhatsApp
              </a>
              <Link className="boton secundario" href="/precios">Ver planes y precios en €</Link>
            </p>
            <ul className="garantias">
              {["Sin permanencia", "Precios en euros", "Desarrollo a medida"].map((g) => (
                <li key={g}><Icono nombre="check" />{g}</li>
              ))}
            </ul>
          </div>
          <EscenaPixel3D />
        </div>
      </section>

      <section className="seccion">
        <Reveal className="contenedor">
          <p className="etiqueta">01 / Servicios</p>
          <h2>Servicios para que tu negocio se vea y se encuentre</h2>
          <ListaServicios />
        </Reveal>
      </section>

      <section className="seccion banda-blanca">
        <Reveal className="contenedor">
          <p className="etiqueta">02 / Proceso</p>
          <h2>Cómo trabajamos tu web</h2>
          <ol className="pasos">
            {proceso.map((paso) => <li key={paso}>{paso}</li>)}
          </ol>
        </Reveal>
      </section>

      <section className="seccion banda">
        <Reveal className="contenedor">
          <p className="etiqueta">03 / Precios</p>
          <h2>Planes destacados</h2>
          <div className="rejilla">
            {destacados.map((p) => <TarjetaPlan key={p.id} plan={p} />)}
          </div>
          <p className="centrado">
            <Link className="boton secundario" href="/precios">
              Ver y filtrar los {contarPlanes("todos")} planes
            </Link>
          </p>
        </Reveal>
      </section>

      <section className="seccion">
        <Reveal className="contenedor">
          <div className="dos">
            <div className="tarjeta">
              <h2>Condiciones claras</h2>
              <ul className="lista-check">
                {condiciones.map((c) => <li key={c}><Icono nombre="check" />{c}</li>)}
              </ul>
            </div>
            <div className="tarjeta tintada">
              <h2>Legible por personas y por IA</h2>
              <p>La misma información de servicios y precios, estructurada para buscadores y asistentes de IA.</p>
              <Link className="enlace-tarjeta" href="/para-agentes">
                Ver la información para agentes <Icono nombre="flecha" />
              </Link>
            </div>
          </div>
          <div className="llamada">
            <h2>¿Empezamos tu proyecto en {empresa.ciudad}?</h2>
            <p className="acciones">
              <a className="boton whatsapp" href={enlaceWhatsApp("Hola, quiero pedir presupuesto.")}>
                <Icono nombre="whatsapp" />Escribir por WhatsApp
              </a>
              <a className="boton secundario" href={`mailto:${contacto.correo}`}>
                <Icono nombre="correo" />Enviar un correo
              </a>
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
