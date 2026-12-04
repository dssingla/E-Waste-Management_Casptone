import { useMemo, useState } from "react";
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Gift,
  LayoutDashboard,
  LogOut,
  Menu,
  Recycle,
  Settings,
  Truck,
  Users,
  X,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getRoleDashboard } from "../common/RoleRoute";

export default function Sidebar({ user }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const role = user?.role || "USER";
  const roleInfo = {
    ADMIN: {
      label: "Administrator",
      description: "System Admin",
    },

    COLLECTOR: {
      label: "Collection Agent",
      description: "Pickup Operations",
    },

    RECYCLER: {
      label: "Recycler",
      description: "Recycling Operations",
    },

    USER: {
      label: "User",
      description: "E-Waste Contributor",
    },
  };

  const currentRole = roleInfo[role] || roleInfo.USER;
  const primaryMenu = useMemo(() => {
    if (role === "USER") {
      return [
        {
          label: "Dashboard",
          to: "/user/dashboard",
          icon: LayoutDashboard,
        },

        {
          label: "E-Waste",
          to: "/ewaste",
          icon: Recycle,
        },

        {
          label: "Pickups",
          to: "/pickups",
          icon: Truck,
        },

        {
          label: "Recyclers",
          to: "/recyclers",
          icon: Users,
        },

        {
          label: "Rewards",
          to: "/rewards",
          icon: Gift,
        },

        {
          label: "Analytics",
          to: "/analytics",
          icon: BarChart3,
        },
      ];
    }

    if (role === "RECYCLER") {
      return [
        {
          label: "Dashboard",
          to: "/recycler/dashboard",
          icon: LayoutDashboard,
        },

        {
          label: "Incoming E-Waste",
          to: "/ewaste",
          icon: Recycle,
        },

        {
          label: "Pickups",
          to: "/pickups",
          icon: Truck,
        },

        {
          label: "Users",
          to: "/users",
          icon: Users,
        },

        {
          label: "Analytics",
          to: "/analytics",
          icon: BarChart3,
        },
      ];
    }
    if (role === "COLLECTOR") {
      return [
        {
          label: "Dashboard",
          to: "/collector/dashboard",
          icon: LayoutDashboard,
        },

        {
          label: "Pickup Requests",
          to: "/pickups",
          icon: Truck,
        },

        {
          label: "E-Waste",
          to: "/ewaste",
          icon: Recycle,
        },

        {
          label: "Route",
          to: "/route",
          icon: BarChart3,
        },

        {
          label: "Analytics",
          to: "/analytics",
          icon: BarChart3,
        },
      ];
    }

    return [
      {
        label: "Dashboard",
        to: "/admin/dashboard",
        icon: LayoutDashboard,
      },

      {
        label: "E-Waste",
        to: "/ewaste",
        icon: Recycle,
      },

      {
        label: "Pickups",
        to: "/pickups",
        icon: Truck,
      },

      {
        label: "Users",
        to: "/users",
        icon: Users,
      },

      {
        label: "Analytics",
        to: "/analytics",
        icon: BarChart3,
      },

      {
        label: "Rewards",
        to: "/rewards",
        icon: Gift,
      },
    ];
  }, [role]);


  function handleLogout() {
    setMobileOpen(false);
    logout();
    navigate("/login", {replace: true});
  }

  function navClass({isActive}) {
    return [
      "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium transition",
      collapsed
        ? "justify-center" : "",

      isActive
        ? "border border-[#304238] bg-[#17231d] text-[#eef4ef]"
        : "border border-transparent text-[#748279] hover:bg-[#121d17] hover:text-[#dfe8e2]",
    ].join(" ");
  }

  return (
    <>
      <button
        type="button"
        onClick={() =>
          setMobileOpen(true)
        }
        className="
          fixed left-4 top-4 z-40 grid h-10 w-10
          place-items-center rounded-xl border border-[#26352d]
          bg-[#0c1511] text-[#aab8af] shadow-lg lg:hidden
        "
        aria-label="Open navigation"
      >
        <Menu size={19} />
      </button>


      {mobileOpen && (
        <button
          type="button"
          className="
            fixed
            inset-0
            z-40
            cursor-default
            bg-black/60
            lg:hidden
          "
          onClick={() =>
            setMobileOpen(false)
          }
          aria-label="Close navigation"
        />
      )}

      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 flex flex-col",
          "border-r border-[#1e2b24]",
          "bg-[#0a130f]",
          "transition-all duration-200",
          "w-[252px]",
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0",
          collapsed
            ? "lg:w-[82px]"
            : "lg:w-[252px]",
        ].join(" ")}
      >
        <div
          className="
            flex
            h-20
            items-center
            border-b
            border-[#1e2b24]
            px-4
          "
        >
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div
              className="
                grid
                h-10
                w-10
                shrink-0
                place-items-center
                rounded-xl
                border
                border-[#35483c]
                bg-[#142119]
                text-[#a8c2b0]
              "
            >
              <Recycle size={21} />
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <p
                  className="
                    truncate
                    text-sm
                    font-bold
                    tracking-wide
                    text-[#edf3ef]
                  "
                >
                  EcoCycle
                </p>

                <p className="truncate text-[10px] text-[#68776e]">
                  Smart E-Waste Platform
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="
              ml-2
              grid
              h-8
              w-8
              place-items-center
              rounded-lg
              text-[#718078]
              hover:bg-[#142019]
              hover:text-white
              lg:hidden
            "
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>

          <button
            type="button"
            onClick={() =>
              setCollapsed(
                (value) => !value
              )
            }
            className="
              ml-2
              hidden
              h-8
              w-8
              shrink-0
              place-items-center
              rounded-lg
              text-[#718078]
              hover:bg-[#142019]
              hover:text-white
              lg:grid
            "
            aria-label={
              collapsed
                ? "Expand sidebar"
                : "Collapse sidebar"
            }
          >
            {collapsed ? (
              <ChevronRight size={16} />
            ) : (
              <ChevronLeft size={16} />
            )}
          </button>
        </div>

        {!collapsed && (
          <div
            className="
              mx-3
              mt-4
              rounded-xl
              border
              border-[#1e2b24]
              bg-[#0e1913]
              px-3
              py-2.5
            "
          >
            <p
              className="
                text-[8px]
                font-bold
                uppercase
                tracking-[0.16em]
                text-[#53625a]
              "
            >
              Current Role
            </p>

            <p className=" mt-1 text-[11px] font-semibold text-[#dfe8e2]">
              {currentRole.label}
            </p>

            <p className="mt-0.5 text-[9px] text-[#627168] ">
              {currentRole.description}
            </p>
          </div>
        )}

        <nav className="flex-1 overflow-y-auto px-3 py-6">
          {!collapsed && (
            <p
              className="
                mb-3
                px-2
                text-[9px]
                font-bold
                tracking-[0.18em]
                text-[#53625a]
              "
            >
              OPERATIONS
            </p>
          )}

          <div className="space-y-1">
            {primaryMenu.map(
              ({
                label,
                to,
                icon: Icon,
              }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() =>
                    setMobileOpen(false)
                  }
                  title={
                    collapsed
                      ? label
                      : undefined
                  }
                  className={
                    navClass
                  }
                >
                  <Icon
                    size={17}
                    strokeWidth={1.8}
                  />

                  {!collapsed && (
                    <span>
                      {label}
                    </span>
                  )}
                </NavLink>
              )
            )}
          </div>

          {!collapsed && (
            <p
              className="
                mb-3
                mt-8
                px-2
                text-[9px]
                font-bold
                tracking-[0.18em]
                text-[#53625a]
              "
            >
              SYSTEM
            </p>
          )}

          <NavLink
            to="/settings"
            onClick={() => setMobileOpen(false)}
            title={collapsed ? "Settings" : undefined}
            className={navClass}
          >
            <Settings size={17} strokeWidth={1.8} />

            {!collapsed && (<span>Settings</span>)}
          </NavLink>
        </nav>

        <div className=" border-t border-[#1e2b24] p-3">
          <div
            className={[
              "rounded-xl bg-[#0e1913] p-3",
              "flex items-center gap-3",
              collapsed ? "justify-center" : "",
            ].join(" ")}
          >

            <div
              className="
                grid
                h-9
                w-9
                shrink-0
                place-items-center
                rounded-full
                bg-[#cddbd1]
                text-xs
                font-black
                text-[#0b120e]
              "
            >
              {getInitials(
                user?.name
              )}
            </div>

            {!collapsed && (
              <>
                <div className="min-w-0 flex-1">
                  <p
                    className="
                      truncate
                      text-[11px]
                      font-semibold
                      text-[#dfe8e2]
                    "
                  >
                    {user?.name ||
                      currentRole.label}
                  </p>

                  <p
                    className="truncate text-[9px] text-[#627168]"
                  >
                    {user?.email || currentRole.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={
                    handleLogout
                  }
                  className="
                    grid
                    h-8
                    w-8
                    shrink-0
                    place-items-center
                    rounded-lg
                    text-[#617067]
                    transition
                    hover:bg-[#18251e]
                    hover:text-white
                  "
                  title="Logout"
                  aria-label="Logout"
                >
                  <LogOut size={15} />
                </button>
              </>
            )}

            {collapsed && (
              <button type="button" onClick={handleLogout}
                className="
                  absolute
                  bottom-4
                  right-2
                  hidden
                  h-7
                  w-7
                  items-center
                  justify-center
                  rounded-lg
                  text-[#617067]
                  hover:bg-[#18251e]
                  hover:text-white
                  lg:flex
                "
                title="Logout"
                aria-label="Logout"
              >
                <LogOut size={14} />
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}


function getInitials(name) {
  if (!name) {
    return "U";
  }

  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}