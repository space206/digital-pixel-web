"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const enlaces = [
  { ruta: "/", nombre: "Inicio" },
  { ruta: "/servicios", nombre: "Servicios" },
  { ruta: "/precios", nombre: "Precios" },
  { ruta: "/contacto", nombre: "Contacto" },
];

export default function Navegacion() {
  const actual = usePathname();
  const anterior = useRef(actual);
  const boton = useRef<HTMLButtonElement>(null);
  const [abierto, setAbierto] = useState(false);

  // Al navegar en cliente, el foco pasa al contenido nuevo (WCAG 2.4.3).
  useEffect(() => {
    if (anterior.current === actual) return;
    anterior.current = actual;
    document.getElementById("contenido")?.focus({ preventScroll: true });
  }, [actual]);

  return (
    <nav
      className="principal"
      aria-label="Principal"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !abierto) return;
        setAbierto(false);
        boton.current?.focus();
      }}
    >
      <button
        ref={boton}
        type="button"
        className="hamburguesa"
        aria-expanded={abierto}
        aria-controls="menu-principal"
        onClick={() => setAbierto(!abierto)}
      >
        <span aria-hidden="true">{abierto ? "✕" : "☰"}</span> Menú
      </button>
      <ul id="menu-principal" className="menu" data-abierto={abierto}>
        {enlaces.map((e) => {
          const activa = e.ruta === "/" ? actual === "/" : actual.startsWith(e.ruta);
          return (
            <li key={e.ruta}>
              <Link
                href={e.ruta}
                aria-current={actual === e.ruta ? "page" : activa ? "true" : undefined}
                onClick={() => setAbierto(false)}
              >
                {e.nombre}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
