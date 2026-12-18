"use client";

/**
 * Componente isomórfico: Next.js lo renderiza a HTML en el servidor y después
 * React lo hidrata en el navegador. El estado es la URL (?servicio=...), así que
 * sin JavaScript cada filtro es un enlace normal que resuelve el servidor.
 */
import { useSearchParams } from "next/navigation";
import { useSyncExternalStore, type MouseEvent } from "react";
import TarjetaPlan from "@/components/TarjetaPlan";
import { servicios } from "@/data/sitio";
import { contarPlanes, leerFiltro } from "@/lib/precios";

const sinSuscripcion = () => () => {};

const opciones = [{ slug: "todos", nombre: "Todos" }, ...servicios];

export default function SelectorPlanes({ generadoEn }: { generadoEn: string }) {
  const filtro = leerFiltro(useSearchParams().get("servicio"));
  // false en el servidor y durante la hidratación; true ya en el navegador.
  const hidratado = useSyncExternalStore(sinSuscripcion, () => true, () => false);
  const total = contarPlanes(filtro);

  function elegir(e: MouseEvent<HTMLAnchorElement>, url: string) {
    // Ctrl/Cmd/Mayús + clic sigue abriendo una pestaña o ventana nueva.
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    window.history.replaceState(null, "", url);
  }

  return (
    <>
      <p className="estado" data-hidratado={hidratado}>
        {hidratado
          ? "Página interactiva: hidratada en tu navegador."
          : "HTML generado por el servidor (todavía sin JavaScript)."}{" "}
        Servidor: {generadoEn}.
      </p>

      <nav aria-label="Filtrar planes por servicio">
        <ul className="filtros">
          {opciones.map((o) => {
            const url = o.slug === "todos" ? "/precios" : `/precios?servicio=${o.slug}`;
            return (
              <li key={o.slug}>
                <a href={url} aria-current={filtro === o.slug ? "true" : undefined} onClick={(e) => elegir(e, url)}>
                  {o.nombre}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <p role="status" className="contador">
        {total === 1 ? "1 plan mostrado." : `${total} planes mostrados.`}
      </p>

      {servicios.map((s) => (
        <section
          key={s.slug}
          className="grupo"
          hidden={filtro !== "todos" && filtro !== s.slug}
          aria-labelledby={`t-${s.slug}`}
        >
          <h2 id={`t-${s.slug}`}>{s.nombre}</h2>
          <div className="rejilla">
            {s.planes.map((p) => (
              <TarjetaPlan key={p.id} plan={p} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
