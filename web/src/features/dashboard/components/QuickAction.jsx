import { ArrowUpRight } from "lucide-react";

export default function QuickAction({
  icon: Icon,
  title,
  description,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        group
        flex
        w-full
        items-center
        gap-4
        rounded-2xl
        border
        border-zinc-200
        bg-white
        p-4
        text-left
        transition
        hover:-translate-y-0.5
        hover:border-zinc-400
        dark:border-[#203027]
        dark:bg-[#0c1611]
        dark:hover:border-[#3a4d41]
      "
    >
      <div
        className="
          grid
          h-10
          w-10
          shrink-0
          place-items-center
          rounded-xl
          bg-zinc-100
          text-zinc-600
          dark:bg-[#142119]
          dark:text-[#a8bcae]
        "
      >
        <Icon size={18} />
      </div>

      <div className="min-w-0 flex-1">

        <p className="text-xs font-semibold">
          {title}
        </p>

        <p
          className="
            mt-1
            truncate
            text-[10px]
            text-zinc-500
            dark:text-[#65736b]
          "
        >
          {description}
        </p>

      </div>

      <ArrowUpRight
        size={16}
        className="
          text-zinc-400
          transition
          group-hover:-translate-y-0.5
          group-hover:translate-x-0.5
        "
      />
    </button>
  );
}