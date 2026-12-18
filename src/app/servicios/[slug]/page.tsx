import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cabecera from "@/components/Cabecera";
import Icono from "@/components/Iconos";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import TarjetaPlan from "@/components/TarjetaPlan";
import { condiciones, servicios } from "@/data/sitio";
import { servicio as servicioJsonLd } from "@/lib/jsonld";
import { enlaceWhatsApp } from "@/lib/precios";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

const buscar = (slug: string) => servicios.find((s) => s.slug === slug);

export async function generateMetadata({ params }: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const s = buscar((await params).slug);
  if (!s) return {};
  return {
    title: s.seo.titulo,
    description: s.seo.descripcion,
    alternates: { canonical: `/servicios/${s.slug}` },
  };
}

export default async function PaginaServicio({ params }: PageProps<"/servicios/[slug]">) {
  const s = buscar((await params).slug);
  if (!s) notFound();
  return (
    <div className="contenedor pagina">
      <Migas
        elementos={[
          { nombre: "Servicios", ruta: "/servicios" },
          { nombre: s.nombre, ruta: `/servicios/${s.slug}` },
        ]}
      />
      <Cabecera titulo={s.seo.h1}>
        <p className="lead">{s.resumen}</p>
        <p className="acciones">
          <a className="boton" href="#planes">Ver planes</a>
          <a className="boton secundario" href={enlaceWhatsApp(`Hola, me interesa el servicio "${s.nombre}".`)}>
            <Icono nombre="whatsapp" />Consultar por WhatsApp
          </a>
        </p>
      </Cabecera>
      <div className="rejilla">
        {s.detalles.map((d) => (
          <section key={d.titulo} className="tarjeta">
            <h2>{d.titulo}</h2>
            {d.puntos.length > 6 ? (
              <ul className="chips">
                {d.puntos.map((p) => <li key={p}>{p}</li>)}
              </ul>
            ) : (
              <ul className="lista-check">
                {d.puntos.map((p) => <li key={p}><Icono nombre="check" />{p}</li>)}
              </ul>
            )}
          </section>
        ))}
      </div>
      <h2 id="planes">Planes y precios</h2>
      <div className="rejilla">
        {s.planes.map((p) => <TarjetaPlan key={p.id} plan={p} />)}
      </div>
      <h2>Condiciones</h2>
      <ul className="lista-check">
        {condiciones.map((c) => <li key={c}><Icono nombre="check" />{c}</li>)}
      </ul>
      <p className="acciones">
        <Link className="boton secundario" href={`/precios?servicio=${s.slug}`}>Comparar en la página de precios</Link>
        <Link className="boton secundario" href="/contacto">Contactar</Link>
      </p>
      <JsonLd datos={servicioJsonLd(s)} />
    </div>
  );
}
