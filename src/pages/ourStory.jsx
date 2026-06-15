import React from "react";
import SectionWrapper from "./sectionWrapper";
import { FaRegBuilding } from "react-icons/fa";
import { LuEye } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa";

function OurStory() {
  const aboutData = [
    {
      id: 1,
      icon: <FaRegBuilding />,
      title: "Who We Are",
      desc: (
        <p className="text-gray-700 leading-relaxed">
          <strong>SADHANA GRAMOGEAR PRIVATE LIMITED</strong>, incorporated on{" "}
          <strong>18th Sept 2024</strong> in Prayagraj, Uttar Pradesh, is more
          than just a fashion label — it is a movement to blend{" "}
          <strong className="text-[#ed213a]">ethnic elegance</strong> with{" "}
          <strong className="text-[#ed213a]">modern apparel</strong>.
        </p>
      ),
    },

    {
      id: 2,
      icon: <LuEye />,
      title: "Our Vision",
      desc: (
        <p className="text-gray-700 leading-relaxed">
          To bring premium yet affordable fashion to{" "}
          <strong>Tier 2 and Tier 3 cities</strong>, empowering people to wear
          tradition proudly while embracing{" "}
          <strong className="text-[#ed213a]">global trends</strong>.
        </p>
      ),
    },

    {
      id: 3,
      icon: <FaRegHeart />,
      title: "What We Offer",
      desc: (
        <p className="text-gray-700 leading-relaxed">
          From <strong>Sarees & Lehengas</strong> to{" "}
          <strong>Sherwanis, Kurtas, Jackets & Suits</strong>, Gramogear is
          where{" "}
          <em className="text-[#ed213a] font-medium">
            "Heritage meets Trendsetting Fashion"
          </em>
          .
        </p>
      ),
    },
  ];

  const stats = [
    {
      id: 1,
      number: "2024",
      content: "Year Founded",
    },
    {
      id: 2,
      number: "100+",
      content: "Designs",
    },
    {
      id: 3,
      number: "6+",
      content: "Categories",
    },
    {
      id: 4,
      number: "Tier 2&3",
      content: "Cities Served",
    },
  ];

  return (
    <div id="about" className="py-20 sm:py-28 bg-white relative overflow-hidden"
    >
      
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#ed213a]/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#ed213a]/10 rounded-full translate-y-1/2 -translate-x-1/2 z-0"></div>

      <SectionWrapper id="story" sectionPara="OUR STORY" sectionHeading1="About" sectionHeading2="GramoGear">
        
        <div className="w-24 h-1 bg-gradient-to-r from-[#ed213a] to-[#93291E] mx-auto rounded-full mb-16"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
            
            <div>
              <div className="bg-gradient-to-br from-red-100 to-red-50 rounded-2xl p-8 sm:p-10 space-y-8 shadow hover:shadow-xl transition-all duration-300">
                {aboutData.map((data) => (
                  <div
                    key={data.id}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-pink-200 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-2xl text-[#ed213a]">
                        {data.icon}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-playFair font-bold text-xl text-dark mb-2">
                        {data.title}
                      </h3>

                      {data.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            
            <div className="space-y-8">
              <blockquote className="border-l-4 border-[#ed213a] pl-6 py-2">
                <p className="text-2xl sm:text-3xl italic text-dark leading-relaxed font-cormorant">
                  "Fashion is not just about clothes — it's about carrying your
                  heritage with pride and stepping into the future with
                  confidence."
                </p>
              </blockquote>

              <div className="bg-pink-50/50 rounded-2xl p-8 border border-[#ed213a]/10">
                <h4 className="font-playFair text-lg font-bold mb-4 text-[#ed213a]">
                  Company Details
                </h4>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-[#ed213a] font-semibold min-w-[60px]">
                      CIN:
                    </span>

                    <span className="text-[#1a1a1a]/80">
                      U14109UP2024PTC209356
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[#ed213a] font-semibold min-w-[60px]">
                      Email:
                    </span>

                    <a
                      href="mailto:office.gramogear@gmail.com"
                      className="text-[#ed213a] hover:text-[#c81d32] transition-colors"
                    >
                      office.gramogear@gmail.com
                    </a>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-[#ed213a] font-semibold min-w-[60px] mt-0.5">
                      Office:
                    </span>

                    <span className="text-[#1a1a1a]/80">
                      AZ No. 29 Dandi, Naini, Prayagraj UP – 211008
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>


          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-up">
            {stats.map((item) => (
              <div
                key={item.id}
                className="text-center p-6 bg-pink-50 rounded-2xl hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="font-playFair text-3xl sm:text-4xl font-bold text-[#ed213a] mb-2">
                  {item.number}
                </h3>

                <p className="text-[#6b5e54] text-sm font-medium">
                  {item.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}

export default OurStory;