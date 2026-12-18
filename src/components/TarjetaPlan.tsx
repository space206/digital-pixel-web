import type { Plan } from "@/data/sitio";
import { enlaceWhatsApp, mensajePlan, textoPrecio } from "@/lib/precios";

export default function TarjetaPlan({ plan, nivel = 3 }: { plan: Plan; nivel?: 2 | 3 }) {
  const Titulo = `h${nivel}` as "h2" | "h3";
  return (
    <article className="tarjeta">
      <Titulo>{plan.nombre}</Titulo>
      <p className="precio">{textoPrecio(plan.precio)}</p>
      <ul>
        {plan.incluye.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      <a className="boton" href={enlaceWhatsApp(mensajePlan(plan))}>
        Consultar {plan.nombre} por WhatsApp
      </a>
    </article>
  );
}
