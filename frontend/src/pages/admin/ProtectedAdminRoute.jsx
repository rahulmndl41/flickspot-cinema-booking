import { Navigate, Outlet } from "react-router-dom";
import { isAdminAuthenticated } from "../../services/adminAuthService";

function ProtectedAdminRoute() {
  const isAuthenticated = isAdminAuthenticated();

  return isAuthenticated ? <Outlet /> : <Navigate to="/admin/login" replace />;
}

export default ProtectedAdminRoute;