import {Bell, Search} from "lucide-react";
export default function Topbar() {
  return (
    <header
      className="
        sticky top-0 z-30 border-b border-[#1b2922]
        bg-[#07100c]/90 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8 xl:px-10
      "
    >

      <div className="flex items-center justify-between gap-4">
        <div className="pl-14 lg:pl-0">
          <p
            className="text-[9px] font-bold tracking-[0.18em] text-[#64736a]"
          >
            SMART WASTE OPERATIONS
          </p>

          <h1
            className="
              mt-1 text-xl font-semibold tracking-tight
              text-[#edf3ef] sm:text-2xl
            "
          >
            Dashboard
          </h1>

        </div>

        <div className="flex items-center gap-2">

          <label
            className="
              hidden h-9 w-56 items-center gap-2
              rounded-xl border border-[#223129]
              bg-[#0c1511] px-3 text-[#5e6d64] md:flex
            "
          >

            <Search size={15} />

            <input
              className=" w-full bg-transparent text-[11px] text-[#dce6df]
                outline-none placeholder:text-[#526158]
              "
              placeholder="Search platform..."
            />

          </label>
          <button
            className="
              relative grid h-9 w-9 place-items-center
              rounded-xl border border-[#223129]
              bg-[#0c1511] text-[#78867d] hover:text-white
            "
          >

            <Bell size={16} />
            <span
              className="
                absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#b7c9bc]
              "
            />

          </button>
          <span
            className="
              hidden rounded-full border
              border-[#2b3a31] px-2.5 py-1.5 text-[9px] font-bold
              tracking-[0.12em] text-[#93a299] sm:block
            "
          >
            ADMIN
          </span>
        </div>
      </div>
    </header>
  );
}