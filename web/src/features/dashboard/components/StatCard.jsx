export default function StatCard({
  label,
  value,
  unit,
  trend,
  trendType,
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
      <p
        className="
          text-[10px]
          font-semibold
          uppercase
          tracking-[0.14em]
          text-zinc-500
          dark:text-[#68776e]
        "
      >
        {label}
      </p>

      <div className="mt-3 flex items-end gap-1">

        <span
          className="
            text-3xl
            font-semibold
            tracking-tight
          "
        >
          {value}
        </span>

        {unit && (
          <span
            className="
              mb-1
              text-xs
              text-zinc-500
              dark:text-[#718078]
            "
          >
            {unit}
          </span>
        )}

      </div>

      <div className="mt-3">

        <span
          className={`
            text-[10px]
            font-semibold
            ${
              trendType === "positive"
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-500"
            }
          `}
        >
          {trend}
        </span>

        <span
          className="
            ml-2
            text-[10px]
            text-zinc-400
            dark:text-[#5f6d65]
          "
        >
          vs previous period
        </span>

      </div>
    </div>
  );
}