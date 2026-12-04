import React from 'react'

const ImpactStat = ({value,label}) => {
  return (
    <div className="px-4 text-center first:pl-0 last:pr-0 sm:px-8">
      <p
        className="text-2xl font-bold tracking-tight text-[#536b5b] dark:text-[#a3bba9]"
      >
        {value}
      </p>

      <p
        className="
          mx-auto mt-1 max-w-[170px] text-[9px] leading-4 text-zinc-500 dark:text-[#617067]"
      >
        {label}
      </p>

    </div>
  )
}

export default ImpactStat
