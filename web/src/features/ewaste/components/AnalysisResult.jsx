import {
  AlertTriangle,
  CheckCircle2,
  IndianRupee,
  Layers3,
  ShieldAlert,
  Target,
} from "lucide-react";

import {
  getRiskStyle,
} from "../presenters/EWastePresenter";

export default function AnalysisResult({
  result,
}) {
  if (!result) {
    return (
      <div
        className="
          grid
          min-h-[320px]
          place-items-center
          rounded-2xl
          border
          border-zinc-200
          bg-white
          p-8
          text-center
          dark:border-[#203027]
          dark:bg-[#0c1611]
        "
      >

        <div>

          <div
            className="
              mx-auto
              grid
              h-12
              w-12
              place-items-center
              rounded-xl
              bg-zinc-100
              text-zinc-400
              dark:bg-[#142119]
              dark:text-[#68776e]
            "
          >
            <Target size={21} />
          </div>

          <p
            className="
              mt-4
              text-sm
              font-semibold
            "
          >
            Awaiting AI analysis
          </p>

          <p
            className="
              mt-2
              max-w-xs
              text-xs
              leading-5
              text-zinc-500
              dark:text-[#65736b]
            "
          >
            Upload an image and run the
            AI classifier to see the
            detected e-waste information.
          </p>

        </div>

      </div>
    );
  }

  const risk =
    getRiskStyle(
      result.riskLevel
    );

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

      {/* Result header */}

      <div
        className="
          border-b
          border-zinc-200
          p-5
          dark:border-[#203027]
        "
      >

        <div
          className="
            flex
            items-start
            justify-between
            gap-4
          "
        >

          <div>

            <div
              className="
                flex
                items-center
                gap-2
              "
            >

              <CheckCircle2
                size={17}
                className="
                  text-emerald-600
                  dark:text-emerald-400
                "
              />

              <span
                className="
                  text-[9px]
                  font-bold
                  tracking-[0.16em]
                  text-zinc-500
                  dark:text-[#718078]
                "
              >
                ANALYSIS COMPLETE
              </span>

            </div>

            <h3
              className="
                mt-3
                text-2xl
                font-semibold
              "
            >
              {result.category}
            </h3>

          </div>

          <span
            className={`
              rounded-full
              px-3
              py-1.5
              text-[9px]
              font-semibold
              ${risk.className}
            `}
          >
            {risk.label}
          </span>

        </div>

      </div>

      {/* Confidence */}

      <div className="p-5">

        <div
          className="
            flex
            items-center
            justify-between
          "
        >

          <div>

            <p
              className="
                text-[9px]
                font-bold
                uppercase
                tracking-[0.14em]
                text-zinc-500
                dark:text-[#65736b]
              "
            >
              AI Confidence
            </p>

            <p
              className="
                mt-1
                text-2xl
                font-semibold
              "
            >
              {result.confidence.toFixed(1)}%
            </p>

          </div>

          <div
            className="
              grid
              h-11
              w-11
              place-items-center
              rounded-xl
              bg-zinc-100
              text-zinc-600
              dark:bg-[#142119]
              dark:text-[#a8bcae]
            "
          >
            <Target size={19} />
          </div>

        </div>

        <div
          className="
            mt-3
            h-2
            overflow-hidden
            rounded-full
            bg-zinc-100
            dark:bg-[#1b2922]
          "
        >

          <div
            className="
              h-full
              rounded-full
              bg-zinc-800
              transition-all
              dark:bg-[#b6c9bc]
            "
            style={{
              width: `${Math.min(
                result.confidence,
                100
              )}%`,
            }}
          />

        </div>

      </div>

      {/* Information grid */}

      <div
        className="
          grid
          gap-px
          border-t
          border-zinc-200
          bg-zinc-200
          sm:grid-cols-2
          dark:border-[#203027]
          dark:bg-[#203027]
        "
      >

        <InfoCard
          icon={Layers3}
          label="Material"
          value={result.material}
        />

        <InfoCard
          icon={ShieldAlert}
          label="Risk Level"
          value={result.riskLevel}
        />

        <InfoCard
          icon={IndianRupee}
          label="Estimated Recovery Value"
          value={`₹${result.estimatedValue.toLocaleString("en-IN")}`}
        />

        <InfoCard
          icon={AlertTriangle}
          label="Processing Status"
          value={result.status}
        />

      </div>

    </div>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div
      className="
        bg-white
        p-4
        dark:bg-[#0c1611]
      "
    >

      <div
        className="
          flex
          items-center
          gap-2
        "
      >

        <Icon
          size={14}
          className="
            text-zinc-400
            dark:text-[#718078]
          "
        />

        <p
          className="
            text-[9px]
            font-bold
            uppercase
            tracking-wider
            text-zinc-500
            dark:text-[#65736b]
          "
        >
          {label}
        </p>

      </div>

      <p
        className="
          mt-2
          text-xs
          font-semibold
        "
      >
        {value}
      </p>

    </div>
  );
}