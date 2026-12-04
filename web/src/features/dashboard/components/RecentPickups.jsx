import {
  MapPin,
  MoreHorizontal,
} from "lucide-react";

const pickups = [
  {
    id: "EW-10245",
    item: "Laptop",
    location: "Patiala",
    weight: "4.2 kg",
    status: "Pending",
  },

  {
    id: "EW-10244",
    item: "Mobile Phones",
    location: "Chandigarh",
    weight: "1.8 kg",
    status: "Assigned",
  },

  {
    id: "EW-10243",
    item: "PCB Assembly",
    location: "Mohali",
    weight: "7.5 kg",
    status: "Collected",
  },

  {
    id: "EW-10242",
    item: "Desktop",
    location: "Patiala",
    weight: "8.2 kg",
    status: "Recycled",
  },
];

const statusClasses = {
  Pending:
    "border-[#3a3b34] bg-[#20221d] text-[#b5b6aa]",

  Assigned:
    "border-[#304239] bg-[#17231d] text-[#a9bbae]",

  Collected:
    "border-[#33483b] bg-[#19271f] text-[#b5c9b9]",

  Recycled:
    "border-[#3b5142] bg-[#1d2e23] text-[#c1d4c6]",
};

export default function RecentPickups() {

  return (
    <div>

      {/* Header */}

      <div
        className="
          flex
          items-center
          justify-between
          gap-4
          px-5
          pb-4
          pt-5
          sm:px-6
        "
      >

        <div>

          <p
            className="
              text-[9px]
              font-bold
              tracking-[0.18em]
              text-[#617067]
            "
          >
            COLLECTION MANAGEMENT
          </p>

          <h2
            className="
              mt-1
              text-base
              font-semibold
              text-[#e5ede8]
            "
          >
            Recent Pickup Requests
          </h2>

        </div>

        <button
          className="
            text-[10px]
            font-medium
            text-[#8fa096]
            hover:text-white
          "
        >
          View all
        </button>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table
          className="
            w-full
            min-w-[720px]
            text-left
          "
        >

          <thead
            className="
              border-y
              border-[#1b2922]
              bg-[#09110d]
            "
          >

            <tr
              className="
                text-[8px]
                font-bold
                tracking-[0.14em]
                text-[#55645b]
              "
            >

              <th className="px-5 py-3 sm:px-6">
                REQUEST
              </th>

              <th className="px-5 py-3">
                E-WASTE
              </th>

              <th className="px-5 py-3">
                LOCATION
              </th>

              <th className="px-5 py-3">
                WEIGHT
              </th>

              <th className="px-5 py-3">
                STATUS
              </th>

              <th className="px-5 py-3" />

            </tr>

          </thead>

          <tbody>

            {pickups.map(
              (pickup) => (

                <tr
                  key={pickup.id}
                  className="
                    border-b
                    border-[#17231d]
                    text-[10px]
                    text-[#9aa79f]
                    transition
                    hover:bg-[#0e1913]
                  "
                >

                  <td
                    className="
                      px-5
                      py-4
                      font-semibold
                      text-[#d4ded8]
                      sm:px-6
                    "
                  >
                    {pickup.id}
                  </td>

                  <td className="px-5 py-4">
                    {pickup.item}
                  </td>

                  <td className="px-5 py-4">

                    <span
                      className="
                        inline-flex
                        items-center
                        gap-1.5
                      "
                    >

                      <MapPin
                        size={12}
                        className="
                          text-[#65776c]
                        "
                      />

                      {pickup.location}

                    </span>

                  </td>

                  <td className="px-5 py-4">
                    {pickup.weight}
                  </td>

                  <td className="px-5 py-4">

                    <span
                      className={`
                        inline-flex
                        rounded-full
                        border
                        px-2.5
                        py-1
                        text-[8px]
                        font-semibold
                        ${statusClasses[pickup.status]}
                      `}
                    >
                      {pickup.status}
                    </span>

                  </td>

                  <td
                    className="
                      px-5
                      py-4
                      text-right
                    "
                  >

                    <button
                      className="
                        text-[#53625a]
                        hover:text-white
                      "
                    >

                      <MoreHorizontal
                        size={16}
                      />

                    </button>

                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}