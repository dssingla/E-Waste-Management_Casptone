import {BarChart3, PackageSearch, Recycle, Truck} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {dashboardStats, recentActivities,} from "../models/dashboard.model";
import {presentDashboardStats,presentRecentActivities,} from "../presenters/dashboard.presenter";
import StatCard from "../components/StatCard";
import QuickAction from "../components/QuickAction";
import ActivityTable from "../components/ActivityTable";
import { useAuth } from "../../../context/AuthContext";

export default function DashboardView() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const stats = presentDashboardStats(dashboardStats);
  const activities = presentRecentActivities(recentActivities);

  return (
    <section className="mx-auto max-w-[1400px] space-y-5 pt-4">

      <div
        className="
          flex
          flex-col
          justify-between
          gap-4
          sm:flex-row
          sm:items-end
        "
      >

        <div>
          <p
            className="
              text-[9px] font-bold tracking-[0.18em] text-zinc-500 dark:text-[#718178]
            "
          >
            OPERATIONS OVERVIEW
          </p>

          <h1 className=" mt-2 text-3xl font-semibold tracking-tight">
            Good evening,{" "} {user?.name || "Admin"}
          </h1>

          <p className=" mt-2 text-sm text-zinc-500 dark:text-[#718078]">
            Here's what's happening across the EcoCycle platform.
          </p>

        </div>

        <button
          type="button"
          onClick={() => navigate("/ewaste")}
          className="
            inline-flex items-center justify-center gap-2
            rounded-xl bg-zinc-900 px-4 py-2.5 text-xs
            font-semibold text-white transition hover:bg-zinc-700
            dark:bg-[#d8e3db] dark:text-[#09110d] dark:hover:bg-white
          "
        >
          <PackageSearch size={15} />

          Analyse E-Waste
        </button>

      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (<StatCard key={stat.id} {...stat} />))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">

        <div>
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">
                Recent E-Waste Activity
              </p>

              <p className="mt-1 text-[10px] text-zinc-500 dark:text-[#65736b]">
                Latest collection and processing activity
              </p>

            </div>

            <button
              type="button"
              onClick={() => navigate("/ewaste")}
              className="
                text-[10px]
                font-semibold
                text-zinc-500
                hover:text-zinc-900
                dark:text-[#718078]
                dark:hover:text-white
              "
            >
              View all
            </button>
          </div>
          <ActivityTable activities={activities} />
        </div>
        <div>

          <div className="mb-3">
            <p className="text-sm font-semibold">
              Quick Actions
            </p>
            <p className="mt-1 text-[10px] text-zinc-500 dark:text-[#65736b]">
              Common administrative tasks
            </p>
          </div>
          <div className="space-y-2">

            <QuickAction
              icon={Recycle}
              title="Analyse E-Waste"
              description="Classify electronic waste using AI"
              onClick={() => navigate("/ewaste")}
            />

            <QuickAction
              icon={Truck}
              title="Manage Pickups"
              description="Review and assign collection requests"
              onClick={() => navigate("/pickups")}      
            />

            <QuickAction
              icon={BarChart3}
              title="View Analytics"
              description="Monitor platform performance"
              onClick={() => navigate("/analytics")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}