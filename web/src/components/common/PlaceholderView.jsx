import {ArrowUpRight, Construction,} from "lucide-react";

export default function PlaceholderView({title, eyebrow, description}) {
  return (
    <section className="mx-auto max-w-[1500px] pt-4">
      <div
        className="overflow-hidden rounded-2xl border border-[#203027] bg-[#0c1611]"
      >
        <div className=" border-b border-[#1e2b24] px-6 py-7 sm:px-8">
          <p className="text-[9px] font-bold tracking-[0.18em] text-[#65756b]">
            {eyebrow}
          </p>

          <div className="mt-2 flex items-start justify-between gap-5">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#e9f0eb]">
                {title}
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#708078]">
                {description}
              </p>

            </div>
            <Construction className="hidden text-[#64786b] sm:block" size={22}/>
          </div>
        </div>

        <div className="grid min-h-[280px] place-items-center p-8">
          <div className="max-w-md text-center">
            <div
              className="
                mx-auto grid h-12 w-12
                place-items-center rounded-2xl border
                border-[#2a3b31] bg-[#142019] text-[#9aafa0]
              "
            >
              <ArrowUpRight size={20} />
            </div>

            <p className="mt-4 text-sm font-semibold text-[#d8e2dc]">
              Module foundation ready
            </p>

            <p className="mt-2 text-xs leading-5 text-[#65736b]">
              This route is intentionally separated from the dashboard
              so its business logic can be developed as an independent feature.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}