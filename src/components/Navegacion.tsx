"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const enlaces = [
  { ruta: "/", nombre: "Inicio" },
  { ruta: "/servicios", nombre: "Servicios" },
  { ruta: "/precios", nombre: "Precios" },
  { ruta: "/contacto", nombre: "Contacto" },
];

export default function Navegacion() {
  const actual = usePathname();
  const anterior = useRef(actual);

  // Al navegar en cliente, el foco pasa al contenido nuevo (WCAG 2.4.3).
  useEffect(() => {
    if (anterior.current === actual) return;
    anterior.current = actual;
    document.getElementById("contenido")?.focus({ preventScroll: true });
  }, [actual]);

  return (
    <nav aria-label="Principal">
      <ul className="menu">
        {enlaces.map((e) => {
          const activa = e.ruta === "/" ? actual === "/" : actual.startsWith(e.ruta);
          return (
            <li key={e.ruta}>
              <Link href={e.ruta} aria-current={actual === e.ruta ? "page" : activa ? "true" : undefined}>
                {e.nombre}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
