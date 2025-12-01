import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../contex/AuthContex";
import { useCarrito } from "../contex/CarritoContext";

function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCarrito();

  return (
    <nav>
      <div className="nav-inner">
        <div className="logo">
          <Link to="/">CAFE DE ESPECIALIDAD</Link>
        </div>
        <ul>
          <li>
            <NavLink to="/">Inicio</NavLink>
          </li>
          <li>
            <NavLink to="/servicios">Menú</NavLink>
          </li>
          <li>
            <NavLink to="/contacto">Contacto</NavLink>
          </li>
          <li>
            <NavLink to="/carrito">
              Carrito
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems}</span>
              )}
            </NavLink>
          </li>
          <li>
            <NavLink to="/admin">Admin</NavLink>
          </li>
        </ul>
        <div>
          {isAuthenticated ? (
            <>
              <span style={{ marginRight: "0.5rem", fontSize: "0.85rem" }}>
                {user?.email}
              </span>
              <button onClick={logout}>Salir</button>
            </>
          ) : (
            <Link to="/login">
              <button>Ingresar</button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;
