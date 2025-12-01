import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../contex/AuthContex";

function RutaProtegida({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p>Cargando sesión...</p>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

export default RutaProtegida;
