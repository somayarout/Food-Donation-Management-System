import { use } from "react";
import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "../Stores/useAuthStore";

const ProtectedRoute = () => {
  const {authUser}  = useAuthStore()
  if (!authUser) return <Navigate to="/" replace />;
  if (authUser.role === "donor" && window.location.pathname === "/") {
    return <Navigate to="/donor" replace />;
  }
  if (authUser.role === "receiver" && window.location.pathname === "/") {
    return <Navigate to="/receiver" replace />;
  }
  return <Outlet />;
};

export default ProtectedRoute;