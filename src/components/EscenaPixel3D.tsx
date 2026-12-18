"use client";

/**
 * Escultura 3D decorativa hecha solo con CSS y SVG. El servidor ya la pinta;
 * en el navegador se añade el movimiento con el puntero (solo escritorio).
 */
import { useEffect, useRef, type CSSProperties } from "react";

const caras = ["front", "back", "right", "left", "top", "bottom"];

// color, tamaño, x, y, z, duración, retardo
const cubos = [
  ["cristal", 96, 72, 82, 0, 7, 0],
  ["cobalto", 56, -6, 30, 56, 6, -2],
  ["cian", 46, 184, 168, 44, 5.5, -1],
  ["indigo", 40, 190, 24, -40, 8, -3],
  ["blanco", 28, 46, 190, 84, 4.8, -2.5],
] as const;

// Cubo isométrico para pantallas pequeñas.
function CuboSvg({ x, y, l, tono }: { x: number; y: number; l: number; tono: string[] }) {
  const a = l * 0.866;
  const b = l / 2;
  return (
    <g>
      <path d={`M${x} ${y - l}l${a} ${b}l${-a} ${b}l${-a} ${-b}z`} fill={tono[0]} />
      <path d={`M${x - a} ${y - b}l${a} ${b}v${l}l${-a} ${-b}z`} fill={tono[1]} />
      <path d={`M${x + a} ${y - b}l${-a} ${b}v${l}l${a} ${-b}z`} fill={tono[2]} />
    </g>
  );
}

export default function EscenaPixel3D() {
  const raiz = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const escena = raiz.current;
    if (!escena) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Las animaciones se pausan cuando la escena no está a la vista.
    const observador = new IntersectionObserver(([e]) => {
      escena.dataset.pausado = String(!e.isIntersecting);
    });
    observador.observe(escena);

    const zona = escena.closest("section");
    if (!zona || !window.matchMedia("(pointer: fine) and (min-width: 768px)").matches) {
      return () => observador.disconnect();
    }

    let x = 0, y = 0, destinoX = 0, destinoY = 0, cuadro = 0;
    function paso() {
      x += (destinoX - x) * 0.1;
      y += (destinoY - y) * 0.1;
      escena!.style.setProperty("--giro-y", `${x.toFixed(2)}deg`);
      escena!.style.setProperty("--giro-x", `${y.toFixed(2)}deg`);
      cuadro = Math.abs(destinoX - x) + Math.abs(destinoY - y) > 0.05 ? requestAnimationFrame(paso) : 0;
    }
    const animar = () => {
      cuadro ||= requestAnimationFrame(paso);
    };
    function mover(e: PointerEvent) {
      const r = zona!.getBoundingClientRect();
      destinoX = ((e.clientX - r.left) / r.width - 0.5) * 20;
      destinoY = -((e.clientY - r.top) / r.height - 0.5) * 16;
      animar();
    }
    function salir() {
      destinoX = 0;
      destinoY = 0;
      animar();
    }
    zona.addEventListener("pointermove", mover);
    zona.addEventListener("pointerleave", salir);
    return () => {
      observador.disconnect();
      cancelAnimationFrame(cuadro);
      zona.removeEventListener("pointermove", mover);
      zona.removeEventListener("pointerleave", salir);
    };
  }, []);

  return (
    <div className="escena" ref={raiz} aria-hidden="true">
      <div className="escena-3d">
        <div className="rig">
          <div className="base" />
          {cubos.map(([color, s, x, y, z, dur, retardo]) => (
            <div
              key={color}
              className={`cubo cubo-${color}`}
              style={{
                "--s": `${s}px`, "--x": `${x}px`, "--y": `${y}px`, "--z": `${z}px`,
                "--dur": `${dur}s`, "--retardo": `${retardo}s`,
              } as CSSProperties}
            >
              {caras.map((c) => <span key={c} className={`cara cara-${c}`} />)}
            </div>
          ))}
          <div className="lamina lamina-web"><i /><i /><i /><b /><b /><em /></div>
          <div className="lamina lamina-seo">
            <svg viewBox="0 0 100 60">
              <path d="M6 52 30 38 48 44 70 22 94 8" />
              <circle cx="94" cy="8" r="5" />
            </svg>
          </div>
          <div className="lamina lamina-codigo">&lt;/&gt;</div>
        </div>
      </div>
      <svg className="escena-svg" viewBox="0 0 360 210">
        <ellipse cx="180" cy="180" rx="140" ry="22" fill="#DBEAFE" />
        <CuboSvg x={180} y={105} l={60} tono={["#FFFFFF", "#DBEAFE", "#BFDBFE"]} />
        <CuboSvg x={82} y={75} l={32} tono={["#60A5FA", "#2563EB", "#1D4ED8"]} />
        <CuboSvg x={278} y={132} l={28} tono={["#7DD3FC", "#0EA5E9", "#0284C7"]} />
        <CuboSvg x={272} y={55} l={22} tono={["#A5B4FC", "#6366F1", "#4F46E5"]} />
        <CuboSvg x={104} y={155} l={18} tono={["#FFFFFF", "#E0F2FE", "#BAE6FD"]} />
      </svg>
    </div>
  );
}
