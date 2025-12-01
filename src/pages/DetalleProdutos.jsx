import { useParams } from "react-router-dom";
import { useProductos } from "../contex/ProductosContext";
import { useCarrito } from "../contex/CarritoContext";

function ProductoDetalle() {
  const { id } = useParams();
  const { getProductoById } = useProductos();
  const { addToCart } = useCarrito();

  const producto = getProductoById(id);

  if (!producto) {
    return <p>Producto no encontrado.</p>;
  }

  return (
    <section>
      <h2 className="page-title">{producto.name}</h2>
      <div style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
        {producto.image_url && (
          <img
            src={producto.image_url}
            alt={producto.name}
            style={{
              width: "280px",
              height: "220px",
              objectFit: "cover",
              borderRadius: "12px",
            }}
          />
        )}
        <div>
          <p>{producto.description}</p>
          <p className="product-price">
            Precio: ${Number(producto.price).toFixed(2)}
          </p>
          <button onClick={() => addToCart(producto)}>Agregar al carrito</button>
        </div>
      </div>
    </section>
  );
}

export default ProductoDetalle;
