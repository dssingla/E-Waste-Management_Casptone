import {
    ArrowRight,
    Camera,
    History,
    MapPin,
    Recycle,
    Truck,
    Wallet,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import UserStatCard from "../components/UserStatCard";
import UserPickupCard from "../components/UserPickupCard";

const pickups = [
    {
        id: "PK-1001",
        item: "Old Laptop",
        status: "Pending Pickup",
        location: "Patiala",
        date: "12 Aug 2026",
    },
    {
        id: "PK-1002",
        item: "Mobile Phones",
        status: "Scheduled",
        location: "Chandigarh",
        date: "13 Aug 2026",
    },
];

export default function RoleDashboardView() {
    const navigate = useNavigate();

    const { user } = useAuth();

    return (
        <section
            className="
        mx-auto
        max-w-[1400px]
        space-y-5
        pt-4
      "
        >
            {/* HEADER */}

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
                    USER DASHBOARD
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
            text-sm
            text-zinc-500
            dark:text-[#718078]
          "
                >
                    Manage your e-waste, pickups and recycling rewards.
                </p>
            </div>

            {/* STATS */}

            <div
                className="
          grid
          gap-3
          sm:grid-cols-2
          lg:grid-cols-4
        "
            >
                <UserStatCard label="Items Recycled" value="18" />

                <UserStatCard label="Pending Pickups" value="03" />

                <UserStatCard label="Reward Points" value="1,240" />

                <UserStatCard label="E-Waste Diverted" value="24.6" suffix="kg" />
            </div>

            {/* QUICK ACTIONS */}

            <div>
                <p
                    className="
            mb-3
            text-sm
            font-semibold
          "
                >
                    Quick Actions
                </p>

                <div
                    className="
            grid
            gap-3
            sm:grid-cols-2
            lg:grid-cols-4
          "
                >
                    <ActionCard
                        icon={Camera}
                        title="Analyse E-Waste"
                        description="Identify your device"
                        onClick={() => navigate("/ewaste")}
                    />

                    <ActionCard
                        icon={Truck}
                        title="Request Pickup"
                        description="Schedule collection"
                        onClick={() => navigate("/pickups")}
                    />

                    <ActionCard
                        icon={Wallet}
                        title="My Rewards"
                        description="View reward points"
                        onClick={() => navigate("/rewards")}
                    />

                    <ActionCard
                        icon={History}
                        title="History"
                        description="View recycling history"
                        onClick={() => navigate("/analytics")}
                    />
                </div>
            </div>

            {/* PICKUPS */}

            <div>
                <div
                    className="
            mb-3
            flex
            items-end
            justify-between
          "
                >
                    <div>
                        <p
                            className="
                text-sm
                font-semibold
              "
                        >
                            Upcoming Pickups
                        </p>

                        <p
                            className="
                mt-1
                text-[10px]
                text-zinc-500
                dark:text-[#65736b]
              "
                        >
                            Track your scheduled e-waste collections.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/pickups")}
                        className="
              flex
              items-center
              gap-1
              text-[10px]
              font-semibold
              text-zinc-500
              hover:text-zinc-900
              dark:text-[#718078]
              dark:hover:text-white
            "
                    >
                        View all
                        <ArrowRight size={13} />
                    </button>
                </div>

                <div
                    className="
            grid
            gap-3
            lg:grid-cols-2
          "
                >
                    {pickups.map((pickup) => (
                        <UserPickupCard key={pickup.id} pickup={pickup} />
                    ))}
                </div>
            </div>

            {/* ECO IMPACT */}

            <div
                className="
          rounded-2xl
          border
          border-zinc-200
          bg-white
          p-6
          dark:border-[#203027]
          dark:bg-[#0c1611]
        "
            >
                <div
                    className="
            flex
            flex-col
            gap-5
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
                >
                    <div>
                        <div
                            className="
                flex
                items-center
                gap-2
              "
                        >
                            <Recycle
                                size={17}
                                className="
                  text-emerald-600
                  dark:text-emerald-400
                "
                            />

                            <p
                                className="
                  text-[9px]
                  font-bold
                  tracking-[0.16em]
                  text-zinc-500
                  dark:text-[#718078]
                "
                            >
                                YOUR ECO IMPACT
                            </p>
                        </div>

                        <h2
                            className="
                mt-2
                text-xl
                font-semibold
              "
                        >
                            Keep electronics out of landfills.
                        </h2>

                        <p
                            className="
                mt-2
                max-w-xl
                text-xs
                leading-5
                text-zinc-500
                dark:text-[#65736b]
              "
                        >
                            Your recycling activity has already diverted 24.6 kg of electronic
                            waste from improper disposal.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigate("/ewaste")}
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
                        Recycle Something
                        <ArrowRight size={14} />
                    </button>
                </div>
            </div>
        </section>
    );
}

function ActionCard({ icon: Icon, title, description, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="
        group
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
          flex
          items-center
          justify-between
        "
            >
                <div
                    className="
            grid
            h-10
            w-10
            place-items-center
            rounded-xl
            bg-zinc-100
            text-zinc-600
            dark:bg-[#142119]
            dark:text-[#a8bcae]
          "
                >
                    <Icon size={18} />
                </div>

                <ArrowRight
                    size={15}
                    className="
            text-zinc-400
            transition
            group-hover:translate-x-1
          "
                />
            </div>

            <p
                className="
          mt-5
          text-xs
          font-semibold
        "
            >
                {title}
            </p>

            <p
                className="
          mt-1
          text-[10px]
          text-zinc-500
          dark:text-[#65736b]
        "
            >
                {description}
            </p>
        </button>
    );
}
