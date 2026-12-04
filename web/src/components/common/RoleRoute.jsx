import {Navigate, Outlet,} from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function RoleRoute({allowedRoles}) {
  const { user } = useAuth();

  if (!user) {
    return (<Navigate to="/login" replace/>);
  }

  if (!allowedRoles.includes(user.role)) {
    return (<Navigate to={getRoleDashboard( user.role)} replace />);
  }

  return <Outlet />;
}

export function getRoleDashboard(
  role
) {
  switch (role) {
    case "USER":
      return "/user/dashboard";

    case "RECYCLER":
      return "/recycler/dashboard";

    case "ADMIN":
      return "/admin/dashboard";

    default:
      return "/login";
  }
}