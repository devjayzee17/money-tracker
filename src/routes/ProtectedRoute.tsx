import { Navigate, Outlet } from "react-router-dom";

const isAuthenticated = (): boolean => {
  return localStorage.getItem("auth") === "true";
};

function ProtectedRoute() {
  return isAuthenticated() ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
