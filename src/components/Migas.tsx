import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { migas } from "@/lib/jsonld";

export default function Migas({ elementos }: { elementos: { nombre: string; ruta: string }[] }) {
  return (
    <>
      <nav className="migas" aria-label="Migas de pan">
        <Link href="/">Inicio</Link>
        {elementos.map((e, i) => (
          <span key={e.ruta}>
            <span aria-hidden="true"> › </span>
            {i === elementos.length - 1 ? (
              <span aria-current="page">{e.nombre}</span>
            ) : (
              <Link href={e.ruta}>{e.nombre}</Link>
            )}
          </span>
        ))}
      </nav>
      <JsonLd datos={migas(elementos)} />
    </>
  );
}
