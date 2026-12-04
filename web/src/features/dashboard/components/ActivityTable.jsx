const statusStyles = {
  Collected:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400",

  Processing:
    "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400",

  "Pending Pickup":
    "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400",
};

export default function ActivityTable({
  activities,
}) {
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

      <div
        className="
          overflow-x-auto
        "
      >

        <table className="w-full min-w-[700px]">

          <thead>

            <tr
              className="
                border-b
                border-zinc-200
                dark:border-[#203027]
              "
            >

              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                ID
              </th>

              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                Item
              </th>

              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                Category
              </th>

              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                Location
              </th>

              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                Status
              </th>

              <th className="px-5 py-3 text-left text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                Date
              </th>

            </tr>

          </thead>

          <tbody>

            {activities.map((activity) => (

              <tr
                key={activity.id}
                className="
                  border-b
                  border-zinc-100
                  last:border-0
                  dark:border-[#18251e]
                "
              >

                <td className="px-5 py-4 text-xs font-semibold">
                  {activity.id}
                </td>

                <td className="px-5 py-4 text-xs">
                  {activity.item}
                </td>

                <td className="px-5 py-4 text-xs text-zinc-500 dark:text-[#718078]">
                  {activity.category}
                </td>

                <td className="px-5 py-4 text-xs text-zinc-500 dark:text-[#718078]">
                  {activity.location}
                </td>

                <td className="px-5 py-4">

                  <span
                    className={`
                      rounded-full
                      px-2.5
                      py-1
                      text-[9px]
                      font-semibold
                      ${statusStyles[activity.status]}
                    `}
                  >
                    {activity.status}
                  </span>

                </td>

                <td className="px-5 py-4 text-xs text-zinc-500 dark:text-[#718078]">
                  {activity.date}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}