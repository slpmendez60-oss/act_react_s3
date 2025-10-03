export default function DocsPage({ params }) {
  const { slug } = params;

  if (!slug) {
    return <h1>Documentación principal</h1>;
  }

  const breadcrumbs = ["Docs", ...slug].join(" > ");

  return (
    <div>
      <h1>Documentación: {slug.join(" / ")}</h1>
      <p>{breadcrumbs}</p>
      <p>Contenido para la sección: {slug[slug.length - 1]}</p>
    </div>
  );
}
