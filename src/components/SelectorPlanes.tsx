"use client";

/**
 * Componente isomórfico: Next.js lo renderiza a HTML en el servidor y después
 * React lo hidrata en el navegador. El estado es la URL (?servicio=...), así que
 * sin JavaScript el formulario funciona igual (lo resuelve el servidor).
 */
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import TarjetaPlan from "@/components/TarjetaPlan";
import { servicios } from "@/data/sitio";
import { contarPlanes, leerFiltro } from "@/lib/precios";

const sinSuscripcion = () => () => {};

export default function SelectorPlanes({ generadoEn }: { generadoEn: string }) {
  const filtro = leerFiltro(useSearchParams().get("servicio"));
  // false en el servidor y durante la hidratación; true ya en el navegador.
  const hidratado = useSyncExternalStore(sinSuscripcion, () => true, () => false);
  const total = contarPlanes(filtro);
  const lista = useRef<HTMLSelectElement>(null);

  // Mantiene la lista alineada con la URL sin perder el foco del teclado.
  useEffect(() => {
    if (lista.current) lista.current.value = filtro;
  }, [filtro]);

  function elegir(valor: string) {
    const url = valor === "todos" ? "/precios" : `/precios?servicio=${valor}`;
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

      <form
        className="filtro"
        action="/precios"
        method="get"
        onSubmit={(e) => e.preventDefault()}
      >
        <label htmlFor="servicio">Mostrar planes de</label>
        <select
          ref={lista}
          id="servicio"
          name="servicio"
          defaultValue={filtro}
          onChange={(e) => elegir(e.target.value)}
        >
          <option value="todos">Todos los servicios</option>
          {servicios.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.nombre}
            </option>
          ))}
        </select>
        {!hidratado && <button type="submit" className="boton">Filtrar</button>}
      </form>

      <p role="status">
        {total === 1 ? "1 plan mostrado." : `${total} planes mostrados.`}
      </p>

      {servicios.map((s) => (
        <section key={s.slug} hidden={filtro !== "todos" && filtro !== s.slug} aria-labelledby={`t-${s.slug}`}>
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
