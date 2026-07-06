import React from 'react'
import SectionWrapper from './sectionWrapper';


const Leadership = () => {
  const founderData = [
  {
    id: 1,
    icon: "👨‍🦳",
    role: "Director",
    name: "Ravendra Tiwari",
    desc: "With Gramogear, we are reviving traditional Indian craft and fusing it with contemporary silhouettes, creating fashion that tells a story."
  },
  {
    id: 2,
    icon: "👩",
    role: "Co-Founder",
    name: "Mansi Tiwari",
    desc: "Our mission with Gramogear is to make premium ethnic and modern wear accessible beyond metros, bringing world-class fashion to every doorstep."
  }
];

  return (
    <div id="team" className='bg-pink-50/50 py-20 sm:py-28 relative overflow-hidden'>

    <div className="absolute top-0 right-0 w-96 h-96 bg-[#ed213a]/5 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50"></div>

    <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#ed213a]/5 rounded-full translate-y-1/2 -translate-x-1/2 opacity-50"></div>

    <SectionWrapper id="story" sectionPara={"LEADERSHIP"} sectionHeading1={"Meet Our"} sectionHeading2={"Directors"}>

    <div className="w-24 h-1 bg-gradient-to-r from-[#ed213a] to-[#93291E] mx-auto rounded-full mb-16"></div>

    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'> 

        <div className='grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto'>
          {founderData.map((founder,index) => {
            return(
              
              <div key={`founder-${index}`}>
                
                <div className='group bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500'>
                  <div className='relative h-48 sm:h-56 bg-gradient-to-br from-[#ed213a]/10 to-[#D4AF37]/10 flex items-center justify-center overflow-hidden'>
                   
                   <span className='text-8xl group-hover:scale-110 transition-transform duration-700'>    
                     {founder.icon}
                    </span>

                    <div className='absolute bottom-4 left-6 right-6'>
                      <span className='inline-block px-4 py-1.5 bg-[#ed213a] text-white font-bold rounded-full tracking-wide uppercase'>
                       {founder.role}
                      </span>
                    </div>
                 </div>

                 <div className='p-6 sm:p-8'>
                 <h3 className='font-playFair text-2xl font-bold mb-4'>
                      {founder.name}
                 </h3>

                 <blockquote className='border-l-3 border-[#ed213a] pl-4'>
                  <p className='text-[#6b5e54] italic leading-relaxed text-sm'>
                   {founder.desc}
                  </p>
                 </blockquote>
                 </div>
              </div>
            </div>
            )
          })}
        </div>
    </div>
    </SectionWrapper>
    </div>
  )
}

export default Leadership