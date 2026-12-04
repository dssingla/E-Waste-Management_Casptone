import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Package,
} from "lucide-react";

import {
  getInitials,
  getStatusClasses,
  getStatusLabel,
} from "../presenters/pickup.presenter";


export default function PickupCard({
  pickup,
  onView,
}) {
  return (
    <article
      className="
        group
        rounded-2xl
        border
        border-zinc-200
        bg-white
        p-4
        transition
        hover:border-zinc-300
        hover:shadow-sm
        sm:p-5
        dark:border-[#203027]
        dark:bg-[#0b1711]
        dark:hover:border-[#385042]
      "
    >
      <div
        className="
          flex
          flex-col
          gap-5
          lg:flex-row
          lg:items-center
        "
      >
        {/* ICON */}

        <div
          className="
            grid
            h-12
            w-12
            shrink-0
            place-items-center
            rounded-xl
            bg-zinc-100
            text-zinc-600
            dark:bg-[#15231b]
            dark:text-[#a7b7ae]
          "
        >
          <Package size={20} />
        </div>


        {/* MAIN INFORMATION */}

        <div className="min-w-0 flex-1">

          <div
            className="
              flex
              flex-wrap
              items-center
              gap-2
            "
          >
            <h3
              className="
                text-sm
                font-semibold
                text-zinc-900
                dark:text-[#e7eee9]
              "
            >
              {pickup.item}
            </h3>

            <span
              className={`
                rounded-full
                border
                px-2.5
                py-1
                text-[8px]
                font-bold
                uppercase
                tracking-wide
                ${getStatusClasses(
                  pickup.status
                )}
              `}
            >
              {getStatusLabel(
                pickup.status
              )}
            </span>
          </div>


          <p
            className="
              mt-1
              text-[10px]
              font-medium
              text-zinc-400
            "
          >
            {pickup.id}
          </p>


          {/* INFORMATION GRID */}

          <div
            className="
              mt-4
              grid
              grid-cols-2
              gap-4
              sm:grid-cols-4
            "
          >
            <InfoItem
              icon={MapPin}
              label="Location"
              value={pickup.location}
            />

            <InfoItem
              icon={CalendarDays}
              label="Pickup Date"
              value={pickup.date}
            />

            <InfoItem
              icon={Clock3}
              label="Time"
              value={pickup.time}
            />

            <InfoItem
              icon={Package}
              label="Weight"
              value={pickup.weight}
            />
          </div>
        </div>


        {/* RIGHT */}

        <div
          className="
            flex
            items-center
            justify-between
            border-t
            border-zinc-100
            pt-4
            lg:w-48
            lg:flex-col
            lg:items-end
            lg:border-t-0
            lg:pt-0
            dark:border-[#1c2a22]
          "
        >
          {pickup.collector ? (
            <div
              className="
                flex
                items-center
                gap-2
              "
            >
              <div
                className="
                  grid
                  h-7
                  w-7
                  place-items-center
                  rounded-full
                  bg-zinc-100
                  text-[8px]
                  font-bold
                  dark:bg-[#17241c]
                "
              >
                {getInitials(
                  pickup.collector
                )}
              </div>

              <div>
                <p
                  className="
                    text-[8px]
                    uppercase
                    tracking-wider
                    text-zinc-400
                  "
                >
                  Collector
                </p>

                <p
                  className="
                    mt-0.5
                    text-[10px]
                    font-semibold
                    text-zinc-700
                    dark:text-[#cbd7cf]
                  "
                >
                  {pickup.collector}
                </p>
              </div>
            </div>
          ) : (
            <p
              className="
                text-[10px]
                text-zinc-400
              "
            >
              Awaiting collector
            </p>
          )}


          <button
            type="button"
            onClick={onView}
            className="
              inline-flex
              items-center
              gap-1
              text-[10px]
              font-semibold
              text-zinc-500
              transition
              hover:text-zinc-900
              dark:text-[#819087]
              dark:hover:text-white
            "
          >
            View details

            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </article>
  );
}


function InfoItem({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="min-w-0">
      <div
        className="
          flex
          items-center
          gap-1
          text-[8px]
          font-bold
          uppercase
          tracking-wider
          text-zinc-400
          dark:text-[#596860]
        "
      >
        <Icon size={11} />

        {label}
      </div>

      <p
        className="
          mt-1
          truncate
          text-[10px]
          font-medium
          text-zinc-700
          dark:text-[#b9c7bf]
        "
      >
        {value}
      </p>
    </div>
  );
}