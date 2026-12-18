import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Migas from "@/components/Migas";
import TarjetaPlan from "@/components/TarjetaPlan";
import { condiciones, empresa, servicios } from "@/data/sitio";
import { servicio as servicioJsonLd } from "@/lib/jsonld";
import { notaCambio } from "@/lib/precios";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

const buscar = (slug: string) => servicios.find((s) => s.slug === slug);

export async function generateMetadata({ params }: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const s = buscar((await params).slug);
  if (!s) return {};
  return {
    title: `${s.nombre} en ${empresa.ciudad}`,
    description: s.resumen,
    alternates: { canonical: `/servicios/${s.slug}` },
  };
}

export default async function PaginaServicio({ params }: PageProps<"/servicios/[slug]">) {
  const s = buscar((await params).slug);
  if (!s) notFound();
  return (
    <>
      <Migas
        elementos={[
          { nombre: "Servicios", ruta: "/servicios" },
          { nombre: s.nombre, ruta: `/servicios/${s.slug}` },
        ]}
      />
      <h1>{s.nombre}</h1>
      <p>{s.resumen}</p>
      {s.detalles.map((d) => (
        <section key={d.titulo}>
          <h2>{d.titulo}</h2>
          <ul>
            {d.puntos.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>
      ))}
      <h2>Planes y precios</h2>
      <div className="rejilla">
        {s.planes.map((p) => <TarjetaPlan key={p.id} plan={p} />)}
      </div>
      <p className="origen">{notaCambio}</p>
      <h2>Condiciones</h2>
      <ul>
        {condiciones.map((c) => <li key={c}>{c}</li>)}
      </ul>
      <p>
        <Link href={`/precios?servicio=${s.slug}`}>Comparar en la página de precios</Link>
        {" · "}
        <Link href="/contacto">Contactar</Link>
      </p>
      <JsonLd datos={servicioJsonLd(s)} />
    </>
  );
}
