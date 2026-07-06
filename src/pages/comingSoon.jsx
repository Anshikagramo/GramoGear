import React from "react";
import { useState } from "react";
import {
  ShoppingBag,
  Shirt,
  Sparkles,
  Star,
  Crown,
  BadgeCheck,
  Gift,
  Users,
  ArrowRight,
} from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import Logo from "/images/logo.png";

const ComingSoon = () => {

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
  fullName: "",
  email: "",
  phone: "",
  city: "",
  role: "",
  instagram: "",
});

 const handleSubmit = (e) => {
  e.preventDefault();

  console.log(formData);

  alert("Thank you for joining the Founding Member Movement!");

  setFormData({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    role: "Customer",
    instagram: "",
  });

  setShowModal(false);
};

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

          {/* ================= Founding Member Campaign ================= */}
<div className="mt-12 rounded-3xl border border-white/20 bg-white/5 backdrop-blur-lg p-6 sm:p-8">

  {/* Campaign Badge */}
  <div className="flex justify-center">
    <div className="inline-flex items-center gap-2 rounded-full bg-[#FBBF24]/20 border border-[#FBBF24]/40 px-5 py-2 text-[#FDE68A] text-sm font-semibold">
      <Sparkles className="w-4 h-4" />
      Limited Time Campaign • July 1 – July 30
    </div>
  </div>

  {/* Heading */}
  <h3 className="mt-6 text-center text-3xl sm:text-4xl font-bold text-white">
    Join Our
    <span className="text-[#FBBF24]"> Founding Member </span>
    Movement
  </h3>

  <p className="mt-3 text-center text-[#D1FAE5] text-lg">
    Be Part of Something Revolutionary
  </p>

  <p className="text-center text-white font-semibold mt-2">
    🎯 10,000 Founding Members Needed
  </p>

  {/* Benefits */}
  <div className="grid md:grid-cols-3 gap-5 mt-10">

    <div className="rounded-2xl bg-white/10 border border-white/20 p-6 text-center hover:bg-white/15 transition">
      <Crown className="mx-auto w-10 h-10 text-[#FBBF24]" />
      <h4 className="mt-4 text-xl font-bold text-white">
        Lifetime Founding Member
      </h4>
      <p className="mt-2 text-white/70">
        Status Badge & Exclusive Recognition
      </p>
    </div>

    <div className="rounded-2xl bg-white/10 border border-white/20 p-6 text-center hover:bg-white/15 transition">
      <BadgeCheck className="mx-auto w-10 h-10 text-[#34D399]" />
      <h4 className="mt-4 text-xl font-bold text-white">
        Early Access
      </h4>
      <p className="mt-2 text-white/70">
        Get Our Debut Collection First
      </p>
    </div>

    <div className="rounded-2xl bg-white/10 border border-white/20 p-6 text-center hover:bg-white/15 transition">
      <Gift className="mx-auto w-10 h-10 text-pink-400" />
      <h4 className="mt-4 text-xl font-bold text-white">
        Exclusive Discounts
      </h4>
      <p className="mt-2 text-white/70">
        Launch Day Benefits + Future Perks
      </p>
    </div>

  </div>

  {/* Journey */}
  <div className="mt-12">

    <h3 className="text-center text-2xl font-bold text-white">
      How to Be Part of the Journey
    </h3>

    <div className="grid md:grid-cols-3 gap-6 mt-8">

      <div className="text-center rounded-2xl bg-white/10 border border-white/20 p-6">
        <div className="w-12 h-12 rounded-full bg-[#15803D] mx-auto flex items-center justify-center text-white font-bold text-xl">
          1
        </div>

        <h4 className="mt-4 font-bold text-[#6EE7B7]">
          FOLLOW & DISCOVER
        </h4>

        <p className="mt-3 text-white/70">
  Follow{" "}
  <a
    href="https://www.instagram.com/gramogear_fashion/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-white font-semibold hover:text-[#6EE7B7] underline transition-colors"
  >
    @gramogear_fashion
  </a>{" "}
  for the big drop.
