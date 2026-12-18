/** Cabecera común de las páginas interiores. */
export default function Cabecera({ titulo, children }: { titulo: string; children?: React.ReactNode }) {
  return (
    <div className="intro">
      <h1>{titulo}</h1>
      {children}
    </div>
  );
}
