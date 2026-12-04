import {
  ChevronRight,
  History,
} from "lucide-react";

export default function AnalysisHistory({
  history,
}) {
  return (
    <div
      className="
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
          flex
          items-center
          gap-2
          border-b
          border-zinc-200
          p-5
          dark:border-[#203027]
        "
      >

        <History size={16} />

        <div>

          <p className="text-sm font-semibold">
            Recent Analyses
          </p>

          <p
            className="
              mt-1
              text-[10px]
              text-zinc-500
              dark:text-[#65736b]
            "
          >
            Previous AI classification results
          </p>

        </div>

      </div>

      <div>

        {history.length === 0 ? (

          <div
            className="
              p-8
              text-center
              text-xs
              text-zinc-500
              dark:text-[#65736b]
            "
          >
            No analyses yet.
          </div>

        ) : (

          history.map((item) => (

            <div
              key={item.id}
              className="
                flex
                items-center
                gap-4
                border-b
                border-zinc-100
                p-4
                last:border-0
                dark:border-[#18251e]
              "
            >

              <div
                className="
                  h-12
                  w-12
                  overflow-hidden
                  rounded-xl
                  bg-zinc-100
                  dark:bg-[#142119]
                "
              >

                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.category}
                    className="
                      h-full
                      w-full
                      object-cover
                    "
                  />
                )}

              </div>

              <div className="min-w-0 flex-1">

                <p className="text-xs font-semibold">
                  {item.category}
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
                  {item.material}
                </p>

              </div>

              <div className="text-right">

                <p className="text-xs font-semibold">
                  {item.confidence.toFixed(1)}%
                </p>

                <p
                  className="
                    mt-1
                    text-[9px]
                    text-zinc-400
                  "
                >
                  confidence
                </p>

              </div>

              <ChevronRight
                size={15}
                className="
                  text-zinc-400
                  dark:text-[#526158]
                "
              />

            </div>

          ))

        )}

      </div>

    </div>
  );
}