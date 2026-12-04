import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "../components/layout/AppShell";
import ProtectedRoute from "../components/common/ProtectedRoute";
import RoleRoute from "../components/common/RoleRoute";
import LoginView from "../features/users/views/LoginView";
import SignupView from "../features/users/views/SignupView";
import LandingView from "../features/users/views/LandingView";
import RoleDashboardView from "../features/users/views/RoleDashboardView";
import RecyclerDashboardView from "../features/recyclers/views/RecyclerDashboardView";
import DashboardView from "../features/dashboard/views/DashboardView";
import EWasteView from "../features/ewaste/views/EWasteView";
import PickupView from "../features/pickups/views/PickupView";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingView />} />
      <Route path="/login" element={<LoginView />} />
      <Route path="/signup" element={<SignupView />}/>

      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>

          <Route element={<RoleRoute  allowedRoles={["USER"]} />}>
            <Route path="/user/dashboard" element={<RoleDashboardView />} />
          </Route>

          <Route element={<RoleRoute allowedRoles={["RECYCLER"]}/> }>
            <Route  path="/recycler/dashboard" element={<RecyclerDashboardView />} />
          </Route>

          <Route element={ <RoleRoute allowedRoles={["ADMIN"]} /> }>
            <Route path="/dashboard" element={<DashboardView />}/> 
          </Route>

          <Route path="/ewaste" element={<EWasteView />} />
          <Route path="/pickups" element={<PickupView />} />

        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} /> 
    </Routes>
  );
}