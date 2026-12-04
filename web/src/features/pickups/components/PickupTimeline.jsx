import {
  CheckCircle2,
} from "lucide-react";

import {
  getTimelineSteps,
} from "../presenters/pickup.presenter";


export default function PickupTimeline({
  status,
}) {
  const steps =
    getTimelineSteps(status);

  return (
    <div
      className="
        rounded-xl
        border
        border-zinc-200
        bg-zinc-50
        p-4
        dark:border-[#203027]
        dark:bg-[#0e1b14]
      "
    >
      <div
        className="
          flex
          items-start
          justify-between
        "
      >
        {steps.map(
          (step, index) => (
            <div
              key={step.label}
              className="
                flex
                flex-1
                flex-col
                items-center
                text-center
              "
            >
              <div
                className="
                  flex
                  w-full
                  items-center
                "
              >
                {index > 0 && (
                  <div
                    className={`
                      h-px
                      flex-1
                      ${
                        step.complete
                          ? "bg-emerald-500"
                          : "bg-zinc-200 dark:bg-[#2a3a30]"
                      }
                    `}
                  />
                )}

                <div
                  className={`
                    grid
                    h-7
                    w-7
                    shrink-0
                    place-items-center
                    rounded-full
                    border
                    ${
                      step.complete
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-zinc-300 bg-white text-zinc-400 dark:border-[#304238] dark:bg-[#15231b]"
                    }
                  `}
                >
                  {step.complete ? (
                    <CheckCircle2
                      size={13}
                    />
                  ) : (
                    <span className="text-[9px]">
                      {index + 1}
                    </span>
                  )}
                </div>

                {index <
                  steps.length - 1 && (
                  <div
                    className={`
                      h-px
                      flex-1
                      ${
                        steps[index + 1]
                          .complete
                          ? "bg-emerald-500"
                          : "bg-zinc-200 dark:bg-[#2a3a30]"
                      }
                    `}
                  />
                )}
              </div>

              <p
                className="
                  mt-2
                  text-[8px]
                  font-medium
                  text-zinc-500
                  dark:text-[#718078]
                "
              >
                {step.label}
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}