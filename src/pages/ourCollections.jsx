import React from 'react'
import SectionWrapper from './sectionWrapper';
import p_1 from '/images/saree.jpg';
import p_2 from '/images/kurta.jpg';
import p_3 from '/images/lehenga.jpg';
import p_4 from '/images/sherwani.jpg';
import p_5 from '/images/western-women.jpg';
import p_6 from '/images/western-men.jpg';


const OurCollections = () => {
    const categoryData = [
  {
    id: 1,
    img: p_1,
    tag: "Women's Ethnic",
    title: "Silk Sarees",
    desc: "Handcrafted silk sarees with intricate weaving patterns, embodying timeless Indian elegance."
  },
  {
    id: 2,
    img: p_2,
    tag: "Men's Ethnic",
    title: "Designer Kurta Sets",
    desc: "Contemporary kurtas blending traditional craftsmanship with modern silhouettes."
  },
  {
    id: 3,
    img: p_3,
    tag: "Women's Ethnic",
    title: "Bridal Lehengas",
    desc: "Exquisite lehengas crafted for the most special occasions with detailed embroidery."
  },
  {
    id: 4,
    img: p_4,
    tag: "Men's Ethnic",
    title: "Premium Sherwanis",
    desc: "Regal sherwanis designed to make every celebration memorable and grand."
  },
  {
    id: 5,
    img: p_5,
    tag: "Women's Formal",
    title: "Women's Western",
    desc: "Sophisticated western wear that combines global trends with Indian sensibilities."
  },
  {
    id: 6,
    img: p_6,
    tag: "Men's Formal",
    title: "Men's Formal Suits",
    desc: "Tailored formal wear for the modern professional who values style and comfort."
  }
];
  return (
    <div id="collections" className='bg-pink-50/50 py-20 sm:py-28 relative overflow-hidden'>

    <div className="absolute top-40 left-0 w-80 h-80 bg-[#ed213a]/5 rounded-full -translate-x-1/2"></div>

    <div className="absolute bottom-20 right-0 w-64 h-64 bg-[#ffcc70]/5 rounded-full translate-x-1/2"></div>

    <SectionWrapper id="collect" sectionPara={" WHAT WE CREATE"} sectionHeading1={"Our"} sectionHeading2={"Collections"}>
    
    <div className='max-w-7xl mx-auto relative px-4 sm:px-6 lg:px-8 z-10'>
        <div className='text-center mb-16'>
            <p className='text-[#6b5e54]  max-w-2xl mx-auto text-lg '>
                From traditional ethnic wear to contemporary formal fashion — explore the world of GramoGear.
            </p>

            <div className="w-24 h-1 bg-gradient-to-r from-[#ed213a] to-[#93291E] mx-auto rounded-full mt-6"></div>

        </div>

       <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8'>

         {categoryData.map((categ, index) => {
           return (
         <div
           key={`categ-${index}`}
           className='group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2'>

         <div className='relative h-64 sm:h-72 overflow-hidden'>

          <img
            src={categ.img}
            className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700'
          />

          <div className='absolute inset-0 bg-gradient-to-t from-rose-500/80 to-amber-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>

          <div className='absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0'>

            <span className='inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold rounded-full'>
              {categ.tag}
            </span>

          </div>
        </div>

        <div className='p-6'>

          <h1 className='text-2xl font-bold text-gray-900 mb-3 group-hover:text-rose-500 transition-colors duration-300'>
            {categ.title}
          </h1>

          <p className='text-[#6b5e54] text-sm leading-relaxed'>
            {categ.desc}
          </p>

        </div>
      </div>
    );
  })}
</div>
    </div>
  </SectionWrapper>
    </div>
  )
}

export default OurCollections