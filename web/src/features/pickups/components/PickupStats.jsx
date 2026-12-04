import {
  CheckCircle2,
  Clock3,
  Package,
  Truck,
} from "lucide-react";


const STAT_CONFIG = [
  {
    key: "total",
    label: "Total Pickups",
    icon: Package,
  },

  {
    key: "pending",
    label: "Pending",
    icon: Clock3,
  },

  {
    key: "scheduled",
    label: "Scheduled",
    icon: Truck,
  },

  {
    key: "completed",
    label: "Completed",
    icon: CheckCircle2,
  },
];


export default function PickupStats({
  stats,
}) {
  return (
    <section
      className="
        grid
        grid-cols-2
        gap-3
        lg:grid-cols-4
      "
    >
      {STAT_CONFIG.map(
        ({ key, label, icon: Icon }) => (
          <div
            key={key}
            className="
              rounded-2xl
              border
              border-zinc-200
              bg-white
              p-4
              sm:p-5
              dark:border-[#203027]
              dark:bg-[#0b1711]
            "
          >
            <div
              className="
                grid
                h-9
                w-9
                place-items-center
                rounded-xl
                bg-zinc-100
                text-zinc-600
                dark:bg-[#15231b]
                dark:text-[#a7b7ae]
              "
            >
              <Icon size={16} />
            </div>

            <p
              className="
                mt-4
                text-[9px]
                font-bold
                uppercase
                tracking-[0.14em]
                text-zinc-500
                dark:text-[#68776e]
              "
            >
              {label}
            </p>

            <p
              className="
                mt-1
                text-2xl
                font-semibold
                text-zinc-900
                dark:text-[#e7eee9]
              "
            >
              {stats[key]}
            </p>
          </div>
        )
      )}
    </section>
  );
}