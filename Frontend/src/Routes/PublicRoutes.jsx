import { Navigate, Outlet } from "react-router"; // ✅ use "react-router-dom"
import {useAuthStore} from "../Stores/useAuthStore.js"

const PublicRoutes = () => {
   const {authUser} = useAuthStore()

  if (!authUser) return <Outlet />;
  if (authUser.role === "donor") return <Navigate to="/donor" replace />;
  if (authUser.role === "receiver") return <Navigate to="/receiver" replace />;

  return <Outlet />;
};

export default PublicRoutes;