</p>
      </div>

      <div className="text-center rounded-2xl bg-white/10 border border-white/20 p-6">
        <div className="w-12 h-12 rounded-full bg-[#15803D] mx-auto flex items-center justify-center text-white font-bold text-xl">
          2
        </div>

        <h4 className="mt-4 font-bold text-[#6EE7B7]">
          SHARE & SPREAD THE WORD
        </h4>

        <p className="mt-3 text-white/70">
          Share this to your story & tag us.
          Let's build this army together!
        </p>
      </div>

      <div className="text-center rounded-2xl bg-white/10 border border-white/20 p-6">
        <div className="w-12 h-12 rounded-full bg-[#15803D] mx-auto flex items-center justify-center text-white font-bold text-xl">
          3
        </div>

        <h4 className="mt-4 font-bold text-[#6EE7B7]">
          REGISTER ON JULY 1
        </h4>

        <p className="mt-3 text-white/70">
          Click
          <span className="text-white font-semibold">
            {" "}register
          </span>
          {" "}and complete the registration form to receive your
          Founding Member Badge.
        </p>
      </div>

    </div>
  </div>

</div>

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
  onClick={() => setShowModal(true)}
  className="
    bg-[#15803D]
    hover:bg-[#166534]
    text-white
    rounded-full
    px-8
    py-4
    font-semibold
    transition
  "
>
  Register for founding member →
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
      {showModal && (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4 overflow-y-auto">

    <div className="bg-[#103C2E] rounded-3xl border border-white/20 w-full max-w-lg max-h-[90vh] overflow-y-auto p-8 relative">

      <button
        onClick={() => setShowModal(false)}
        className="absolute right-5 top-5 text-white text-2xl"
      >
        ×
      </button>

      <h2 className="text-3xl font-bold text-center text-white">
        Become a Founding Member
      </h2>

      <p className="text-center text-white/70 mt-2 mb-6">
        Join the founder list
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
        required
        type="text"
        name="fullName"
        value={formData.fullName}
        onChange={(e) =>
        setFormData({ ...formData, fullName: e.target.value })
      }
      placeholder="Full Name"
      className="w-full rounded-xl bg-white/10 p-3 text-white outline-none"
      />

        <input
  required
  type="email"
  name="email"
  value={formData.email}
  onChange={(e) =>
    setFormData({ ...formData, email: e.target.value })
  }
  placeholder="Email"
  className="w-full rounded-xl bg-white/10 p-3 text-white outline-none"
/>

        <input
  required
  type="tel"
  name="phone"
  value={formData.phone}
  onChange={(e) =>
    setFormData({ ...formData, phone: e.target.value })
  }
  placeholder="Phone Number"
  className="w-full rounded-xl bg-white/10 p-3 text-white outline-none"
/>

        <input
  required
  type="text"
  name="city"
  value={formData.city}
  onChange={(e) =>
    setFormData({ ...formData, city: e.target.value })
  }
  placeholder="City"
  className="w-full rounded-xl bg-white/10 p-3 text-white outline-none"
/>
 <select
  name="role"
  value={formData.role}
  onChange={(e) =>
    setFormData({ ...formData, role: e.target.value })
  }
  className="w-full rounded-xl bg-white/10 p-3 text-white outline-none"
>
  <option value="" className="text-black">Select user type</option>
  <option value="Customer" className="text-black">
    Customer
  </option>
  <option value="Retailer" className="text-black">
    Retailer
  </option>
  <option value="Wholesaler" className="text-black">
    Wholesaler
  </option>
</select>

  <input
  type="text"
  name="instagram"
  value={formData.instagram}
  onChange={(e) =>
    setFormData({ ...formData, instagram: e.target.value })
  }
  placeholder="Instagram Username (Optional)"
  className="w-full rounded-xl bg-white/10 p-3 text-white outline-none"
/>

        <button
          type="submit"
          className="w-full bg-[#22C55E] hover:bg-[#16A34A] rounded-xl py-3 text-white font-bold"
        >
          Submit founder request
        </button>

      </form>

    </div>

  </div>
)}
    </div>
  );
};

export default ComingSoon;