import React from 'react'
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoClose } from "react-icons/io5";
import { FiUser } from "react-icons/fi";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/user.context";

const NavBar = () => {

  const navigate = useNavigate();
  const { user, setUser } = useContext(UserContext);

  const [scrolled, setScrolled] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);

  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("role");

  setUser(null);
  setProfileOpen(false);

  navigate("/");
};

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
  const handleResize = () => {
    if (window.innerWidth >= 1024) {
      setMenuOpen(false);
    }
  };

  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);

  return (

    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? "bg-white/95 backdrop-blur-md shadow-lg"
        : "bg-transparent"
    }`}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        <div className='flex items-center justify-between h-16 sm:h-20'>

          <a href="#home" className='flex items-center'>

            <div
              className={`font-playFair font-bold text-2xl sm:text-3xl tracking-wide transition-colors duration-300 ${
                scrolled ? "text-[#ed213a]" : "text-white"
              }`}
            >
              Gramo
              <span className='text-[#ffcc70]'>Gear</span>
            </div>

          </a>

        
          <div className="hidden lg:flex items-center gap-1">
            {[
              "Home",
              "About",
              "Collections",
              "Artisans",
              "Team",
              "Contact",
            ].map((item,index) => (
              <a
                key={`item-${index}`}
                href={`#${item.toLowerCase()}`}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                  scrolled
                    ? "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 text-black hover:text-[#ed213a] hover:bg-[#f8a5ae]/50"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {item}
              </a>
            ))}
          </div>

        <div className="hidden lg:flex items-center relative">
 <button
  onClick={() => setProfileOpen(!profileOpen)}
  className={`flex flex-col items-center mt-1 group transition-all duration-300 hover:scale-105 ${
    scrolled
      ? "text-black hover:text-[#ed213a]"
      : "text-white hover:text-white"
  }`}
>
  <FiUser size={22} />
  <span className="text-sm font-medium">Profile</span>
</button>

{profileOpen && (
  <div className="absolute top-12 right-0 w-44 bg-white rounded-lg shadow-lg border overflow-hidden z-50">
    {user ? (
      <>
        <Link
          to="/profile"
          onClick={() => {
            setProfileOpen(false);
          }}
          className="flex items-center gap-3 w-full rounded-md p-3 text-black hover:text-[#ed213a] hover:bg-[#f8a5ae]/50 transition-colors"
        >
          <FiUser size={22} />
          <span className="text-xl font-medium">My Profile</span>
        </Link>

        <button
          onClick={() => {
            handleLogout();
            setProfileOpen(false);
          }}
          className="flex items-center gap-3 w-full rounded-md p-3 text-black hover:text-[#ed213a] hover:bg-[#f8a5ae]/50 transition-colors"
        >
          <FiUser size={22} />
          <span className="text-xl font-medium">Logout</span>
        </button>
      </>
    ) : (
      <>
        <Link
          to="/register"
          onClick={() => {
            setProfileOpen(false);
          }}
          className="flex items-center gap-3 w-full rounded-md p-3 text-black hover:text-[#ed213a] hover:bg-[#f8a5ae]/50 transition-colors"
        >
          <FiUser size={22} />
          <span className="text-xl font-medium">Register</span>
        </Link>

        <Link
          to="/login"
          onClick={() => {
            setProfileOpen(false);
          }}
          className="flex items-center gap-3 w-full rounded-md p-3 text-black hover:text-[#ed213a] hover:bg-[#f8a5ae]/50 transition-colors"
        >
          <FiUser size={22} />
          <span className="text-xl font-medium">Login</span>
        </Link>
      </>
    )}
  </div>
)}
         </div>

          <div
  className={`fixed top-16 left-0 w-full bg-white z-40 transition-all duration-500 ${
    menuOpen
      ? "translate-y-0"
      : "-translate-y-full opacity-0 pointer-events-none"
  }`}
>
  <div className="flex flex-col items-start gap-2 px-4 pt-3 border-t border-black">
    {[
      "Home",
      "About",
      "Collections",
      "Artisans",
      "Team",
      "Contact",
    ].map((item, index) => (
      <a
        key={index}
        href={`#${item.toLowerCase()}`}
        onClick={() => setMenuOpen(false)}
        className="text-xl font-medium w-full rounded-md block p-3 text-black hover:text-[#ed213a] hover:bg-[#f8a5ae]/50 transition-colors"
      >
        {item}
      </a>
    ))}

    {user ? (
  <>
    <Link
      to="/profile"
      onClick={() => setMenuOpen(false)}
      className="flex items-center gap-3 w-full rounded-md p-3 text-black hover:text-[#ed213a] hover:bg-[#f8a5ae]/50 transition-colors"
    >
      <FiUser size={22} />
      <span className="text-xl font-medium">My Profile</span>
    </Link>

    <button
      onClick={() => {
        handleLogout();
        setMenuOpen(false);
      }}
      className="flex items-center gap-3 w-full rounded-md p-3 text-black hover:text-[#ed213a] hover:bg-[#f8a5ae]/50 transition-colors"
    >
      <FiUser size={22} />
      <span className="text-xl font-medium">Logout</span>
    </button>
  </>
) : (
  <>
    <Link
      to="/register"
      onClick={() => setMenuOpen(false)}
      className="flex items-center gap-3 w-full rounded-md p-3 text-black hover:text-[#ed213a] hover:bg-[#f8a5ae]/50 transition-colors"
    >
      <FiUser size={22} />
      <span className="text-xl font-medium">Register</span>
    </Link>

    <Link
      to="/login"
      onClick={() => setMenuOpen(false)}
      className="flex items-center gap-3 w-full rounded-md p-3 text-black hover:text-[#ed213a] hover:bg-[#f8a5ae]/50 transition-colors"
    >
      <FiUser size={22} />
      <span className="text-xl font-medium">Login</span>
    </Link>
  </>
)}

  </div>
</div>

          <button
  onClick={() => setMenuOpen(!menuOpen)}
  className={`lg:hidden p-2 ${
    scrolled ? "text-black" : "text-white"
  }`}
>
  {menuOpen ? <IoClose size={30} /> : <RxHamburgerMenu size={30} />}
</button>
        </div>

      </div>

    </nav>
  )
}

export default NavBar