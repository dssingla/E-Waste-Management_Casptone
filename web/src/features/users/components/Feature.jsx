import React from "react";
const Feature = ({ icon: Icon, title, text }) => {
  return (
    <div
      className="
        rounded-2xl border border-zinc-200 bg-zinc-50
        p-4 dark:border-[#203027] dark:bg-[#0d1a13]
      "
    >
      <div
        className="
          mb-3 grid h-8 w-8 place-items-center rounded-lg bg-white
          text-emerald-600 shadow-sm dark:bg-[#15231b] dark:text-emerald-400
        "
      >
        <Icon size={15} />
      </div>
      <p className="text-[10px] font-semibold">{title}</p>
      <p className="mt-1 text-[9px] leading-4 text-zinc-500 dark:text-[#65736b]">
        {text}
      </p>
    </div>
  );
};

export default Feature;
