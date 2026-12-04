import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Recycle,
  User,
  Users,
  Building2,
  Loader2,
} from "lucide-react";


export default function SignupView() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    userType: "USER",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const {name,value,} = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (
      !form.name.trim() || !form.email.trim() ||
      !form.password || !form.confirmPassword || !form.userType
    ) {
      setError( "Please fill in all required fields.");
      return;
    }
    if (form.name.trim().length < 2) {
      setError("Name must contain at least 2 characters.");
      return;
    }
    const emailRegex =/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!["USER", "RECYCLER"].includes(form.userType)) {
      setError("Invalid account type selected.");
      return;
    }
    try {
      setLoading(true);
      const response =
        await fetch(
          "http://localhost:5000/api/auth/register",
          {
            method: "POST",
            headers: {"Content-Type":"application/json",},
            credentials: "include",
            body: JSON.stringify({
              name:
                form.name.trim(),
              email:
                form.email.trim().toLowerCase(),
              password:
                form.password,
              role:
                form.userType,
            }),
          }
        );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to create account.");
      }
      setSuccess("Account created successfully. Redirecting...");

      setTimeout(() => {
        navigate(
          "/login",
          {
            replace: true,
            state: {message:"Account created successfully. Please sign in.",},
          }
        );
      }, 1000);
    } catch (error) {
      setError(error.message || "Something went wrong while creating your account.");
    } finally {setLoading(false);}
  }

  return (
    <div
      className="
        min-h-screen
        bg-zinc-50
        text-zinc-900
        dark:bg-[#07100c]
        dark:text-[#e7eee9]
      "
    >

      <div
        className="
          grid
          min-h-screen
          lg:grid-cols-[1.05fr_0.95fr]
        "
      >
        <div
          className="
            relative
            hidden
            overflow-hidden
            border-r
            border-zinc-200
            bg-zinc-100
            dark:border-[#1e2b24]
            dark:bg-[#0a130f]
            lg:flex
            lg:flex-col
            lg:justify-between
            lg:p-12
            xl:p-16
          "
        >

          <div
            className="
              pointer-events-none
              absolute
              -right-32
              -top-32
              h-80
              w-80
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
              -bottom-40
              -left-40
              h-96
              w-96
              rounded-full
              border
              border-emerald-700/10
              dark:border-emerald-300/10
            "
          />
          <Link
            to="/"
            className="
              relative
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
                rounded-xl
                border
                border-[#35483c]
                bg-[#142119]
                text-[#a8c2b0]
              "
            >
              <Recycle size={23} />
            </div>

            <div>

              <p
                className="
                  text-sm
                  font-bold
                  tracking-wide
                  text-zinc-900
                  dark:text-[#edf3ef]
                "
              >
                EcoCycle
              </p>

              <p
                className="
                  text-[10px]
                  text-zinc-500
                  dark:text-[#68776e]
                "
              >
                Smart E-Waste Platform
              </p>

            </div>

          </Link>
          <div className=" relative max-w-xl">
            <p
              className="
                mb-4
                text-xs
                font-semibold
                uppercase
                tracking-[0.2em]
                text-emerald-700
                dark:text-[#91a99a]
              "
            >
              Join the EcoCycle Network
            </p>
            <h1
              className="
                text-4xl
                font-bold
                leading-tight
                tracking-tight
                text-zinc-900
                dark:text-[#edf3ef]
                xl:text-5xl
              "
            >
              Build a cleaner future through responsible recycling.
            </h1>

            <p
              className="
                mt-5
                max-w-lg
                text-sm
                leading-7
                text-zinc-600
                dark:text-[#7d8b83]
              "
            >
              Whether you want to recycle your electronics or operate as a recycling
              partner, EcoCycle connects you to a smarter e-waste ecosystem.
            </p>
            <div className=" mt-8 space-y-3 ">
             <RoleBenefit
                icon={User}
                title="Individual User"
                description="Register e-waste and request smart pickups."
              />

              <RoleBenefit
                icon={Building2}
                title="Recycler"
                description="Manage collections and process recyclable materials."
              />

            </div>

          </div>
          <p className="
              relative
              text-[10px]
              text-zinc-500
              dark:text-[#53625a]
            "
          >
            AI-powered • Smart collection • Responsible recycling
          </p>

        </div>
        <div className="
            flex min-h-screen
            items-center justify-center
            px-5 py-10 sm:px-8
          "
        >

          <div className="w-full max-w-md">
            <div className="mb-8 flexitems-center gap-3 lg:hidden">
              <div className="
                  gridh-10 w-10 place-items-center
                  rounded-xl bg-[#142119] text-[#a8c2b0]
                "
              >
                <Recycle size={21} />
              </div>
              <div>
                <p className=" text-sm font-bold">EcoCycle</p>
                <p className="
                    text-[10px]
                    text-zinc-500
                    dark:text-[#68776e]
                  "
                >
                  Smart E-Waste Platform
                </p>

              </div>

            </div>
            <div className=" mb-7">

              <p
                className="
                  mb-2 text-[10px] font-bold uppercase
                  tracking-[0.2em] text-emerald-700 dark:text-[#91a99a]"
              >
                Create Account
              </p>

              <h2 className=" text-2xl font-bold tracking-tight"> Join EcoCycle</h2>
              <p className=" mt-2 text-sm text-zinc-500 dark:text-[#718078]"
              >Choose your account type and create your EcoCycle account.</p>

            </div>
            {error && (
              <div
                className="
                  mb-5 flex items-start gap-3 rounded-xl border border-red-200
                  bg-red-50 px-4 py-3 text-xs text-red-700 dark:border-red-900/40
                  dark:bg-red-950/30 dark:text-red-300"
              >
                <span>{error}</span>
              </div>
            )}
            {success && (
              <div
                className="
                  mb-5 flex items-center gap-3
                  rounded-xl border border-emerald-200
                  bg-emerald-50 px-4 py-3 text-xs
                  text-emerald-700 dark:border-emerald-900/40
                  dark:bg-emerald-950/30 dark:text-emerald-300"
              >

                <CheckCircle2 size={16} />
                {success}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className=" mb-2 block text-xs font-medium" >
                  Full Name
                </label>

                <div className="relative">
                  <User size={17}
                    className="
                      absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400
                      dark:text-[#617067]"
                  />

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    disabled={loading}
                    className="
                      h-11 w-full rounded-xl border
                      border-zinc-200 bg-white
                      pl-10 pr-4 text-sm outline-none transition
                      placeholder:text-zinc-400
                      focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200
                      disabled:cursor-not-allowed disabled:opacity-60
                      dark:border-[#26352d] dark:bg-[#0c1511]
                      dark:placeholder:text-[#53625a]
                      dark:focus:border-[#52675a] dark:focus:ring-[#26352d]
                    "
                  />

                </div>

              </div>
              <div>

                <label
                  htmlFor="email"
                  className="
                    mb-2
                    block
                    text-xs
                    font-medium
                  "
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className=" absolute left-3.5 top-1/2
                      -translate-y-1/2 text-zinc-400 dark:text-[#617067]"
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    disabled={loading}
                    className="
                      h-11 w-full rounded-xl border border-zinc-200
                      bg-white pl-10 pr-4 text-sm
                      outline-none transition
                      placeholder:text-zinc-400 focus:border-zinc-400
                      focus:ring-2 focus:ring-zinc-200
                      disabled:cursor-not-allowed
                      disabled:opacity-60 dark:border-[#26352d]
                      dark:bg-[#0c1511] dark:placeholder:text-[#53625a]
                      dark:focus:border-[#52675a] dark:focus:ring-[#26352d]"
                  />

                </div>
              </div>
              <div>
                <label
                  htmlFor="userType"
                  className="
                    mb-2
                    block
                    text-xs
                    font-medium
                  "
                >
                  Account Type
                </label>

                <div className="relative">
                  <Users
                    size={17}
                    className="
                      pointer-events-none
                      absolute
                      left-3.5
                      top-1/2
                      -translate-y-1/2
                      text-zinc-400
                      dark:text-[#617067]
                    "
                  />

                  <select
                    id="userType"
                    name="userType"
                    value={form.userType}
                    onChange={handleChange}
                    disabled={loading}
                    className="
                      h-11
                      w-full
                      appearance-none
                      rounded-xl
                      border
                      border-zinc-200
                      bg-white
                      pl-10
                      pr-10
                      text-sm
                      outline-none
                      transition
                      focus:border-zinc-400
                      focus:ring-2
                      focus:ring-zinc-200
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                      dark:border-[#26352d]
                      dark:bg-[#0c1511]
                      dark:focus:border-[#52675a]
                      dark:focus:ring-[#26352d]
                    "
                  >

                    <option value="USER">
                      User — Recycle E-Waste
                    </option>

                    <option value="RECYCLER">
                      Recycler — Manage Recycling
                    </option>

                  </select>

                  <div
                    className="
                      pointer-events-none
                      absolute
                      right-3.5
                      top-1/2
                      -translate-y-1/2
                      text-zinc-400
                      dark:text-[#617067]
                    "
                  >
                    <ArrowRight
                      size={14}
                      className="rotate-90"
                    />
                  </div>

                </div>
                <div
                  className="
                    mt-2
                    rounded-lg
                    bg-zinc-100
                    px-3
                    py-2.5
                    dark:bg-[#101b15]
                  "
                >

                  {form.userType === "USER" ? (
                    <p
                      className="
                        text-[9px]
                        leading-4
                        text-zinc-500
                        dark:text-[#718078]
                      "
                    >
                      As a User, you can register e-waste, request pickups,
                      track recycling, and earn reward points.
                    </p>
                  ) : (
                    <p
                      className="
                        text-[9px]
                        leading-4
                        text-zinc-500
                        dark:text-[#718078]
                      "
                    >
                      As a Recycler, you can manage e-waste collection, handle
                      pickups, and process recycling operations.
                    </p>
                  )}

                </div>

              </div>

              <div>

                <label
                  htmlFor="password"
                  className="
                    mb-2
                    block
                    text-xs
                    font-medium
                  "
                >
                  Password
                </label>

                <div
                  className="
                    relative
                  "
                >

                  <LockKeyhole
                    size={17}
                    className="
                      absolute
                      left-3.5
                      top-1/2
                      -translate-y-1/2
                      text-zinc-400
                      dark:text-[#617067]
                    "
                  />

                  <input
                    id="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Minimum 8 characters"
                    autoComplete="new-password"
                    disabled={loading}
                    className="
                      h-11
                      w-full
                      rounded-xl
                      border
                      border-zinc-200
                      bg-white
                      pl-10
                      pr-11
                      text-sm
                      outline-none
                      transition
                      placeholder:text-zinc-400
                      focus:border-zinc-400
                      focus:ring-2
                      focus:ring-zinc-200
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                      dark:border-[#26352d]
                      dark:bg-[#0c1511]
                      dark:placeholder:text-[#53625a]
                      dark:focus:border-[#52675a]
                      dark:focus:ring-[#26352d]
                    "
                  />

                  <button
                    type="button"
                    onClick={() =>setShowPassword((value) => !value)}
                    disabled={loading}
                    className="
                      absolute
                      right-3
                      top-1/2
                      -translate-y-1/2
                      text-zinc-400
                      hover:text-zinc-700
                      disabled:opacity-50
                      dark:text-[#617067]
                      dark:hover:text-white
                    "
                  >
                    {showPassword ? (<EyeOff size={17} />) : (<Eye size={17} />)}
                  </button>
                </div>
              </div>
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="
                    mb-2
                    block
                    text-xs
                    font-medium
                  "
                >
                  Confirm Password
                </label>
                <div className="relative ">
                  <LockKeyhole
                    size={17}
                    className="
                      absolute left-3.5
                      top-1/2 -translate-y-1/2
                      text-zinc-400
                      dark:text-[#617067]
                    "
                  />

                  <input
                    id="confirmPassword"
                    type={ showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    disabled={loading}
                    className="
                      h-11 w-full rounded-xl border border-zinc-200 bg-white
                      pl-10 pr-11 text-sm outline-none transition placeholder:text-zinc-400
                      focus:border-zinc-400 focus:ring-2
                      focus:ring-zinc-200 disabled:cursor-not-allowed disabled:opacity-60
                      dark:border-[#26352d] dark:bg-[#0c1511] dark:placeholder:text-[#53625a]
                      dark:focus:border-[#52675a] dark:focus:ring-[#26352d]
                    "
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((value) => !value)}
                    disabled={loading}
                    className="
                      absolute right-3 top-1/2 -translate-y-1/2
                      text-zinc-400 hover:text-zinc-700
                      disabled:opacity-50 dark:text-[#617067]
                      dark:hover:text-white
                    "
                  >
                    {showConfirmPassword ? (<EyeOff size={17} />):(<Eye size={17} />)}
                  </button>
                </div>

              </div>
              <button
                type="submit"
                disabled={loading}
                className="
                  mt-3 flex h-11 w-full items-center justify-center
                  gap-2 rounded-xl
                  bg-[#17231d]text-smfont-semibold text-white transition
                  hover:bg-[#203128] disabled:cursor-not-allowed disabled:opacity-60
                  dark:bg-[#d8e5dc] dark:text-[#07100c] dark:hover:bg-white
                "
              >
                {loading ? (
                  <><Loader2 size={17} className="animate-spin"/>Creating account...</>
                ) : (<>Create Account <ArrowRight size={17}/></>)}
              </button>
            </form>
            <p
              className="
                mt-7
                text-center
                text-xs
                text-zinc-500
                dark:text-[#718078]
              "
            >
              Already have an account?{" "}
              <Link
                to="/login"
                className="
                  font-semibold
                  text-zinc-900
                  hover:underline
                  dark:text-[#dbe7df]
                "
              >
                Sign in
              </Link>
            </p>
            <p
              className="
                mt-6
                text-center
                text-[9px]
                leading-5
                text-zinc-400
                dark:text-[#53625a]
              "
            >
              Admin accounts are created through authorized administrative access.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RoleBenefit({icon: Icon,title,description,}) {
  return (
    <div className=" flex items-center gap-3 ">
      <div
        className="grid h-9 w-9 shrink-0 place-items-center
          rounded-xl bg-[#17231d] text-[#a8c2b0]
        ">
        <Icon size={16} />
      </div>
      <div>
        <p className="text-[11px] font-semibold text-zinc-800 dark:text-[#dfe8e2]">
         {title}
        </p>
        <p className=" mt-0.5 text-[9px] text-zinc-500 dark:text-[#617067] ">
          {description}
        </p>
      </div>
    </div>
  );
}