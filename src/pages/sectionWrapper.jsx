import React from 'react'

const SectionWrapper = ({
  id,
  sectionPara,
  sectionHeading1,
  sectionHeading2,
  sectionHeading3,
  children
}) => {

  return (
    <section className="w-full" id={id}>

      <div className='py-8 text-center'>

        <p className='font-semibold text-sm tracking-[0.2em] text-[#ed213a] mb-3'>
          {sectionPara}
        </p>

        <h1 className='font-bold font-playFair text-4xl sm:text-5xl '>

          <span className='text-black'>
            {sectionHeading1}
          </span>

          {sectionHeading2 && (
            <span className='text-[#ed213a]'>
              {" "}{sectionHeading2}
            </span>
          )}

          {sectionHeading3 && (
            <span className='text-black'>
              {" "}{sectionHeading3}
            </span>
          )}

        </h1>

      </div>

      {children}

    </section>
  )
}

export default SectionWrapper