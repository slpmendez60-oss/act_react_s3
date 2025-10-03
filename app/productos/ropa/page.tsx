export default function RopaPage() {
  const productos = ["Camiseta", "Jeans", "Chaqueta"];
  return (
    <div>
      <h3>Productos &gt; Ropa</h3>
      <p>{productos.length} productos encontrados</p>
      <ul>
        {productos.map((p) => <li key={p}>{p}</li>)}
      </ul>
    </div>
  );
}
