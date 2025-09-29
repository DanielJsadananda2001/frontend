import React from "react";
import OurProducts from "../OurProducts";
import ContactForDemo from "../ContactForDemo";

const gradientStyle =
  "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)";

const ProductTransitShield: React.FC = () => {
  return (
    <>
      <div
        className="w-full mt-[115px] min-h-screen relative bg-cover bg-center flex items-start justify-center"
        style={{ backgroundImage: "url(/images/product1.png)" }}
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
              Triune TransitShield is an all-in-one school transportation
              management solution that ensures safe, efficient, and transparent
              student travel. It provides parents with real-time tracking,
              intelligent monitoring, and seamless communication, enabling
              better coordination between parents, schools, and transport
              authorities.
            </p>
          </div>
        </div>
      </div>

      {/* Heading */}
      <div className="w-full flex justify-center mt-12">
        <h2 className="text-gray-700 font-semibold mb-8 relative inline-block text-lg sm:text-xl md:text-2xl text-center">
          Smart Mobility Apps
          <span
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-[2px] rounded-full"
            style={{ width: "70%", background: gradientStyle }}
          />
        </h2>
      </div>

      {/* 3 Images in Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-6 md:px-20 mb-12">
        <div className="flex justify-center">
          <img
            src="/images/parentApp.png"
            alt="Parent App"
            className="w-full max-w-[250px] rounded-lg shadow-lg"
          />
        </div>
        <div className="flex justify-center">
          <img
            src="/images/dc.png"
            alt="DC"
            className="w-full max-w-[250px] rounded-lg shadow-lg"
          />
        </div>
        <div className="flex justify-center">
          <img
            src="/images/transport.png"
            alt="Transport"
            className="w-full max-w-[250px] rounded-lg shadow-lg"
          />
        </div>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 md:px-20 mb-12">
  <div className="flex justify-center">
    <img
      src="/images/parentbenifits.png"
      alt="Parent App"
      className="w-full max-w-[450px] rounded-lg shadow-lg"
    />
  </div>
  <div className="flex justify-center">
    <img
      src="/images/dcbenifits.png"
      alt="DC"
      className="w-full max-w-[450px] rounded-lg shadow-lg"
    />
  </div>
  {/* This will automatically wrap to next row */}
  <div className="flex justify-center md:col-span-1">
    <img
      src="/images/transportbenifits.png"
      alt="Transport"
      className="w-full max-w-[450px] rounded-lg shadow-lg"
    />
  </div>
</div>

 {/* Heading */}
      <div className="w-full flex justify-center">
        <h2 className="text-gray-700 font-semibold mb-8 relative inline-block text-lg sm:text-xl md:text-2xl text-center">
          Why choose Us
          <span
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-[2px] rounded-full"
            style={{ width: '70%', background: gradientStyle }}
          />
        </h2>
      </div>

      {/* Why Choose Us Image */}
<div className="flex justify-center px-6 md:px-20 mb-12">
  <img
    src="/images/whychooseus.png"
    alt="Why Choose Us"
    className="w-full md:max-w-[600px] rounded-lg shadow-lg p-4"
  />
</div>

      
<div
  className="flex justify-center px-6 md:px-20 mb-12 cursor-pointer"
  onClick={() => window.open("https://transitshield.triunetechm.com/", "_blank")}
>
  <img
    src="/images/transitapp.png"
    alt="Transit App"
    className="w-full rounded-lg shadow-lg p-4"
  />
</div>

<div className="w-full max-w-5xl mx-auto px-6 md:px-12 mb-12">
  <div className="flex flex-col md:flex-row items-center bg-gray-100 rounded-lg shadow-lg overflow-hidden">
    {/* Left: Image */}
    <div className="w-full md:w-1/2 flex justify-center bg-white p-4">
      <img
        src="/images/brochure.png"
        alt="Brochure"
        className="max-w-[180px] md:max-w-[220px]"
      />
    </div>

    {/* Right: Form */}
    <div className="w-full md:w-1/2 p-6 flex flex-col md:flex-row items-center justify-between">
  <div className="flex flex-col md:flex-row w-full md:w-auto gap-2">
    <input
      type="email"
      placeholder="Enter your email"
      className="flex-grow px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
    />
    <button
      className="px-6 py-2 rounded-lg text-white font-medium"
      style={{ background: "rgba(0, 132, 215, 1)" }}
    >
      Submit
    </button>
  </div>
</div>

  </div>
</div>

<div className="w-full flex justify-center my-12">
  <button
    className="px-8 py-3 rounded-full text-white font-semibold text-lg shadow-lg hover:opacity-90 transition"
    style={{
      background: "linear-gradient(90deg, #0084D7 0%, #C53BF3 100%)",
    }}
  >
    Get Start Today!
  </button>
</div>

<ContactForDemo/>





      {/* Products Section */}
      <div className="mt-12 md:mt-24">
        <OurProducts />
      </div>
    </>
  );
};

export default ProductTransitShield;
