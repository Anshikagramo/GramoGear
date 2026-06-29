import React from "react";
import { ShoppingBag, Shirt, Sparkles, Star,MessageCircle } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import Logo from "/images/logo.png";

const ComingSoon = () => {
  return (
    <div
  className="
    relative
    min-h-screen
    overflow-x-hidden
    overflow-y-auto
   bg-gradient-to-br
from-[#0B3D2E]
via-[#14532D]
to-[#1B4332]
    flex
    items-center
    justify-center
    px-2
    py-6
  "
>
      {/* Background Glow */}
      <div
        className="absolute
        w-[250px] h-[250px]
        sm:w-[320px] sm:h-[320px]
        md:w-[380px] md:h-[380px]
        lg:w-[450px] lg:h-[450px]
        bg-[#34D399]/20 rounded-full
        blur-[80px] sm:blur-[100px] lg:blur-[140px]
        -top-16 -left-16"
      ></div>

      <div
        className="absolute
        w-[250px] h-[250px]
        sm:w-[320px] sm:h-[320px]
        md:w-[380px] md:h-[380px]
        lg:w-[450px] lg:h-[450px]
        bg-[#A7F3D0]/10 rounded-full
        blur-[80px] sm:blur-[100px] lg:blur-[140px]
        bottom-0 -right-16"
      ></div>

      {/* Floating Icons */}
      <ShoppingBag
        className="
        absolute
        top-8 left-4
        sm:top-10 sm:left-8
        md:top-12 md:left-10
        lg:top-16 lg:left-16
        text-[#A7F3D0] opacity-30
        w-10 h-10
        sm:w-12 sm:h-12
        md:w-14 md:h-14
        lg:w-20 lg:h-20
        animate-bounce"
      />

      <Shirt
        className="
        absolute
        bottom-8 right-4
        sm:bottom-10 sm:right-8
        md:bottom-12 md:right-10
        lg:bottom-20 lg:right-16
        text-[#A7F3D0] opacity-30
        w-10 h-10
        sm:w-12 sm:h-12
        md:w-14 md:h-14
        lg:w-20 lg:h-20
        animate-bounce"
      />

 <div
  className="
    relative
    z-10
    w-full
    flex
    justify-center
    items-center
    px-4
  "
>
        {/* Glass Card */}
        <div
  className="
    backdrop-blur-xl
    bg-white/10
    border
    border-white/20
    rounded-3xl
    shadow-2xl

    w-full
    max-w-5xl

   p-6 sm:p-10 md:p-12 lg:p-16
  "
>
          {/* Logo */}
          <div className="flex justify-center mb-6 sm:mb-8">
  <div
    className="
      w-28 h-28
      sm:w-32 sm:h-32
      md:w-36 md:h-36
      rounded-full
      bg-[#F8F8F5]
      border border-[#D1FAE5]
      shadow-2xl shadow-[#34D399]/30    
      flex items-center justify-center
      p-3
    "
  >
    <img
      src={Logo}
      alt="GramoGear Logo"
      className="w-full h-full object-contain"
    />
  </div>
</div>

          {/* Brand */}
   <h1
  className="
    text-center
    font-bold
    font-playFair
    text-4xl
    sm:text-5xl
    md:text-6xl
    lg:text-7xl"
>
  <span className="text-white">Gramo</span>
  <span className="text-[#FBBF24]">Gear</span>
</h1>
          {/* Badge */}
          <div className="flex justify-center mt-5 sm:mt-6">
            <div
              className="
              flex items-center gap-2
              bg-white/10
              border border-white/20
              rounded-full

              px-4 py-2
              sm:px-5

              text-xs
              sm:text-sm

              text-[#D1FAE5]"
            >
             <Sparkles className="w-4 h-4 text-[#6EE7B7]" />
              Fashion Store • Launching Soon
            </div>
          </div>

          {/* Heading */}
          <h2
            className="
            mt-8
            text-center
            font-bold
            leading-tight
            text-white

            text-3xl
            sm:text-4xl
            md:text-5xl"
          >
            Something Beautiful

            <span
              className="
              block mt-2
              text-[#6EE7B7]
              italic
              font-playFair"
            >
              Is Coming Soon
            </span>
          </h2>

          {/* Description */}
          <p
            className="
            mt-6
            mx-auto
            max-w-2xl
            text-center
            text-white/80

            text-base
            sm:text-lg

            leading-7
            sm:leading-8"
          >
            Get ready to explore handcrafted fashion that blends
            <span className="text-[#34D399] font-semibold">
              {" "}
              tradition with modern elegance.
            </span>
          </p>

          {/* Divider */}
          <div className="flex justify-center my-8 sm:my-10">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-14 sm:w-20 md:w-24 h-[2px] bg-white/30"></div>

              <Star className="w-5 h-5 text-[#6EE7B7] fill-[#6EE7B7]" />

              <div className="w-14 sm:w-20 md:w-24 h-[2px] bg-white/30"></div>
            </div>
          </div>

          {/* CTA */}
          <div className="flex justify-center">
            <button
              className="
              bg-[#15803D]
              hover:bg-[#166534]
              hover:shadow-[#22C55E]/30
              text-white
              font-semibold
              rounded-full
              transition-all
              duration-300
              hover:scale-105
              hover:shadow-xl

              px-7 py-3
              sm:px-10 sm:py-4

              text-sm
              sm:text-base"
            >
              Explore Soon →
            </button>
          </div>

     {/* Follow Us */}
   <div className="mt-10 flex flex-col items-center">
  <p className="text-white/80 text-sm sm:text-base mb-4 font-medium text-center">
    Follow us & Stay Connected
  </p>

  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
    {/* Instagram */}
    <a
      href="https://www.instagram.com/gramogear_fashion/"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white hover:scale-105 transition-all duration-300 shadow-lg"
    >
      <FaInstagram className="text-xl shrink-0" />
      <span className="font-medium">Instagram</span>
    </a>

    {/* WhatsApp */}
    <a
      href="https://wa.me/917899228058?text=Hi%2C%20I%20am%20interested%2C%20please%20share%20me%20catalogue"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full bg-green-600 text-white hover:bg-green-700 hover:scale-105 transition-all duration-300 shadow-lg"
    >
      <FaWhatsapp className="text-xl shrink-0" />
      <span className="font-medium">WhatsApp</span>
    </a>
  </div>
</div>

          {/* Footer */}
          <p
            className="
            mt-10
            sm:mt-12
            text-center
            text-white/60

            text-xs
            sm:text-sm"
          >
            © {new Date().getFullYear()} GramoGear • Where Tradition Meets
            Modern Fashion
          </p>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;