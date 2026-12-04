import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppShell() {
  const { user } = useAuth();

  return (
    <div
      className="
        min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#07100c] dark:text-[#e7eee9]
      "
    >
      <Sidebar user={user} />
      <main className="min-h-screen lg:pl-[252px]">
        <Topbar user={user} />

        <div className=" px-4 pb-8 pt-6 sm:px-6 lg:px-8 xl:px-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}