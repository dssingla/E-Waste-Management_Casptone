import { Navigate,Outlet,useLocation}from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
export function roleHome(role) {
  switch (role?.toUpperCase()) {
    case "ADMIN":
      return "/dashboard";

    case "USER":
      return "/user/dashboard";

    case "COLLECTOR":
      return "/collector/dashboard";

    case "RECYCLER":
      return "/recycler/dashboard";

    default:
      return "/login";
  }
}

export default function ProtectedRoute() {
  const {isAuthenticated, user} = useAuth();
  const location = useLocation();

  if (!isAuthenticated) 
  {
    return (<Navigate to="/login" replace state={{ from: location}}/>);
  }

  if (!user?.role) 
  {
    return (<Navigate to="/login" replace />);
  }
  return <Outlet />;
}