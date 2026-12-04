const items = [
  {
    id: "EW-2001",
    item: "Laptop",
    material: "PCB + Aluminium",
    weight: "4.2 kg",
    risk: "Medium",
    status: "Received",
  },
  {
    id: "EW-2002",
    item: "Mobile Phones",
    material: "PCB + Copper",
    weight: "1.8 kg",
    risk: "Low",
    status: "Processing",
  },
  {
    id: "EW-2003",
    item: "Battery Pack",
    material: "Lithium Battery",
    weight: "3.4 kg",
    risk: "High",
    status: "Hazard Review",
  },
  {
    id: "EW-2004",
    item: "Desktop",
    material: "Steel + PCB",
    weight: "8.7 kg",
    risk: "Medium",
    status: "Received",
  },
];

export default function IncomingWasteTable() {
  return (
    <div
      className="
        overflow-hidden
        rounded-2xl
        border
        border-zinc-200
        bg-white
        dark:border-[#203027]
        dark:bg-[#0c1611]
      "
    >

      <div className="overflow-x-auto">

        <table className="w-full min-w-[760px]">

          <thead>

            <tr
              className="
                border-b
                border-zinc-200
                dark:border-[#203027]
              "
            >

              {[
                "ID",
                "Item",
                "Material",
                "Weight",
                "Risk",
                "Status",
              ].map((heading) => (

                <th
                  key={heading}
                  className="
                    px-5
                    py-3
                    text-left
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-wider
                    text-zinc-500
                    dark:text-[#65736b]
                  "
                >
                  {heading}
                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {items.map((item) => (

              <tr
                key={item.id}
                className="
                  border-b
                  border-zinc-100
                  last:border-0
                  dark:border-[#18251e]
                "
              >

                <td className="px-5 py-4 text-xs font-semibold">
                  {item.id}
                </td>

                <td className="px-5 py-4 text-xs">
                  {item.item}
                </td>

                <td className="px-5 py-4 text-xs text-zinc-500 dark:text-[#718078]">
                  {item.material}
                </td>

                <td className="px-5 py-4 text-xs">
                  {item.weight}
                </td>

                <td className="px-5 py-4">

                  <RiskBadge
                    risk={item.risk}
                  />

                </td>

                <td className="px-5 py-4">

                  <span
                    className="
                      rounded-full
                      bg-zinc-100
                      px-2.5
                      py-1
                      text-[9px]
                      font-semibold
                      text-zinc-600
                      dark:bg-[#17231c]
                      dark:text-[#a8bcae]
                    "
                  >
                    {item.status}
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

function RiskBadge({ risk }) {
  const styles = {
    Low: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400",
    Medium:
      "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400",
    High: "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400",
  };

  return (
    <span
      className={`
        rounded-full
        px-2.5
        py-1
        text-[9px]
        font-semibold
        ${styles[risk]}
      `}
    >
      {risk}
    </span>
  );
}