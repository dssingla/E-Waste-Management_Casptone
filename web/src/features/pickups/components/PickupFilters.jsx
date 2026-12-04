import {
  Filter,
  Search,
} from "lucide-react";

import {
  PICKUP_STATUS,
} from "../models/pickup.model";


export default function PickupFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
}) {
  return (
    <section
      className="
        rounded-2xl
        border
        border-zinc-200
        bg-white
        p-3
        dark:border-[#203027]
        dark:bg-[#0b1711]
      "
    >
      <div
        className="
          flex
          flex-col
          gap-3
          lg:flex-row
        "
      >
        {/* SEARCH */}

        <div
          className="
            relative
            flex-1
          "
        >
          <Search
            size={16}
            className="
              absolute
              left-3.5
              top-1/2
              -translate-y-1/2
              text-zinc-400
              dark:text-[#596860]
            "
          />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              onSearchChange(
                event.target.value
              )
            }
            placeholder="Search pickup ID, item or location..."
            className="
              h-10
              w-full
              rounded-xl
              border
              border-zinc-200
              bg-zinc-50
              pl-10
              pr-4
              text-xs
              outline-none
              transition
              placeholder:text-zinc-400
              focus:border-emerald-500
              focus:ring-2
              focus:ring-emerald-500/10
              dark:border-[#24342a]
              dark:bg-[#0e1b14]
              dark:text-[#e7eee9]
              dark:placeholder:text-[#526057]
            "
          />
        </div>


        {/* STATUS */}

        <div className="relative">
          <Filter
            size={14}
            className="
              pointer-events-none
              absolute
              left-3
              top-1/2
              -translate-y-1/2
              text-zinc-400
            "
          />

          <select
            value={status}
            onChange={(event) =>
              onStatusChange(
                event.target.value
              )
            }
            className="
              h-10
              w-full
              appearance-none
              rounded-xl
              border
              border-zinc-200
              bg-zinc-50
              pl-9
              pr-8
              text-xs
              outline-none
              dark:border-[#24342a]
              dark:bg-[#0e1b14]
              dark:text-[#e7eee9]
              sm:w-44
            "
          >
            <option
              value={PICKUP_STATUS.ALL}
            >
              All Status
            </option>

            <option
              value={PICKUP_STATUS.PENDING}
            >
              Pending
            </option>

            <option
              value={PICKUP_STATUS.SCHEDULED}
            >
              Scheduled
            </option>

            <option
              value={PICKUP_STATUS.COMPLETED}
            >
              Completed
            </option>

            <option
              value={PICKUP_STATUS.CANCELLED}
            >
              Cancelled
            </option>
          </select>
        </div>
      </div>
    </section>
  );
}