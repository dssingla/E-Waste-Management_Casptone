import React from 'react'
import {Link} from "react-router-dom";
import {Recycle} from "lucide-react";

const Navbar = () => {
  return (
    <>
      <header
        className="
          sticky
          top-0
          z-50
          border-b
          border-zinc-200/80
          bg-zinc-50/90
          backdrop-blur-xl
          dark:border-[#1e2b24]
          dark:bg-[#07100c]/90
        "
      >
        <div
          className="
            mx-auto
            flex
            h-16
            max-w-7xl
            items-center
            justify-between
            px-5
            sm:px-8
            lg:px-10
          "
        >

          <Link to="/" className="flex items-center gap-3">
            <div
              className="
                grid
                h-9
                w-9
                place-items-center
                rounded-xl
                bg-[#17231d]
                text-[#a8c2b0]
                dark:bg-[#142119]
              "
            >
              <Recycle size={19} strokeWidth={2} />
            </div>

            <div>
              <p className="text-sm font-bold tracking-wide">EcoCycle</p>
              <p
                className="
                  hidden
                  text-[9px]
                  text-zinc-500
                  dark:text-[#617067]
                  sm:block
                "
              >
                Smart E-Waste Platform
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 md:flex">
            <a
              href="#features"
              className="
                text-xs
                font-medium
                text-zinc-500
                transition
                hover:text-zinc-900
                dark:text-[#718078]
                dark:hover:text-white
              "
            >
              Features
            </a>

            <a
              href="#how-it-works"
              className="
                text-xs
                font-medium
                text-zinc-500
                transition
                hover:text-zinc-900
                dark:text-[#718078]
                dark:hover:text-white
              "
            >
              How It Works
            </a>

            <a
              href="#impact"
              className="
                text-xs
                font-medium
                text-zinc-500
                transition
                hover:text-zinc-900
                dark:text-[#718078]
                dark:hover:text-white
              "
            >
              Our Impact
            </a>

            <a
              href="#about"
              className="
                text-xs
                font-medium
                text-zinc-500
                transition
                hover:text-zinc-900
                dark:text-[#718078]
                dark:hover:text-white
              "
            >
              About
            </a>
          </nav>
          <div
            className="
              flex
              items-center
              gap-2
            "
          >
            <Link to="/login"
              className="
                hidden rounded-xl px-4 py-2.5 text-xs
                font-semibold text-zinc-600 transition
                hover:bg-zinc-100 hover:text-zinc-900 sm:block
                dark:text-[#aab8af] dark:hover:bg-[#121d17] dark:hover:text-white
              "
            >
              Sign In
            </Link>

            <Link to="/signup"
              className="
                rounded-xl bg-[#17231d]
                px-4 py-2.5 text-xs
                font-semibold text-white transition
                hover:bg-[#24352b] dark:bg-[#d8e5dc]
                dark:text-[#07100c] dark:hover:bg-white"
            >
              Get Started
            </Link>
          </div>

        </div>
      </header>
    </>
  )
}

export default Navbar
