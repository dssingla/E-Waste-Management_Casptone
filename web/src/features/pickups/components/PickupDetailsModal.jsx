import {
  MapPin,
  X,
} from "lucide-react";

import PickupTimeline from "./PickupTimeline";

import {
  getStatusClasses,
  getStatusLabel,
} from "../presenters/pickup.presenter";


export default function PickupDetailsModal({
  pickup,
  onClose,
}) {
  if (!pickup) {
    return null;
  }

  return (
    <Modal onClose={onClose}>

      <div className="p-6">

        {/* HEADER */}

        <div
          className="
            flex
            items-start
            justify-between
            gap-4
          "
        >
          <div>

            <p
              className="
                text-[9px]
                font-bold
                uppercase
                tracking-[0.16em]
                text-emerald-600
                dark:text-emerald-400
              "
            >
              Pickup Details
            </p>

            <div
              className="
                mt-2
                flex
                flex-wrap
                items-center
                gap-2
              "
            >
              <h2
                className="
                  text-xl
                  font-semibold
                  text-zinc-900
                  dark:text-[#e7eee9]
                "
              >
                {pickup.item}
              </h2>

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
                text-zinc-400
              "
            >
              {pickup.id}
            </p>

          </div>


          <button
            type="button"
            onClick={onClose}
            className="
              grid
              h-8
              w-8
              shrink-0
              place-items-center
              rounded-lg
              text-zinc-400
              hover:bg-zinc-100
              dark:hover:bg-[#16231b]
            "
          >
            <X size={16} />
          </button>

        </div>


        {/* TIMELINE */}

        <div className="mt-6">

          <PickupTimeline
            status={pickup.status}
          />

        </div>


        {/* DETAILS */}

        <div
          className="
            mt-6
            grid
            grid-cols-2
            gap-3
          "
        >

          <DetailBox
            label="Category"
            value={pickup.category}
          />

          <DetailBox
            label="Weight"
            value={pickup.weight}
          />

          <DetailBox
            label="Pickup Date"
            value={pickup.date}
          />

          <DetailBox
            label="Time"
            value={pickup.time}
          />

          <DetailBox
            label="Location"
            value={pickup.location}
          />

          <DetailBox
            label="Collector"
            value={
              pickup.collector ||
              "Not assigned"
            }
          />

        </div>


        {/* ADDRESS */}

        <div
          className="
            mt-3
            rounded-xl
            border
            border-zinc-200
            bg-zinc-50
            p-4
            dark:border-[#203027]
            dark:bg-[#0e1b14]
          "
        >
          <div
            className="
              flex
              items-start
              gap-3
            "
          >
            <MapPin
              size={16}
              className="
                mt-0.5
                shrink-0
                text-emerald-600
                dark:text-emerald-400
              "
            />

            <div>
              <p
                className="
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-wider
                  text-zinc-400
                "
              >
                Pickup Address
              </p>

              <p
                className="
                  mt-1
                  text-xs
                  font-medium
                  text-zinc-800
                  dark:text-[#cbd7cf]
                "
              >
                {pickup.address}
              </p>
            </div>
          </div>
        </div>

      </div>

    </Modal>
  );
}


function DetailBox({
  label,
  value,
}) {
  return (
    <div
      className="
        rounded-xl
        border
        border-zinc-200
        bg-zinc-50
        p-3
        dark:border-[#203027]
        dark:bg-[#0e1b14]
      "
    >
      <p
        className="
          text-[8px]
          font-bold
          uppercase
          tracking-wider
          text-zinc-400
        "
      >
        {label}
      </p>

      <p
        className="
          mt-1
          truncate
          text-[10px]
          font-semibold
          text-zinc-800
          dark:text-[#cbd7cf]
        "
      >
        {value}
      </p>
    </div>
  );
}


function Modal({
  children,
  onClose,
}) {
  return (
    <div
      className="
        fixed
        inset-0
        z-[100]
        flex
        items-center
        justify-center
        bg-black/60
        p-4
        backdrop-blur-sm
      "
      onMouseDown={onClose}
    >
      <div
        className="
          max-h-[90vh]
          w-full
          max-w-xl
          overflow-y-auto
          rounded-2xl
          border
          border-zinc-200
          bg-white
          shadow-2xl
          dark:border-[#26372c]
          dark:bg-[#0b1711]
        "
        onMouseDown={(event) =>
          event.stopPropagation()
        }
      >
        {children}
      </div>
    </div>
  );
}