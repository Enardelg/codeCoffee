import { Link } from "react-router-dom";
import { useProductos } from "../contex/ProductosContext";
import { useCarrito } from "../contex/CarritoContext";

function Menu() {
  const { productos, loading, error } = useProductos();
  const { addToCart } = useCarrito();

  return (
    <section>
      <h2 className="page-title">Menú</h2>
      {loading && <p>Cargando productos...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {!loading && !error && productos.length === 0 && (
        <p>No hay productos cargados.</p>
      )}
      {!loading && !error && productos.length > 0 && (
        <div className="products-grid">
          {productos.map((p) => (
            <article key={p.id} className="product-card">
              {p.image_url && (
                <img src={p.image_url} alt={p.name} loading="lazy" />
              )}
              <h4>{p.name}</h4>
              <span className="product-price">
                ${Number(p.price).toFixed(2)}
              </span>
              <div className="product-actions">
                <Link to={`/productos/${p.id}`}>Ver detalle</Link>
                <button onClick={() => addToCart(p)}>Agregar</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Menu;
