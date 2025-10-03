export default function ElectronicosPage() {
  const productos = ["Laptop Gamer", "Smart TV", "Auriculares"];
  return (
    <div>
      <h3>Productos &gt; Electrónicos</h3>
      <p>{productos.length} productos encontrados</p>
      <ul>
        {productos.map((p) => <li key={p}>{p}</li>)}
      </ul>
    </div>
  );
}
