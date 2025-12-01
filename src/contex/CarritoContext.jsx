import { createContext, useContext, useEffect, useReducer } from "react";

const CarritoContext = createContext(null);

const initialState = (() => {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem("carrito");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
})();

/*
  Estructura de cada item:
  {
    id,
    name,
    price,
    image_url,
    quantity
  }
*/

function carritoReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const product = action.payload;
      const exists = state.find((item) => item.id === product.id);
      if (exists) {
        return state.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...state,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image_url: product.image_url,
          quantity: 1,
        },
      ];
    }
    case "REMOVE_ONE": {
      const id = action.payload;
      const found = state.find((item) => item.id === id);
      if (!found) return state;
      if (found.quantity === 1) {
        return state.filter((item) => item.id !== id);
      }
      return state.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      );
    }
    case "REMOVE_ITEM": {
      const id = action.payload;
      return state.filter((item) => item.id !== id);
    }
    case "CLEAR_CART": {
      return [];
    }
    default:
      return state;
  }
}

export function CarritoProvider({ children }) {
  const [carrito, dispatch] = useReducer(carritoReducer, initialState);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("carrito", JSON.stringify(carrito));
    }
  }, [carrito]);

  const addToCart = (product) =>
    dispatch({ type: "ADD_ITEM", payload: product });

  const removeOneFromCart = (id) =>
    dispatch({ type: "REMOVE_ONE", payload: id });

  const removeItem = (id) => dispatch({ type: "REMOVE_ITEM", payload: id });

  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const totalItems = carrito.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = carrito.reduce(
    (acc, item) => acc + item.quantity * (Number(item.price) || 0),
    0
  );

  const value = {
    carrito,
    addToCart,
    removeOneFromCart,
    removeItem,
    clearCart,
    totalItems,
    totalPrice,
  };

  return (
    <CarritoContext.Provider value={value}>
      {children}
    </CarritoContext.Provider>
  );
}

export function useCarrito() {
  const ctx = useContext(CarritoContext);
  if (!ctx) {
    throw new Error("useCarrito debe usarse dentro de CarritoProvider");
  }
  return ctx;
}
