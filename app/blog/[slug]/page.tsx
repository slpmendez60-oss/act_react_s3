import Link from "next/link";

export default function ArticuloPage({ params }) {
  const { slug } = params;
  return (
    <div>
      <h1>Artículo: {slug}</h1>
      <p>Contenido del artículo sobre {slug}.</p>
      <Link href="/blog">Volver al blog</Link>
    </div>
  );
}
