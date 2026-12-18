import Link from "next/link";
import { servicios } from "@/data/sitio";

export default function ListaServicios({ nivel = 3 }: { nivel?: 2 | 3 }) {
  const Titulo = `h${nivel}` as "h2" | "h3";
  return (
    <ul className="rejilla">
      {servicios.map((s) => (
        <li key={s.slug} className="tarjeta">
          <Titulo>
            <Link href={`/servicios/${s.slug}`}>{s.nombre}</Link>
          </Titulo>
          <p>{s.resumen}</p>
        </li>
      ))}
    </ul>
  );
}
