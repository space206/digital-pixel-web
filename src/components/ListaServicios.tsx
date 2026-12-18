import Link from "next/link";
import Icono from "@/components/Iconos";
import { servicios, type Servicio } from "@/data/sitio";
import { precioDesde } from "@/lib/precios";

/** Etiquetas cortas sacadas de los datos del servicio. */
function etiquetas(s: Servicio): string[] {
  if (s.slug === "posicionamiento-seo") return s.detalles.map((d) => d.titulo);
  if (s.slug === "software-a-medida") return ["React", "React Native", "Swift", ".NET"];
  return s.detalles[0].puntos;
}

export default function ListaServicios({ nivel = 3 }: { nivel?: 2 | 3 }) {
  const Titulo = `h${nivel}` as "h2" | "h3";
  return (
    <ul className="bento">
      {servicios.map((s) => (
        <li key={s.slug} className="tarjeta elevable">
          <span className="sello"><Icono nombre={s.slug} /></span>
          <Titulo>{s.nombre}</Titulo>
          <p>{s.resumen}</p>
          <ul className="chips">
            {etiquetas(s).map((e) => <li key={e}>{e}</li>)}
          </ul>
          <p className="desde">{precioDesde(s)}</p>
          <Link className="enlace-tarjeta" href={`/servicios/${s.slug}`}>
            Explorar {s.nombre} <Icono nombre="flecha" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
