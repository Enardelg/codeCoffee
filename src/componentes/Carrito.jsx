import { useCarrito } from "../contex/CarritoContext";
import Swal from "sweetalert2";

function Carrito() {
  const {
    carrito,
    removeOneFromCart,
    removeItem,
    clearCart,
    totalItems,
    totalPrice,
  } = useCarrito();

  const handleCheckout = () => {
    if (carrito.length === 0) {
      Swal.fire({
        icon: "info",
        title: "Carrito vacío",
        text: "Agrega productos antes de finalizar tu compra.",
        confirmButtonColor: "#3085d6",
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "¡Gracias por elegirnos! ☕",
      html: `
        <p style="font-size: 16px; margin-top: 8px;">
          Tu compra fue procesada con éxito.
        </p>
        <p style="font-size: 15px; margin-top: 4px;">
          <strong>Total de ítems:</strong> ${totalItems}<br>
          <strong>Total pagado:</strong> $${totalPrice.toFixed(2)}
        </p>
        <p style="margin-top: 10px;">
          ¡Esperamos que disfrutes tu pedido! 💜
        </p>
      `,
      confirmButtonText: "Aceptar",
      confirmButtonColor: "#3085d6",
    }).then(() => {
      // Mantiene el circuito actual: se limpia el carrito solo
      // después de confirmar el mensaje de SweetAlert
      clearCart();
    });
  };

  return (
    <div className="cart-page">
      <h2 className="page-title">Tu carrito</h2>

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <ul className="cart-list">
            {carrito.map((item) => (
              <li key={item.id} className="cart-item">
                {item.image_url && (
                  <img src={item.image_url} alt={item.name} />
                )}
                <div className="info">
                  <strong>{item.name}</strong>
                  <span>Precio: ${Number(item.price).toFixed(2)}</span>
                  <span>Cantidad: {item.quantity}</span>
                  <span>
                    Subtotal: $
                    {(item.quantity * Number(item.price)).toFixed(2)}
                  </span>
                </div>
                <div className="actions">
                  <button onClick={() => removeOneFromCart(item.id)}>
                    - 1
                  </button>
                  <button onClick={() => removeItem(item.id)}>
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div>
            <p>Total ítems: {totalItems}</p>
            <p>Total a pagar: ${totalPrice.toFixed(2)}</p>
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button onClick={clearCart}>Vaciar carrito</button>
            <button onClick={handleCheckout}>Finalizar compra</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Carrito;
