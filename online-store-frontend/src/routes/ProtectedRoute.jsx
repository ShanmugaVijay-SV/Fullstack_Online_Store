import { Navigate } from "react-router-dom";
import { isLoggedIn, getUserRole } from "../utils/auth";

function ProtectedRoute({ children, adminOnly = false }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && getUserRole() !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
