import { Navigate, Outlet } from "react-router-dom";

type RoleProtectedRouteProps = {
  requiredRole: string;
};

const isAuthenticated = (): boolean => {
  return localStorage.getItem("auth") === "true";
};

const getUserRole = (): string | null => {
  return localStorage.getItem("role");
};

function RoleProtectedRoute({ requiredRole }: RoleProtectedRouteProps) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  const userRole = getUserRole();

  if (userRole !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

export default RoleProtectedRoute;
