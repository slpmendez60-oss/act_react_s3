import Link from "next/link";

export default function ProductoPage({ params }) {
  const { id } = params;
  return (
    <div>
      <h1>Producto: {id}</h1>
      <p>Este es el detalle del producto con ID {id}.</p>
      <Link href="/productos">Volver a productos</Link>
    </div>
  );
}
