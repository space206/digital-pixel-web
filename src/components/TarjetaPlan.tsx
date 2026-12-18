import type { Plan } from "@/data/sitio";
import { enlaceWhatsApp, mensajePlan, textoOrigen, textoPrecio } from "@/lib/precios";

export default function TarjetaPlan({ plan, nivel = 3 }: { plan: Plan; nivel?: 2 | 3 }) {
  const Titulo = `h${nivel}` as "h2" | "h3";
  const origen = textoOrigen(plan.precio);
  return (
    <article className="tarjeta">
      <Titulo>{plan.nombre}</Titulo>
      <p className="precio">{textoPrecio(plan.precio)}</p>
      {origen && <p className="origen">{origen}</p>}
      <ul>
        {plan.incluye.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
      {plan.nota && <p className="origen">Nota: {plan.nota}</p>}
      <a className="boton" href={enlaceWhatsApp(mensajePlan(plan))}>
        Consultar {plan.nombre} por WhatsApp
      </a>
    </article>
  );
}
