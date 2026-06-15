import React from 'react'
import SectionWrapper from './sectionWrapper';
import i_1 from "/images/our-artisans.jpg";


const OurRoots = () => {
    const impactData = [
  {
    id: 1,
    icon: "🏡",
    title: "Rooted in Rural India",
    desc: "Our artisans come from the villages of Uttar Pradesh, where weaving and embroidery skills have been passed down through generations. GramoGear brings these timeless traditions to the modern marketplace."
  },
  {
    id: 2,
    icon: "👩‍💼",
    title: "Women Empowerment",
    desc: "We employ over 200 women artisans from rural backgrounds. By providing fair wages, safe working conditions, and skill training, we help them become financially independent."
  },
  {
    id: 3,
    icon: "🌾",
    title: "Sustaining Livelihoods",
    desc: "Every purchase directly supports a family in rural India. Our model eliminates middlemen, ensuring maximum benefit reaches the artisans themselves."
  },
  {
    id: 4,
    icon: "🤝",
    title: "Community Upliftment",
    desc: "Beyond employment, we invest in education for artisans' children, healthcare camps, and skill-upgradation programs — building stronger village communities."
  }
];

const artisanStats = [
  {
    id: 1,
    icon: "👩‍🌾",
    number: "200+",
    title: "Women Artisans Employed"
  },
  {
    id: 2,
    icon: "🏘️",
    number: "15+",
    title: "Villages Connected"
  },
  {
    id: 3,
    icon: "🧵",
    number: "50+",
    title: "Traditional Craft Forms"
  },
  {
    id: 4,
    icon: "💰",
    number: "100%",
    title: "Fair Wages Paid"
  }
];

  return (
  <div id="artisans" className='bg-[#ff8e95]/10 py-20 sm:py-28 relative overflow-hidden'>
  <SectionWrapper id="root" sectionPara={"OUR ROOTS"} sectionHeading1={" From"} sectionHeading2={"Village"} sectionHeading3={"to You"}>
  <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
    <div className='text-center mb-16'>
        <p className='text-[#6b5e54]  max-w-3xl mx-auto text-lg leading-relaxed'>
           Every GramoGear product carries the soul of Indian villages. We work directly with women artisans from rural heartlands — providing them fair employment, training, and a platform to showcase their generations-old craftsmanship to the world.
        </p>

        <div className="w-24 h-1 bg-gradient-to-r from-[#ed213a] to-[#93291E] mx-auto rounded-full mt-6"></div>

    </div>
   
   <div className='grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16'>
     <div>
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <img src={i_1} className='w-full h-80 sm:h-96 object-cover'/>

          <div className='absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent'>
            <div className='absolute bottom-6 left-6 right-6'>
              <p className='text-white font-playFair text-xl sm:text-2xl font-bold italic'>"Every thread tells a story of hope and heritage"</p>
            </div>
          </div>
        </div>
        
     </div>

     <div>
        <div className='space-y-6'>
        {impactData.map((impact,index) => {
            return(
                <div key={`impact-${index}`} className='flex items-start gap-4'>
                  
                  <h1 className='text-3xl shrink-0 mt-1'>
                    {impact.icon}
                  </h1>
                  
                  <div>
                  <h1 className='font-playFair text-xl font-bold text-black mb-2'>
                    {impact.title}
                  </h1>

                  <p className='text-[#6b5e54] leading-relaxed'>
                    {impact.desc}
                  </p>
                  </div>
                </div>
            )
        })}
     </div>
     </div>
    </div>
    
    <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {artisanStats.map((artisan,index) => {
            return(
                <div key={`artisan-${index}`} className='text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-pink-50/5'>
                 
                 <h1 className='text-4xl mb-3 block'>
                    {artisan.icon}
                 </h1>

                 <h1 className='font-playFair text-3xl sm:text-4xl font-bold text-[#ed213a] mb-1'>
                    {artisan.number}
                 </h1>

                 <p className='text-[#6b5e54] text-sm font-medium leading-tight'>
                    {artisan.title}
                 </p>
                </div>
            )
        })}
    </div>
  </div>
  </SectionWrapper>
  </div>
  )
}

export default OurRoots