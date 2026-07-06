import React from 'react';
import { FaWhatsapp } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { FaRegBuilding } from "react-icons/fa";
import SectionWrapper from './sectionWrapper';


const Connect = () => {
  const franchiseData = [
  {
    id: 1,
    icon: "🏬",
    title: "Boutique",
    investment: "15"
  },
  {
    id: 2,
    icon: "🏪",
    title: "Express",
    investment: "8"
  },
  {
    id: 3,
    icon: "🛍️",
    title: "Kiosk",
    investment: "3"
  }
];

const partner = [
  {
    id: 1,
    icon: "📦",
    title: "Inventory support"
  },
  {
    id: 2,
    icon: "🎓",
    title: "Staff training"
  },
  {
    id: 3,
    icon: "📣",
    title: "Marketing help"
  },
  {
    id: 4,
    icon: "🏷️",
    title: "Territory rights"
  }
];

const contactData = [
  {
    id: 1,
    icon: <FaWhatsapp />,
    title: "WhatsApp",
    value: "+91 78992 28058",
    linkText: "Tap to chat →",
    link: "https://wa.me/917899228058?text=Hi%2C%20I%20am%20interested%2C%20please%20share%20me%20catalogue"
  },
  {
    id: 2,
    icon: <MdOutlineMail />,
    title: "Email",
    value: "office.gramogear@gmail.com",
    link: "mailto:office.gramogear@gmail.com"
  },
  {
    id: 3,
    icon: <IoLocationOutline />,
    title: "Registered Office",
    value: "AZ No. 29 Dandi, Naini, Prayagraj, UP – 211008"
  },
  {
    id: 4,
    icon: <FaRegBuilding />,
    title: "Company Details",
    value: "CIN: U14109UP2024PTC209356"
  }
];
  return (
    <div id="contact" className='py-20 sm:py-28 bg-white relative overflow-hidden'>

    <div className="absolute top-20 right-20 w-64 h-64 bg-[#ed213a]/5 rounded-full"></div>

    <div className="absolute bottom-20 left-10 w-48 h-48 bg-[#ffcc70]/10 rounded-full"></div>

    <SectionWrapper id="connect" sectionPara={"CONNECT WITH US"} sectionHeading1={"Let's"} sectionHeading2={"Talk"}> 
    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative'>
       <div className='text-center mb-16'>
            <p className='text-[#6b5e54]  max-w-3xl mx-auto text-lg leading-relaxed'>
                Whether you want to open a GramoGear store, source our collections, or simply get in touch — one form, all purposes.
            </p>

            <div class="w-24 h-1 bg-gradient-to-r from-[#ed213a] to-[#93291E] mx-auto rounded-full mt-6"></div>

        </div>
      <div className='grid grid-cols-2 lg:grid-cols-5 gap-4 mb-14 max-w-4xl mx-auto'>

        {franchiseData.map((franchise, index) => {
         return (
         <div
           key={`franchise-${index}`} className='bg-pink-50 rounded-2xl p-4 text-center hover:shadow-md transition-shadow'>
           <span className='block text-3xl mb-1'>
             {franchise.icon}
           </span>

           <h1 className='font-playFair text-black font-bold text-sm'>
            {franchise.title}
           </h1>

            <p className='text-[#ed213a] text-xs font-bold'>
              ₹{franchise.investment}L+
           </p>
      </div>
    )
  })}

  <div className='bg-pink-50 rounded-2xl p-4 col-span-2'>
    
    <h1 className='font-playFair font-bold text-black text-sm mb-2'>
      Why Partner?
    </h1>

    <div className='grid grid-cols-2 gap-1.5'>
      {partner.map((part, index) => {
        return (
          <div
            key={`part-${index}`} className='flex items-center gap-1.5'>
            <span className='text-base'>
              {part.icon}
            </span>

            <p className='text-xs text-[#6b5e54]'>
              {part.title}
            </p>
          </div>
        )
      })}
    </div>

    </div>
  </div>

      <div className="grid lg:grid-cols-3 gap-10 lg:gap-12 max-w-6xl mx-auto">

        <div className='lg:col-span-2'>
         
         <form className='bg-pink-50 border border-[#ed213a]/10 rounded-2xl p-6 sm:p-8'>

           <h3 className='font-playFair font-bold text-black text-2xl mb-1 '>
              Submit Your Inquiry
           </h3>

           <p className='text-[#6b5e54] text-sm mb-6'>
              Fields marked * are required
           </p>

           <div className='space-y-4'>
              
              <div className='grid sm:grid-cols-2 gap-4' >

                <div>

                 <label className='block font-medium text-sm text-black mb-1.5'>
                   Full Name *
                 </label>

                  <input 
                   type="text" 
                 placeholder="Your full name" 
                 required 
                 className='w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none '
                  />

                </div>

                <div>

                 <label className='block font-medium text-sm text-black mb-1.5'>
                   Mobile Number *
                 </label>

                 <input 
                   type="tel" 
                   placeholder="+91 XXXXX XXXXX" 
                   required 
                   className='w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none '
                 />

                </div>
              </div>

              <div className='grid sm:grid-cols-2 gap-4' >

                <div>

                 <label className='block font-medium text-sm text-black mb-1.5'>
                   Email Address *
                 </label>

                  <input 
                   type="email" 
                   placeholder="you@example.com" 
                   required 
                   className='w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none '
                  />

                </div>

                <div>

                 <label className='block font-medium text-sm text-black mb-1.5'>
                   City *
                 </label>

                 <input 
                   type="text" 
                   placeholder="Your city" 
                   required 
                   className='w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none '
                 />

                </div>
              </div>

              <div>
               
               <label className='block font-medium text-sm text-black mb-1.5'>
                  I'm Interested In *
               </label>

               <select
                  required 
                  className='w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none appearance-none '
               >

               <option value="">Select your interest...</option>
               <option value="franchise_boutique">🏬 Franchise — Boutique (₹15L+)</option>
               <option value="franchise_express">🏪 Franchise — Express (₹8L+)</option>
               <option value="franchise_kiosk">🛍️ Franchise — Kiosk (₹3L+)</option>
               <option value="collection_procurement">📦 Collection Procurement / Bulk Orders</option>
               <option value="general">💬 General Inquiry</option>
               </select>

              </div>

              <div>
                
                 <label className='block font-medium text-sm text-black mb-1.5'>
                   Message
                 </label>

                  <textarea 
                   rows="4"
                   placeholder="How can we help you?"  
                   className='w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#ed213a] text-sm bg-white transition-all focus:ring-2 focus:ring-[#ed213a]/20 outline-none resize-none'
                  >
                  </textarea>
                
              </div>

           </div>
             
           <div>
              <button 
               type="submit"
               className='w-full mt-6 px-8 py-4 rounded-xl border border-gray-200 focus:border-[#ed213a] font-semibold text-sm text-white bg-[#ed213a] hover:bg-[#c91b30] transition-all duration-300 hover:shadow-lg tracking-wide uppercase disabled:opacity-60 disabled:cursor-not-allowed'
              >
               Submit Inquiry
              </button>
           </div>

        </form>

        </div>

        <div>

          <div className='space-y-4'>

            {contactData.map((item,index) => {
              return (
                <div key={`item-${index}`} className='bg-pink-50 rounded-2xl p-5 border border-[#ed213a]/5 hover:shadow-md hover:-translate-y-0.5 transition-all'>

               <div className='flex items-center gap-4'>

                  {item.title === "WhatsApp" ? (
                  <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 bg-pink-200 rounded-xl flex items-center justify-center flex-shrink-0 mt-1"
                  >
                <span className="text-2xl text-[#25D366]">
                {item.icon}
               </span>
                </a>
              ) : (
                <div className="w-12 h-12 bg-pink-200 rounded-xl flex items-center justify-center flex-shrink:0 mt-1">
                <span className="text-2xl text-[#ed213a]">
                {item.icon}
                </span>
                </div>
              )}

    <div>
      <h1 className="font-semibold text-black text-sm">
        {item.title}
      </h1>

      {item.title === "WhatsApp" ? (
        <>
          <p className="text-[#6b5e54] text-xs">
            {item.value}
          </p>

          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className="text-green-600 text-xs font-medium mt-0.5 hover:underline"
          >
            {item.linkText}
          </a>
        </>
      ) : item.title === "Email" ? (
        <a
          href={item.link}
          className="text-[#ed213a] text-xs hover:underline"
        >
          {item.value}
        </a>
      ) : (
        <p className="text-gray-600 text-xs leading-relaxed">
          {item.value}
        </p>
      )}
    </div>

  </div>
</div>
    );
  })}
    <div className='rounded-2xl overflow-hidden relative h-32 bg-gradient-to-r from-[#ed213a] to-[#93291E] flex items-center justify-center'>
     
        <div className='text-center'>
          <p className='font-playFair text-2xl font-bold text-white mb-1'>
            Gramo
            <span className='text-[#ffcc70]'>
             Gear
            </span>
          </p>

          <p className='text-white/70 text-[10px] tracking-[0.2em]'>
            WHERE HERITAGE MEETS FASHION
          </p>
        </div>
    </div>
    </div>
  </div>
      </div>

    </div>
  </SectionWrapper>
  </div>
  )
}


export default Connect