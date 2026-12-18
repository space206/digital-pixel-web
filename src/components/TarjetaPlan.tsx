import Icono from "@/components/Iconos";
import type { Plan } from "@/data/sitio";
import { enlaceWhatsApp, mensajePlan, textoPrecio } from "@/lib/precios";

export default function TarjetaPlan({ plan, nivel = 3 }: { plan: Plan; nivel?: 2 | 3 }) {
  const Titulo = `h${nivel}` as "h2" | "h3";
  const destacado = plan.id === "web-corporativa";
  return (
    <article className={`tarjeta plan elevable${destacado ? " destacado" : ""}`}>
      {destacado && <p className="insignia">Incluye el plan básico</p>}
      <Titulo>{plan.nombre}</Titulo>
      <p className="precio">{textoPrecio(plan.precio)}</p>
      <ul className="lista-check">
        {plan.incluye.map((i) => (
          <li key={i}><Icono nombre="check" />{i}</li>
        ))}
      </ul>
      <a className="boton ancho" href={enlaceWhatsApp(mensajePlan(plan))}>
        Consultar {plan.nombre} por WhatsApp
      </a>
    </article>
  );
}
