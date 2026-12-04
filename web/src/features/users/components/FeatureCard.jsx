import React from 'react'

const FeatureCard = ({icon: Icon,title,description}) => {
  return (
    <div
      className="
        rounded-2xl
        border
        border-zinc-200
        bg-white
        p-6
        transition
        hover:-translate-y-1
        hover:border-zinc-300
        hover:shadow-lg
        dark:border-[#1e2b24]
        dark:bg-[#0c1511]
        dark:hover:border-[#304238]
      "
    >

      <div
        className="
          grid
          h-11
          w-11
          place-items-center
          rounded-xl
          bg-[#17231d]
          text-[#a8c2b0]
        "
      >
        <Icon
          size={20}
          strokeWidth={1.8}
        />
      </div>

      <h3
        className="
          mt-5
          text-sm
          font-bold
        "
      >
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

export default FeatureCard
