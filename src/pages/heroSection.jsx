import React from 'react'

const HeroSection = () => {
  return (
    <div id="home" className='min-h-screen flex flex-col text-center items-center justify-center bg-gradient-to-r from-[#ed213a] to-[#93291E]'>
        <div className='max-w-4xl px-4 sm:px-6 pt-20 sm:pt-24'>
            <h1 className='text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-bold font-playFair leading-tight mb-6'>
                Where{" "} 
                <span className= 'text-[#ff8e95] italic'>Tradition </span>
                <br/>
                Meets Modern
                <br/>
                <span className='text-[#ff8e95] italic'>Fashion</span> 
            </h1>
        </div>
        
            <p className=' text-white/80 font-Inter text-[21px] sm:text-[21px] max-w-2xl mx-auto px-4 sm:px-0 mb-10  leading-relaxed'>
                Handcrafted with love by village artisans — empowering women, preserving heritage, and bringing fashion from the heart of India to your doorstep.
            </p>
        
        <div className='flex flex-col sm:flex-row items-center justify-center gap-4'>
            <a href='#about' className='px-8 py-4 bg-[#ff8e95] hover:bg-[#c81d32] text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-[#ED213A]/30 text-sm tracking-wide'>DISCOVER OUR STORY</a>
            <a href='#collections' className='px-8 py-4 border-2 border-white/30 hover:border-white text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 text-sm tracking-wide'>VIEW COLLECTION</a>
        </div>

        
       
       <div className="mt-16 sm:mt-16">
           <div className="w-6 h-10 border-2 border-white/40 rounded-full  flex justify-center">
              <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce">
              </div>
            </div>
            </div>
</div>
    
  )
}

export default HeroSection