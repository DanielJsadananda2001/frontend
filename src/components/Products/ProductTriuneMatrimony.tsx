import React from "react";
import OurProducts from "../OurProducts";


const gradientStyle =
  "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)";

const ProductTriuneMatrimony
: React.FC = () => {
  return (
    <>
      <div
        className="w-full mt-[115px] min-h-screen relative bg-cover bg-center flex items-start justify-center"
        style={{ backgroundImage: "url(/images/product2.png)" }}
      >
        {/* Overlay to darken background slightly */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Top Center Heading */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 text-center z-20">
          <h1
            className="text-white w-[200px] md:w-[250px] text-sm md:text-xl font-bold p-2"
            style={{
              background: gradientStyle,
              borderBottomLeftRadius: "24px",
              borderBottomRightRadius: "24px",
            }}
          >
            Triune TransitShield
          </h1>
        </div>

        {/* Left Section: About App */}
        <div className="relative md:mr-[250px] z-10 flex flex-col md:flex-row items-start justify-start mt-24 md:mt-32">
          <div
            className="bg-white/20 backdrop pr-6 pb-6 md:w-1/3 shadow-lg text-white mb-8 md:mb-0"
            style={{
              borderBottomRightRadius: "48px",
            }}
          >
            <div
              className="w-[100px] md:w-[200px]"
              style={{
                background: gradientStyle,
                borderBottomRightRadius: "24px",
              }}
            >
              <h2 className="text-[10px] md:text-[15px] font-bold text-center">
                About App
              </h2>
            </div>

            <p className="text-[8px] md:text-[14px] leading-relaxed ">
           Triune matrimony website and app is a platform designed to connect Christian singles looking for meaningful relationships, marriage, or companionship. Our platforms provide a safe and secure environment for individuals to create profiles, browse through matches, and communicate with potential partners.
            </p>
          </div>
        </div>

      </div>
      <img
          src="/images/comingsoon.png"
          alt="Coming Soon"
          className="absolute bottom-0 right-0 w-[150px] md:w-[200px] z-10"
        />

    
      {/* Products Section */}
      <div className="mt-12 md:mt-24">
        <OurProducts />
      </div>
    </>
  );
};

export default ProductTriuneMatrimony
;
