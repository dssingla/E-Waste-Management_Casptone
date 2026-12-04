import {
  ArrowRight,
  MapPin,
  Package,
} from "lucide-react";

export default function UserPickupCard({
  pickup,
}) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-zinc-200
        bg-white
        p-5
        dark:border-[#203027]
        dark:bg-[#0c1611]
      "
    >

      <div
        className="
          flex
          items-start
          justify-between
          gap-4
        "
      >

        <div
          className="
            flex
            items-center
            gap-3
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
            <Package size={18} />
          </div>

          <div>

            <p
              className="
                text-xs
                font-semibold
              "
            >
              {pickup.item}
            </p>

            <p
              className="
                mt-1
                text-[10px]
                text-zinc-500
                dark:text-[#65736b]
              "
            >
              {pickup.id}
            </p>

          </div>

        </div>

        <span
          className="
            rounded-full
            bg-amber-50
            px-2.5
            py-1
            text-[9px]
            font-semibold
            text-amber-700
            dark:bg-amber-950/30
            dark:text-amber-400
          "
        >
          {pickup.status}
        </span>

      </div>

      <div
        className="
          mt-5
          flex
          items-center
          gap-2
          text-[10px]
          text-zinc-500
          dark:text-[#65736b]
        "
      >
        <MapPin size={13} />

        {pickup.location}

      </div>

      <div
        className="
          mt-4
          flex
          items-center
          justify-between
          border-t
          border-zinc-100
          pt-4
          dark:border-[#18251e]
        "
      >

        <span
          className="
            text-[10px]
            text-zinc-500
            dark:text-[#65736b]
          "
        >
          Pickup: {pickup.date}
        </span>

        <ArrowRight
          size={15}
          className="
            text-zinc-400
          "
        />

      </div>

    </div>
  );
}