const bars = [
  ["Mon", 38],
  ["Tue", 54],
  ["Wed", 44],
  ["Thu", 72],
  ["Fri", 61],
  ["Sat", 88],
  ["Sun", 76],
];

export default function CollectionChart() {

  return (
    <div className="mt-5">

      <div
        className="
          relative
          h-64
          overflow-hidden
          rounded-xl
          border
          border-[#1c2a22]
          bg-[#09110d]
          px-5
          pb-7
          pt-5
        "
      >

        {/* Grid lines */}

        <div
          className="
            pointer-events-none
            absolute
            inset-x-5
            bottom-7
            top-5
            flex
            flex-col
            justify-between
          "
        >

          {[0, 1, 2, 3].map(
            (line) => (
              <div
                key={line}
                className="
                  border-t
                  border-[#16231c]
                "
              />
            )
          )}

        </div>

        {/* Bars */}

        <div
          className="
            relative
            flex
            h-full
            items-end
            justify-around
            gap-2
          "
        >

          {bars.map(
            ([day, height], index) => (

              <div
                key={day}
                className="
                  flex
                  h-full
                  w-full
                  flex-col
                  items-center
                  justify-end
                  gap-2
                "
              >

                <div
                  className="
                    flex
                    h-full
                    w-full
                    items-end
                    justify-center
                  "
                >

                  <div
                    className={[
                      "w-5 rounded-t-md transition-all sm:w-7",

                      index === 5
                        ? "bg-[#b7c9bc]"
                        : "bg-[#42584b]",
                    ].join(" ")}
                    style={{
                      height: `${height}%`,
                    }}
                  />

                </div>

                <span
                  className="
                    text-[9px]
                    text-[#56645c]
                  "
                >
                  {day}
                </span>

              </div>

            )
          )}

        </div>

      </div>

      <div
        className="
          mt-4
          flex
          items-center
          justify-between
          text-[10px]
          text-[#59675f]
        "
      >

        <span>
          Collected volume
        </span>

        <span
          className="
            text-[#93a39a]
          "
        >
          1,842 kg total
        </span>

      </div>

    </div>
  );
}