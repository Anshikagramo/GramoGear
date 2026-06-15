import React from 'react'
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";

const Footer = () => {
  return (
    <div className="bg-black text-white mt-24">
      

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
        
          <div className="sm:col-span-2 lg:col-span-1">
            
            <h3 className="font-playFair text-2xl font-bold mb-4">
              Gramo
              <span className="text-[#ffcc70]">
                Gear
              </span>
            </h3>

            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Where Heritage meets Trendsetting Fashion. Premium ethnic & modern apparel from the heart of India.
            </p>

            <div className="flex gap-3">
              <a
                href="https://wa.me/917899228058?text=Hi%2C%20I%20am%20interested%2C%20please%20share%20me%20catalogue"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-[#ed213a] rounded-lg flex items-center justify-center transition-colors"
              >
                <FaWhatsapp className='w-5 h-5'/>
              </a>

              <a
                href="https://www.instagram.com/gramogear_fashion/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-[#ed213a] rounded-lg flex items-center justify-center transition-colors"
              >
                <FaInstagram className='w-5 h-5'/>
              </a>

              <a
                href="mailto:office.gramogear@gmail.com"
                className="w-10 h-10 bg-white/10 hover:bg-[#ed213a] rounded-lg flex items-center justify-center transition-colors"
              >
                <MdOutlineMail className='w-5 h-5'/>
              </a>

            </div>
          </div>

          <div>
            <h4 className="font-semibold text-[#ffcc70] mb-4 text-sm tracking-wide uppercase">
              Quick Links
            </h4>

            <ul className="space-y-2.5">
              <li><a href="#home" className="text-white/60 hover:text-white transition-colors text-sm">Home</a></li>
              <li><a href="#about" className="text-white/60 hover:text-white transition-colors text-sm">About</a></li>
              <li><a href="#collections" className="text-white/60 hover:text-white transition-colors text-sm">Collections</a></li>
              <li><a href="#artisans" className="text-white/60 hover:text-white transition-colors text-sm">Artisans</a></li>
              <li><a href="#team" className="text-white/60 hover:text-white transition-colors text-sm">Team</a></li>
              <li><a href="#contact" className="text-white/60 hover:text-white transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#ffcc70] mb-4 text-sm tracking-wide uppercase">
              Collections
            </h4>

            <ul className="space-y-2.5">
              <li><a href="#collections" className="text-white/60 hover:text-white transition-colors text-sm">Silk Sarees</a></li>
              <li><a href="#collections" className="text-white/60 hover:text-white transition-colors text-sm">Designer Kurtas</a></li>
              <li><a href="#collections" className="text-white/60 hover:text-white transition-colors text-sm">Bridal Lehengas</a></li>
              <li><a href="#collections" className="text-white/60 hover:text-white transition-colors text-sm">Premium Sherwanis</a></li>
              <li><a href="#collections" className="text-white/60 hover:text-white transition-colors text-sm">Women's Western</a></li>
              <li><a href="#collections" className="text-white/60 hover:text-white transition-colors text-sm">Men's Formal</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#ffcc70] mb-4 text-sm tracking-wide uppercase">
              Contact
            </h4>

            <div className="space-y-3 text-sm text-white/60">
              <p>
                AZ No. 29 Dandi, Naini
                <br />
                Prayagraj, UP – 211008
              </p>

              <a
                href="mailto:office.gramogear@gmail.com"
                className="block hover:text-white transition-colors"
              >
                office.gramogear@gmail.com
              </a>

              <p>CIN: U14109UP2024PTC209356</p>
            </div>
          </div>

        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            
            <p className="text-white/40 text-sm">
              © 2026 Sadhana GramoGear Private Limited. All rights reserved.
            </p>

            <p className="text-white/40 text-sm italic">
              Where Heritage meets Trendsetting Fashion
            </p>

          </div>

        </div>
      </div>

    </div>
  )
}

export default Footer