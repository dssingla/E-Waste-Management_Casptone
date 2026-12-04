export default function RecyclerStatCard({
  label,
  value,
  suffix,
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

      <div className="mt-3 flex items-end gap-1">

        <span
          className="
            text-3xl
            font-semibold
          "
        >
          {value}
        </span>

        {suffix && (
          <span
            className="
              mb-1
              text-xs
              text-zinc-500
              dark:text-[#718078]
            "
          >
            {suffix}
          </span>
        )}

      </div>

    </div>
  );
}