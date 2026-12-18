/** Iconos SVG propios, decorativos. */
const trazos: Record<string, string> = {
  "diseno-web": "M3 5h18v14H3z M3 9h18 M7 13h6 M7 16h10",
  "posicionamiento-seo": "M4 19 10 13l4 3 6-8 M15 8h5v5",
  "seo-local": "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  "redes-sociales": "M4 10v4h4l8 5V5l-8 5z M19 9a4 4 0 0 1 0 6",
  "software-a-medida": "m8 7-5 5 5 5 M16 7l5 5-5 5 M13.5 5l-3 14",
  check: "m5 12.5 4.5 4.5L19 7",
  flecha: "M5 12h14 m-6-6 6 6-6 6",
  whatsapp: "M4 20l1.3-4A8 8 0 1 1 8 18.7z M9 9c0 3.5 2.5 6 6 6",
  correo: "M3 6h18v12H3z m0 1 9 6 9-6",
};

export default function Icono({ nombre }: { nombre: string }) {
  return (
    <svg className="icono" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={trazos[nombre] ?? trazos.check} />
    </svg>
  );
}

export function Isotipo() {
  return (
    <svg className="isotipo" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="11" height="11" rx="2.5" fill="#2563EB" />
      <rect x="15" y="8" width="11" height="11" rx="2.5" fill="#0EA5E9" />
      <rect x="6" y="15" width="11" height="11" rx="2.5" fill="#4F46E5" />
    </svg>
  );
}
