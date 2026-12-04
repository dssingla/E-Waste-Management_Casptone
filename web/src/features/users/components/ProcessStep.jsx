import React from 'react'

const ProcessStep = ({number,icon: Icon,title,description}) => {
  return (
    <div className="relative">
      <div className="flex items-center justify-between">
        <div
          className="
            grid h-12 w-12 place-items-center rounded-2xl bg-[#17231d] text-[#a8c2b0]
          "
        >
          <Icon size={20} />
        </div>

        <span className="text-3xl font-bold text-zinc-100 dark:text-[#17231d]">
          {number}
        </span>

      </div>

      <h3 className="mt-5 text-sm font-bold">
        {title}
      </h3>

      <p
        className="
          mt-2
          text-xs
          leading-6
          text-zinc-500
          dark:text-[#718078]
        "
      >
        {description}
      </p>


    </div>
  )
}

export default ProcessStep
