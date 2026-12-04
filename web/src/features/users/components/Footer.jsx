import {Recycle,} from "lucide-react";
import React from 'react'

const Footer = () => {
  return (
      <footer className="border-t border-zinc-200 dark:border-[#1e2b24]">

        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            gap-4
            px-5
            py-7
            sm:px-8
            md:flex-row
            md:items-center
            md:justify-between
            lg:px-10
          "
        >

          <div
            className="
              flex
              items-center
              gap-2
            "
          >
            <Recycle
              size={16}
              className="
                text-[#617b68]
                dark:text-[#9db6a5]
              "
            />

            <span
              className="
                text-xs
                font-semibold
              "
            >
              EcoCycle
            </span>
          </div>


          <p
            className="
              text-[9px]
              text-zinc-400
              dark:text-[#53625a]
            "
          >
            AI-Based Smart E-Waste Management System
          </p>


          <p
            className="
              text-[9px]
              text-zinc-400
              dark:text-[#53625a]
            "
          >
            © {new Date().getFullYear()} EcoCycle
          </p>

        </div>

      </footer>

  )
}

export default Footer
