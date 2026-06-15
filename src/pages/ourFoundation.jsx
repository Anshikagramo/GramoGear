import React from 'react'
import SectionWrapper from './sectionWrapper';
import { HiOutlineLightBulb } from "react-icons/hi";
import { FaRegHeart } from "react-icons/fa";
import { AiOutlineDollar } from "react-icons/ai";
import { LuEarth } from "react-icons/lu";

const OurFoundation = () => {
  const valuesData = [
    {
      id: 1,
      icon: <HiOutlineLightBulb />,
      title: "Innovation",
      desc: "Blending traditional Indian craftsmanship with modern design sensibilities."
    },
    {
      id: 2,
      icon: <FaRegHeart />,
      title: "Heritage",
      desc: "Preserving India's rich textile traditions through every piece we create."
    },
    {
      id: 3,
      icon: <AiOutlineDollar />,
      title: "Affordable",
      desc: "Premium quality fashion accessible to everyone across Tier 2 and Tier 3 cities."
    },
    {
      id: 4,
      icon: <LuEarth />,
      title: "Sustainable",
      desc: "Committed to ethical practices and sustainable fashion for a better tomorrow."
    }
  ];

  return (
    <div className='py-20 sm:py-28 bg-white relative overflow-hidden'>

      <div className="absolute top-0 right-0 w-96 h-96 bg-[#ed213a]/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#ffcc70]/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

      <SectionWrapper id="found" sectionPara={"OUR FOUNDATION"} sectionHeading1={"Brand"} sectionHeading2={"Values"}>

        <div className="w-24 h-1 bg-gradient-to-r from-[#ed213a] to-[#93291E] mx-auto rounded-full mb-16"></div>

        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center mb-16'>
          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-8'>
            {valuesData.map((values, index) => {
              return (
                <div
                  key={`values-${index}`}
                  className='text-center group p-6 bg-pink-50 rounded-2xl hover:shadow-lg transition-all duration-300'
                >
                  <div className='w-20 h-20 mx-auto bg-[#ed213a]/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-[#ed213a]/20 transition-colors duration-300 text-[#ed213a]'>
                    <h1 className='text-[30px]'>
                      {values.icon}
                    </h1>
                  </div>

                  <h1 className='font-playFair text-xl font-bold mb-3'>
                    {values.title}
                  </h1>

                  <p className='text-[#6b5e54] leading-relaxed text-sm'>
                    {values.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </SectionWrapper>
    </div>
  );
};

export default OurFoundation;