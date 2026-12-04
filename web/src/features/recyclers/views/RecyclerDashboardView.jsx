import {BarChart3, PackageCheck, Recycle, Truck} from "lucide-react";
import {useNavigate,} from "react-router-dom";
import {useAuth,} from "../../../context/AuthContext";
import RecyclerStatCard from "../components/RecyclerStatCard";
import IncomingWasteTable from "../components/IncomingWasteTable";

export default function RecyclerDashboardView() {
  const navigate = useNavigate();
  const { user } = useAuth();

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
              text-[9px]
              font-bold
              tracking-[0.18em]
              text-zinc-500
              dark:text-[#718178]
            "
          >
            RECYCLER OPERATIONS
          </p>

          <h1
            className="
              mt-2
              text-3xl
              font-semibold
              tracking-tight
            "
          >
            Welcome, {user?.name}
          </h1>

          <p
            className="
              mt-2
              max-w-2xl
              text-sm
              text-zinc-500
              dark:text-[#718078]
            "
          >
            Monitor incoming e-waste, material recovery and processing operations.
          </p>

        </div>

        <button
          type="button"
          onClick={() => navigate("/analytics")}
          className="
            inline-flex
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-zinc-900
            px-4
            py-2.5
            text-xs
            font-semibold
            text-white
            dark:bg-[#d8e3db]
            dark:text-[#09110d]
          "
        >
          <BarChart3 size={15} />
          View Reports
        </button>

      </div>


      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">

        <RecyclerStatCard label="Incoming Lots" value="27" />
        <RecyclerStatCard label="Material Recovered" value="612" suffix="kg" />
        <RecyclerStatCard label="Processing Queue" value="09" />
        <RecyclerStatCard label="Recovery Efficiency" value="84.2" suffix="%" />

      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <RecyclerAction
          icon={PackageCheck}
          title="Incoming E-Waste"
          description="Review newly received material"
          onClick={() => navigate("/ewaste")}
        />

        <RecyclerAction
          icon={Recycle}
          title="Processing"
          description="Manage material recovery"
          onClick={() => navigate("/analytics")}
        />

        <RecyclerAction
          icon={Truck}
          title="Collection Requests"
          description="Coordinate incoming pickups"
          onClick={() => navigate("/pickups")}
        />

      </div>

      <div>

        <div
          className="mb-3 flex items-end justify-between">
          <div>

            <p className="text-sm font-semibold">
              Incoming E-Waste
            </p>

            <p className="mt-1 text-[10px] text-zinc-500 dark:text-[#65736b]">
              Recently received material awaiting processing.
            </p>

          </div>

          <span
            className="
              rounded-full
              bg-zinc-100
              px-3
              py-1
              text-[9px]
              font-semibold
              text-zinc-600
              dark:bg-[#17231c]
              dark:text-[#a8bcae]
            "
          >
            27 Active Lots
          </span>
        </div>
        <IncomingWasteTable />
      </div>
    </section>
  );
}

function RecyclerAction({icon: Icon,title,description,onClick,}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        flex
        items-center
        gap-4
        rounded-2xl
        border
        border-zinc-200
        bg-white
        p-5
        text-left
        transition
        hover:-translate-y-0.5
        hover:border-zinc-400
        dark:border-[#203027]
        dark:bg-[#0c1611]
        dark:hover:border-[#3a4d41]
      "
    >

      <div
        className="
          grid
          h-11
          w-11
          shrink-0
          place-items-center
          rounded-xl
          bg-zinc-100
          text-zinc-600
          dark:bg-[#142119]
          dark:text-[#a8bcae]
        "
      >
        <Icon size={19} />
      </div>
      <div>
        <p className="text-xs font-semibold">
          {title}
        </p>

        <p className="mt-1 text-[10px] text-zinc-500 dark:text-[#65736b]">
          {description}
        </p>

      </div>

    </button>
  );
}