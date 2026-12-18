import Link from "next/link";

export default function NoEncontrada() {
  return (
    <div className="contenedor pagina">
      <h1>Página no encontrada</h1>
      <p><Link href="/">Volver al inicio</Link></p>
    </div>
  );
}
