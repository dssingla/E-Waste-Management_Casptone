import React from 'react'

const SectionHeading = ({eyebrow,title,description}) => {
  return (
    <div className="max-w-2xl">

      <p
        className="
          text-[10px]
          font-bold
          uppercase
          tracking-[0.2em]
          text-emerald-700
          dark:text-[#91a99a]
        "
      >
        {eyebrow}
      </p>

      <h2
        className="
          mt-2
          text-2xl
          font-bold
          tracking-tight
          sm:text-3xl
        "
      >
        {title}
      </h2>

      <p
        className="
          mt-3
          text-sm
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

export default SectionHeading
