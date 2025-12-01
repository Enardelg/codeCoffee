import { Link } from "react-router-dom";
import { useRef } from "react";
import { useProductos } from "../contex/ProductosContext";
import { useCarrito } from "../contex/CarritoContext";
import logo from "../assets/codecoffee-logo.png";

function Inicio() {
  const { productos, loading, error } = useProductos();
  const { addToCart } = useCarrito();

  const carouselRef = useRef(null);

  const scrollByAmount = (direction) => {
    const container = carouselRef.current;
    if (!container) return;

    const cardWidth = 320; // aprox ancho de card + gap
    const amount = direction === "next" ? cardWidth : -cardWidth;

    container.scrollBy({
      left: amount,
      behavior: "smooth",
    });
  };

  return (
    <section>
      <div className="hero">
        <div className="hero-text">
          <h1>Bienvenido a Cafe Bar</h1>
          <p>
            Una demo de e-commerce en React con login, carrito y base de datos
            en Supabase.
          </p>
          <Link to="/servicios">
            <button style={{ marginTop: "1rem" }}>Ver menú completo</button>
          </Link>
        </div>

        <div className="logo-container">
          <img
            src={logo}
            className="logo-circular"
            alt="Logo Code Coffee"
          />
        </div>


      </div>

      <h2 style={{ marginTop: "2rem" }}>Destacados</h2>

      {loading && <p>Cargando productos...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {!loading && !error && productos.length === 0 && (
        <p>No hay productos cargados todavía.</p>
      )}

      {!loading && !error && productos.length > 0 && (
        <div className="carousel-wrapper">
          {/* Flecha izquierda */}
          <button
            type="button"
            className="carousel-arrow carousel-arrow--left"
            onClick={() => scrollByAmount("prev")}
          >
            ‹
          </button>

          {/* Contenedor scrollable */}
          <div className="products-carousel" ref={carouselRef}>
            {productos.map((p) => (
              <article
                key={p.id}
                className="product-card product-card--carousel"
              >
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

          {/* Flecha derecha */}
          <button
            type="button"
            className="carousel-arrow carousel-arrow--right"
            onClick={() => scrollByAmount("next")}
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}

export default Inicio;
