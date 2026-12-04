import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Leaf,
  MapPin,
  Recycle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import ImpactStat from "../components/ImpactStat";
import ProcessStep from "../components/ProcessStep";
import FeatureCard from "../components/FeatureCard";
import SectionHeading from "../components/SectionHeading";
import Footer from "../components/Footer";

export default function LandingView() {
  return (
    <div
      className="
        min-h-screen
        overflow-x-hidden
        bg-zinc-50
        text-zinc-900
        dark:bg-[#07100c]
        dark:text-[#e7eee9]
      "
    >
      <Navbar />

      <main>
        <section className="relative overflow-hidden">
          <div
            className="
              pointer-events-none
              absolute
              -right-40
              -top-40
              h-[500px]
              w-[500px]
              rounded-full
              border
              border-emerald-700/10
              dark:border-emerald-300/10
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -left-48
              top-72
              h-[450px]
              w-[450px]
              rounded-full
              border
              border-emerald-700/10
              dark:border-emerald-300/10
            "
          />


          <div
            className="
              relative
              mx-auto
              grid
              min-h-[calc(100vh-64px)]
              max-w-7xl
              items-center
              gap-14
              px-5
              py-16
              sm:px-8
              lg:grid-cols-[1.05fr_0.95fr]
              lg:px-10
              lg:py-20
            "
          >

            <div>

              <div
                className="
                  mb-6
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-zinc-200
                  bg-white
                  px-3
                  py-1.5
                  dark:border-[#26352d]
                  dark:bg-[#0c1511]
                "
              >
                <Sparkles
                  size={13}
                  className="
                    text-emerald-700
                    dark:text-[#9bb4a3]
                  "
                />

                <span
                  className="
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[0.15em]
                    text-zinc-600
                    dark:text-[#91a99a]
                  "
                >
                  AI-Powered E-Waste Management
                </span>
              </div>


              <h1
                className="
                  max-w-3xl
                  text-4xl
                  font-bold
                  leading-[1.08]
                  tracking-tight
                  sm:text-5xl
                  lg:text-6xl
                  xl:text-7xl
                "
              >
                Turn electronic waste into a
                <span
                  className="
                    block
                    text-[#536b5b]
                    dark:text-[#9db6a5]
                  "
                >
                  sustainable future.
                </span>
              </h1>


              <p
                className="
                  mt-6
                  max-w-xl
                  text-sm
                  leading-7
                  text-zinc-600
                  sm:text-base
                  dark:text-[#819087]
                "
              >
                EcoCycle connects people, smart collection, AI-powered e-waste classification, verified
                recyclers, and intelligent pickup management in one sustainable platform.
              </p>

              <div
                className="
                  mt-8
                  flex
                  flex-col
                  gap-3
                  sm:flex-row
                "
              >

                <Link
                  to="/signup"
                  className="
                    inline-flex
                    h-12
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-[#17231d]
                    px-6
                    text-xs
                    font-semibold
                    text-white
                    transition
                    hover:bg-[#24352b]
                    dark:bg-[#d8e5dc]
                    dark:text-[#07100c]
                    dark:hover:bg-white
                  "
                >
                  Start Recycling

                  <ArrowRight size={16} />
                </Link>


                <a
                  href="#how-it-works"
                  className="
                    inline-flex
                    h-12
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border
                    border-zinc-200
                    bg-white
                    px-6
                    text-xs
                    font-semibold
                    transition
                    hover:bg-zinc-100
                    dark:border-[#26352d]
                    dark:bg-[#0c1511]
                    dark:hover:bg-[#121d17]
                  "
                >
                  See How It Works

                  <ChevronRight size={16} />
                </a>

              </div>


              <div
                className="
                  mt-10
                  flex
                  flex-wrap
                  gap-x-7
                  gap-y-3
                "
              >

                {["AI Classification", "Verified Recyclers", "Smart Pickups",].map(
                  (item) => (
                    <div key={item} className="flex items-centergap-2">
                      <CheckCircle2 size={14} className="text-[#617b68] dark:text-[#9db6a5]"/>

                      <span
                        className="
                          text-[10px]
                          font-medium
                          text-zinc-500
                          dark:text-[#718078]
                        "
                      >
                        {item}
                      </span>
                    </div>
                  )
                )}

              </div>

            </div>

            <div
              className="
                relative
                mx-auto
                w-full
                max-w-lg
              "
            >

              <div
                className="
                  relative
                  overflow-hidden
                  rounded-[28px]
                  border
                  border-zinc-200
                  bg-white
                  p-5
                  shadow-2xl
                  shadow-zinc-200/50
                  dark:border-[#26352d]
                  dark:bg-[#0c1511]
                  dark:shadow-black/20
                "
              >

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
                        tracking-[0.18em]
                        text-emerald-700
                        dark:text-[#91a99a]
                      "
                    >
                      AI Analysis
                    </p>

                    <h3 className="mt-1 text-lg font-bold">E-Waste Scanner</h3>
                  </div>

                  <div
                    className="
                      grid
                      h-9
                      w-9
                      place-items-center
                      rounded-xl
                      bg-[#17231d]
                      text-[#a8c2b0]
                    "
                  >
                    <BrainCircuit
                      size={18}
                    />
                  </div>
                </div>

                <div
                  className="
                    relative
                    mt-5
                    flex
                    h-64
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-2xl
                    border
                    border-zinc-200
                    bg-zinc-100
                    dark:border-[#26352d]
                    dark:bg-[#101b15]
                  "
                >

                  <div
                    className="
                      absolute
                      inset-0
                      opacity-30
                      [background-image:linear-gradient(#52675a_1px,transparent_1px),linear-gradient(90deg,#52675a_1px,transparent_1px)]
                      [background-size:32px_32px]
                    "
                  />

                  <div className="relative z-10 w-48">
                    <div
                      className="
                        mx-auto
                        h-28
                        w-44
                        rounded-xl
                        border-4
                        border-[#536b5b]
                        bg-[#17231d]
                        p-2
                        shadow-xl
                      "
                    >

                      <div
                        className="
                          flex
                          h-full
                          items-center
                          justify-center
                          rounded-lg
                          bg-[#26382e]
                        "
                      >
                        <Recycle size={38} className="text-[#a8c2b0]" />
                      </div>

                    </div>

                    <div
                      className="
                        mx-auto
                        h-3
                        w-52
                        rounded-b-xl
                        bg-[#536b5b]
                      "
                    />

                  </div>

                  <div
                    className="
                      absolute
                      left-8
                      right-8
                      top-1/2
                      h-px
                      bg-[#a8c2b0]
                      opacity-80
                      shadow-[0_0_15px_#a8c2b0]
                    "
                  />

                </div>

                <div
                  className="
                    mt-4
                    rounded-xl
                    border
                    border-zinc-200
                    bg-zinc-50
                    p-4
                    dark:border-[#26352d]
                    dark:bg-[#101b15]
                  "
                >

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
                          text-zinc-500
                          dark:text-[#617067]
                        "
                      >
                        Detected item
                      </p>

                      <p
                        className="
                          mt-1
                          text-sm
                          font-bold
                        "
                      >
                        Laptop
                      </p>
                    </div>

                    <div
                      className="
                        text-right
                      "
                    >
                      <p
                        className="
                          text-[9px]
                          text-zinc-500
                          dark:text-[#617067]
                        "
                      >
                        Confidence
                      </p>

                      <p
                        className="
                          mt-1
                          text-sm
                          font-bold
                          text-emerald-700
                          dark:text-[#9db6a5]
                        "
                      >
                        96.8%
                      </p>
                    </div>
                  </div>


                  <div
                    className="
                      mt-3
                      h-1.5
                      overflow-hidden
                      rounded-full
                      bg-zinc-200
                      dark:bg-[#26352d]
                    "
                  >
                    <div
                      className="
                        h-full
                        w-[96.8%]
                        rounded-full
                        bg-[#617b68]
                        dark:bg-[#9db6a5]
                      "
                    />
                  </div>
                </div>
              </div>

              <div
                className="
                  absolute
                  -bottom-7
                  -left-5
                  hidden
                  w-48
                  rounded-2xl
                  border
                  border-zinc-200
                  bg-white
                  p-4
                  shadow-xl
                  sm:block
                  dark:border-[#26352d]
                  dark:bg-[#101b15]
                "
              >

                <div
                  className="
                    flex
                    items-center
                    gap-3
                  "
                >

                  <div
                    className="
                      grid
                      h-9
                      w-9
                      place-items-center
                      rounded-xl
                      bg-[#17231d]
                      text-[#a8c2b0]
                    "
                  >
                    <Truck
                      size={16}
                    />
                  </div>

                  <div>
                    <p
                      className="
                        text-[9px]
                        text-zinc-500
                        dark:text-[#617067]
                      "
                    >
                      Pickup status
                    </p>

                    <p
                      className="
                        mt-0.5
                        text-[11px]
                        font-bold
                      "
                    >
                      Scheduled
                    </p>
                  </div>

                </div>

                <div
                  className="
                    mt-3
                    flex
                    items-center
                    gap-1.5
                    text-[9px]
                    text-zinc-500
                    dark:text-[#718078]
                  "
                >
                  <MapPin size={12} />

                  Chandigarh • Today
                </div>

              </div>

              <div
                className="
                  absolute
                  -right-4
                  -top-5
                  hidden
                  w-44
                  rounded-2xl
                  border
                  border-zinc-200
                  bg-white
                  p-4
                  shadow-xl
                  sm:block
                  dark:border-[#26352d]
                  dark:bg-[#101b15]
                "
              >

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-[9px] text-zinc-500 dark:text-[#617067]">
                      Reward earned
                    </p>

                    <p
                      className="
                        mt-1
                        text-lg
                        font-bold
                      "
                    >
                      +120
                    </p>
                  </div>

                  <div
                    className="
                      grid
                      h-9
                      w-9
                      place-items-center
                      rounded-full
                      bg-[#dce8df]
                      text-[#304238]
                      dark:bg-[#26382e]
                      dark:text-[#a8c2b0]
                    "
                  >
                    <Leaf size={17} />
                  </div>

                </div>

                <p className="mt-2 text-[9px] text-zinc-500 dark:text-[#617067]">
                  For responsibly recycling your old laptop.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section
          id="impact"
          className="
            border-y
            border-zinc-200
            bg-white
            dark:border-[#1e2b24]
            dark:bg-[#0c1511]
          "
        >

          <div
            className="
              mx-auto
              grid
              max-w-7xl
              grid-cols-2
              divide-x
              divide-zinc-200
              px-5
              py-8
              sm:px-8
              lg:grid-cols-4
              lg:px-10
              dark:divide-[#1e2b24]
            "
          >

            <ImpactStat
              value="62M+"
              label="Tonnes of e-waste generated globally"
            />

            <ImpactStat
              value="20%"
              label="Approximately recycled formally"
            />

            <ImpactStat
              value="100%"
              label="Traceable digital pickup records"
            />

            <ImpactStat
              value="AI"
              label="Powered classification & assessment"
            />

          </div>

        </section>
        <section
          id="features"
          className="
            mx-auto
            max-w-7xl
            px-5
            py-20
            sm:px-8
            lg:px-10
          "
        >

          <SectionHeading
            eyebrow="Platform"
            title="Everything needed for smarter e-waste management."
            description="EcoCycle combines AI, smart logistics, environmental assessment, and recycling infrastructure into one connected platform."
          />


          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <FeatureCard
              icon={BrainCircuit}
              title="AI E-Waste Classification"
              description="Identify electronic devices and recyclable components using computer vision and deep-learning models."
            />

            <FeatureCard
              icon={ShieldCheck}
              title="Toxicity Assessment"
              description="Assess potential hazards and identify electronic waste that requires responsible handling."
            />

            <FeatureCard
              icon={Truck}
              title="Smart Pickup Scheduling"
              description="Request, schedule, assign, and track e-waste pickups through a centralized workflow."
            />

            <FeatureCard
              icon={MapPin}
              title="Route Optimization"
              description="Use intelligent routing to reduce unnecessary travel, collection time, and operational cost."
            />

            <FeatureCard
              icon={Users}
              title="Verified Recyclers"
              description="Connect users and collection operations with verified recycling partners."
            />

            <FeatureCard
              icon={Sparkles}
              title="Rewards & Incentives"
              description="Encourage responsible recycling with points and sustainability-focused incentives."
            />

          </div>

        </section>

        <section
          id="how-it-works"
          className="
            border-y
            border-zinc-200
            bg-white
            dark:border-[#1e2b24]
            dark:bg-[#0c1511]
          "
        >

          <div className=" mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">

            <SectionHeading
              eyebrow="How It Works"
              title="From old electronics to responsible recycling."
              description="A simple digital workflow designed to make e-waste disposal convenient and transparent."
            />


            <div className="mt-14 grid gap-8 md:grid-cols-4">

              <ProcessStep
                number="01"
                icon={Smartphone}
                title="Register"
                description="Create an account and register the electronic waste you want to dispose of."
              />

              <ProcessStep
                number="02"
                icon={BrainCircuit}
                title="AI Assessment"
                description="Our platform identifies the device and evaluates its category and potential hazards."
              />

              <ProcessStep
                number="03"
                icon={Truck}
                title="Smart Pickup"
                description="Choose a convenient pickup slot and let the platform coordinate collection."
              />

              <ProcessStep
                number="04"
                icon={Recycle}
                title="Recycle"
                description="The e-waste reaches an appropriate recycling channel and your reward is recorded."
              />

            </div>

          </div>

        </section>

        <section
          id="about"
          className="
            mx-auto
            max-w-7xl
            px-5
            py-20
            sm:px-8
            lg:px-10
          "
        >

          <div
            className="
              relative
              overflow-hidden
              rounded-[28px]
              bg-[#17231d]
              px-6
              py-14
              text-center
              sm:px-10
              lg:px-20
            "
          >

            <div
              className="
                pointer-events-none
                absolute
                -right-20
                -top-20
                h-60
                w-60
                rounded-full
                border
                border-white/10
              "
            />

            <div
              className="
                pointer-events-none
                absolute
                -bottom-32
                -left-20
                h-72
                w-72
                rounded-full
                border
                border-white/10
              "
            />


            <div className="relative mx-auto max-w-2xl">
              <p
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.2em]
                  text-[#9db6a5]
                "
              >
                Start Today
              </p>

              <h2
                className="
                  mt-3
                  text-3xl
                  font-bold
                  tracking-tight
                  text-white
                  sm:text-4xl
                "
              >
                Your old electronics can create a better tomorrow.
              </h2>

              <p
                className="
                  mx-auto
                  mt-4
                  max-w-xl
                  text-sm
                  leading-7
                  text-[#9aaba0]
                "
              >
                Join the EcoCycle platform and make e-waste collection, recycling,
                and responsible disposal easier.
              </p>


              <div
                className="
                  mt-8
                  flex
                  flex-col
                  justify-center
                  gap-3
                  sm:flex-row
                "
              >

                <Link
                  to="/signup"
                  className="
                    inline-flex
                    h-11
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-[#d8e5dc]
                    px-6
                    text-xs
                    font-semibold
                    text-[#07100c]
                    transition
                    hover:bg-white
                  "
                >
                  Create Free Account

                  <ArrowRight
                    size={15}
                  />
                </Link>


                <Link
                  to="/login"
                  className="
                    inline-flex
                    h-11
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-[#42574a]
                    px-6
                    text-xs
                    font-semibold
                    text-[#d8e5dc]
                    transition
                    hover:bg-[#203128]
                  "
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
