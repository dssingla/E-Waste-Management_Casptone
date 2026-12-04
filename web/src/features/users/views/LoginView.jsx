import { useEffect, useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Leaf,
  Lock,
  Mail,
  Recycle,
  ShieldCheck,
  Truck,
  UserRound,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { roleHome } from "../../../components/common/ProtectedRoute";
import Feature from "../components/Feature";
export default function LoginView() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated, user, demoUsers = [] } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user) {
      navigate(roleHome(user.role), {
        replace: true,
      });
    }
  }, [isAuthenticated, user, navigate]);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);

    try {
    
      await new Promise((resolve) => setTimeout(resolve, 350));
      const result = login(cleanEmail, password);
      if (!result?.ok) {
        setError(result?.message || "Invalid email or password.");
        return;
      }

      if (!result.user?.role) {
        setError("User role could not be determined.");
        return;
      }

      const destination = roleHome(result.user.role);
      navigate(destination, {replace: true});
    } catch (loginError) {
      console.error("Login error:", loginError);
      setError("Something went wrong while signing in. Please try again.");
    } finally {
      setLoading(false);
    }
  }


  function fillDemoAccount(demoEmail, demoPassword) {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError("");
  }

  function getRoleIcon(role) {
    switch (role?.toUpperCase()) {
      case "ADMIN":
        return ShieldCheck;

      case "RECYCLER":
        return Recycle;

      case "COLLECTOR":
        return Truck;

      case "USER":
      default:
        return UserRound;
    }
  }


  function getRoleLabel(role) {
    switch (role?.toUpperCase()) {
      case "ADMIN":
        return "Administrator";

      case "RECYCLER":
        return "Recycler";

      case "COLLECTOR":
        return "Collector";

      case "USER":
        return "User";

      default:
        return role || "Account";
    }
  }

  return (
    <main
      className="
        min-h-screen
        bg-zinc-50
        text-zinc-900
        transition-colors
        dark:bg-[#06100b]
        dark:text-[#e4eee8]
      "
    >
      <div
        className="
          grid
          min-h-screen
          lg:grid-cols-[1.05fr_0.95fr]
        "
      >

        <section
          className="
            relative
            hidden
            overflow-hidden
            border-r
            border-zinc-200
            bg-white
            lg:flex
            dark:border-[#1b2a21]
            dark:bg-[#09130e]
          "
        >

          <div
            className="
              pointer-events-none
              absolute
              -left-40
              -top-40
              h-[500px]
              w-[500px]
              rounded-full
              bg-emerald-100/60
              blur-3xl
              dark:bg-emerald-950/20
            "
          />

          <div
            className="
              pointer-events-none
              absolute
              -bottom-40
              -right-40
              h-[500px]
              w-[500px]
              rounded-full
              bg-green-100/60
              blur-3xl
              dark:bg-green-950/20
            "
          />

          <div
            className="
              relative
              z-10
              flex
              w-full
              flex-col
              justify-between
              p-12
              xl:p-16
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
                  h-11
                  w-11
                  place-items-center
                  rounded-2xl
                  bg-zinc-900
                  text-white
                  dark:bg-[#d8e3db]
                  dark:text-[#09110d]
                "
              >
                <Recycle size={21} />
              </div>

              <div>
                <p
                  className="
                    text-sm
                    font-bold
                    tracking-tight
                  "
                >
                  EcoCycle
                </p>

                <p
                  className="
                    text-[9px]
                    font-semibold
                    uppercase
                    tracking-[0.16em]
                    text-zinc-500
                    dark:text-[#718078]
                  "
                >
                  Smart E-Waste Management
                </p>
              </div>
            </div>


            <div
              className="
                max-w-xl
              "
            >
              <div
                className="
                  mb-6
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-emerald-200
                  bg-emerald-50
                  px-3
                  py-1.5
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.14em]
                  text-emerald-700
                  dark:border-emerald-900/50
                  dark:bg-emerald-950/30
                  dark:text-emerald-400
                "
              >
                <Leaf size={12} />
                Sustainable Technology
              </div>

              <h1
                className="
                  text-5xl
                  font-semibold
                  leading-[1.05]
                  tracking-[-0.04em]
                  xl:text-6xl
                "
              >
                Turn electronic waste into
                <span
                  className="
                    block
                    text-emerald-600
                    dark:text-emerald-400
                  "
                >
                  environmental impact.
                </span>
              </h1>

              <p
                className="
                  mt-6
                  max-w-lg
                  text-sm
                  leading-6
                  text-zinc-500
                  dark:text-[#7c8b82]
                "
              >
                EcoCycle connects users, collectors and recyclers through an
                intelligent e-waste management platform powered by AI, IoT and
                sustainable logistics.
              </p>


              <div
                className="
                  mt-10
                  grid
                  grid-cols-2
                  gap-3
                "
              >
                <Feature icon={Recycle} title="Smart Recycling"
                  text="AI-assisted e-waste identification"
                />

                <Feature icon={Truck} title="Easy Collection"
                  text="Schedule convenient pickups"
                />

                <Feature icon={ShieldCheck} title="Safe Disposal"
                  text="Hazard-aware processing"
                />

                <Feature icon={Leaf} title="Eco Rewards"
                  text="Earn points for recycling"
                />
              </div>
            </div>

            <div
              className="
                flex
                items-center
                gap-2
                text-[9px]
                font-semibold
                uppercase
                tracking-[0.12em]
                text-zinc-400
                dark:text-[#56645c]
              "
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/>
              Building a circular electronics economy
            </div>
          </div>
        </section>

        <section
          className="
            flex
            min-h-screen
            items-center
            justify-center
            px-5
            py-10
            sm:px-8
          "
        >
          <div className="w-full max-w-md">
            <div className=" mb-10 flex items-center justify-center gap-3 lg:hidden">
              <div
                className="
                  grid
                  h-10
                  w-10
                  place-items-center
                  rounded-xl
                  bg-zinc-900
                  text-white
                  dark:bg-[#d8e3db]
                  dark:text-[#09110d]
                "
              >
                <Recycle size={19} />
              </div>

              <div>
                <p className="text-sm font-bold">EcoCycle</p>

                <p
                  className="
                    text-[8px]
                    font-semibold
                    uppercase
                    tracking-[0.14em]
                    text-zinc-500
                    dark:text-[#718078]
                  "
                >
                  Smart E-Waste
                </p>
              </div>
            </div>

            <div className="mb-8">
              <p
                className="
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.18em]
                  text-emerald-600
                  dark:text-emerald-400
                "
              >
                Welcome back
              </p>

              <h2
                className="
                  mt-2
                  text-3xl
                  font-semibold
                  tracking-tight
                "
              >
                Sign in to EcoCycle
              </h2>

              <p
                className="
                  mt-2
                  text-xs
                  leading-5
                  text-zinc-500
                  dark:text-[#718078]
                "
              >
                Access your e-waste management dashboard.
              </p>
            </div>

            {/* LOGIN CARD */}

            <div
              className="
                rounded-3xl
                border
                border-zinc-200
                bg-white
                p-6
                shadow-sm
                sm:p-8
                dark:border-[#203027]
                dark:bg-[#0b1711]
              "
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div role="alert"
                    className="
                      rounded-xl border border-red-200
                      bg-red-50 px-4 py-3 text-xs
                      font-medium text-red-700 dark:border-red-900/50
                      dark:bg-red-950/20 dark:text-red-400
                    "
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="email"
                    className="
                      mb-2
                      block
                      text-[10px]
                      font-bold
                      uppercase
                      tracking-[0.12em]
                      text-zinc-600
                      dark:text-[#89978f]
                    "
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={16}
                      className="
                        absolute
                        left-3.5
                        top-1/2
                        -translate-y-1/2
                        text-zinc-400
                        dark:text-[#596860]
                      "
                    />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);

                        setError("");
                      }}
                      placeholder="you@example.com"
                      autoComplete="email"
                      disabled={loading}
                      className="
                        h-11
                        w-full
                        rounded-xl
                        border
                        border-zinc-200
                        bg-zinc-50
                        pl-10
                        pr-4
                        text-xs
                        outline-none
                        transition
                        placeholder:text-zinc-400
                        focus:border-emerald-500
                        focus:ring-2
                        focus:ring-emerald-500/10
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                        dark:border-[#24342a]
                        dark:bg-[#0e1b14]
                        dark:placeholder:text-[#526057]
                      "
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="
                        text-[10px]
                        font-bold
                        uppercase
                        tracking-[0.12em]
                        text-zinc-600
                        dark:text-[#89978f]
                      "
                    >
                      Password
                    </label>

                    <button
                      type="button"
                      disabled={loading}
                      onClick={() =>
                        setError("Password recovery will be connected to the backend.")
                      }
                      className="
                        text-[10px]
                        font-semibold
                        text-emerald-600
                        hover:text-emerald-700
                        disabled:opacity-50
                        dark:text-emerald-400
                      "
                    >
                      Forgot password?
                    </button>
                  </div>

                  <div className="relative">
                    <Lock size={16}
                      className="
                        absolute
                        left-3.5
                        top-1/2
                        -translate-y-1/2
                        text-zinc-400
                        dark:text-[#596860]
                      "
                    />

                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value);
                        setError("");
                      }}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      disabled={loading}
                      className="
                        h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50
                        pl-10 pr-11 text-xs outline-none transition
                        placeholder:text-zinc-400 focus:border-emerald-500
                        focus:ring-2 focus:ring-emerald-500/10
                        disabled:cursor-not-allowed disabled:opacity-60
                        dark:border-[#24342a] dark:bg-[#0e1b14] dark:placeholder:text-[#526057]
                      "
                    />

                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => setShowPassword((current) => !current)}
                      className="
                        absolute
                        right-3
                        top-1/2
                        -translate-y-1/2
                        text-zinc-400
                        hover:text-zinc-700
                        disabled:opacity-50
                        dark:text-[#596860]
                        dark:hover:text-[#b9c9c0]
                      "
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    disabled={loading}
                    className="
                      h-3.5
                      w-3.5
                      rounded
                      border-zinc-300
                      accent-emerald-600
                    "
                  />

                  <span
                    className="
                      text-[10px]
                      text-zinc-500
                      dark:text-[#718078]
                    "
                  >
                    Keep me signed in
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="
                    flex h-11 w-full items-center
                    justify-center gap-2 rounded-xl bg-zinc-900 text-xs
                    font-semibold text-white transition
                    hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60
                    dark:bg-[#d8e3db] dark:text-[#09110d] dark:hover:bg-white
                  "
                >
                  {loading ? (
                    <>
                      <span
                        className="
                          h-4
                          w-4
                          animate-spin
                          rounded-full
                          border-2
                          border-white/30
                          border-t-white
                          dark:border-black/20
                          dark:border-t-black
                        "
                      />
                      Signing in...
                    </>
                  ) : (
                    <>
                      Sign in
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </form>

              {demoUsers.length > 0 && (
                <div
                  className="
                    mt-7
                    border-t
                    border-zinc-100
                    pt-6
                    dark:border-[#1c2a22]
                  "
                >
                  <div
                    className="
                      mb-3
                      flex
                      items-center
                      justify-between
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
                      Demo accounts
                    </p>

                    <span
                      className="
                        text-[9px]
                        text-zinc-400
                        dark:text-[#526057]
                      "
                    >
                      Development only
                    </span>
                  </div>

                  <div className="space-y-2">
                    {demoUsers.map((demoUser) => {
                      const Icon = getRoleIcon(demoUser.role);

                      return (
                        <DemoAccount
                          key={demoUser.id || demoUser.email}
                          icon={Icon}
                          role={getRoleLabel(demoUser.role)}
                          email={demoUser.email}
                          onClick={() =>
                            fillDemoAccount(demoUser.email, demoUser.password)
                          }
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <p className=" mt-6text-center text-[9px] leading-5 text-zinc-400
                dark:text-[#526057]">  EcoCycle · Smart E-Waste Management Platform </p>
          </div>
        </section>
      </div>
    </main>
  );
}


function DemoAccount({ icon: Icon, role, email, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        group
        flex
        w-full
        items-center
        gap-3
        rounded-xl
        border
        border-zinc-200
        bg-zinc-50
        px-3
        py-2.5
        text-left
        transition
        hover:border-emerald-300
        hover:bg-emerald-50
        dark:border-[#24342a]
        dark:bg-[#0e1b14]
        dark:hover:border-emerald-900
        dark:hover:bg-emerald-950/20
      "
    >
      <div
        className="
          grid
          h-8
          w-8
          shrink-0
          place-items-center
          rounded-lg
          bg-white
          text-zinc-500
          shadow-sm
          dark:bg-[#15231b]
          dark:text-[#9caf9f]
        "
      >
        <Icon size={14} />
      </div>

      <div className=" min-w-0 flex-1">
        <p className="text-[10px]  font-semibold ">
          {role}
        </p>

        <p
          className="
            truncate
            text-[9px]
            text-zinc-500
            dark:text-[#65736b]
          "
        >
          {email}
        </p>
      </div>

      <ArrowRight
        size={13}
        className="
          text-zinc-400
          transition
          group-hover:translate-x-0.5
          group-hover:text-emerald-600
          dark:text-[#526057]
        "
      />
    </button>
  );
}
