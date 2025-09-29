import React from "react";
import OurServices from "../OurServices";

const gradientStyle =
  "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)";

const Iot: React.FC = () => {
  return (
    <>
      <div
        className="w-full mt-[115px] min-h-screen relative bg-cover bg-center flex items-start justify-center"
        style={{ backgroundImage: "url(/images/iot.png)" }}
      >
        {/* Overlay to darken background slightly */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Top Center Heading */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 text-center z-20">
          <h1
            className="text-white w-[200px] md:w-[300px] text-sm md:text-xl font-bold p-2"
            style={{
              background: gradientStyle,
              borderBottomLeftRadius: "24px",
              borderBottomRightRadius: "24px",
            }}
          >
           Internet of things (IOT)
          </h1>
        </div>

        {/* Left Section: About App */}
        <div className="relative md:mr-[350px] z-10 flex flex-col md:flex-row items-start justify-start mt-24 md:mt-32">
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
                About Service
              </h2>
            </div>

            <p className="text-[8px] md:text-[14px] leading-relaxed ">
          The Internet of Things (IoT) refers to the network of physical devices, vehicles, home appliances, and other items embedded with sensors, software, and connectivity, allowing them to collect and exchange data with other devices and systems over the internet.
           </p>
          </div>
        </div>
      </div>

      

    <br/>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 md:px-20 mb-12">
  <div className="flex justify-center">
    <img
      src="/images/iotbenifits.png"
      alt="Institution Benifits"
      className="w-full max-w-[450px] rounded-lg shadow-lg"
    />
  </div>
  <div className="flex justify-center">
    <img
      src="/images/iotkeyfeatures.png"
      alt="sb"
      className="w-full max-w-[450px] rounded-lg shadow-lg"
    />
  </div>

</div>

{/* 3 Images in Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-6 md:px-20 mb-12">
        <div className="flex justify-center">
          <img
            src="/images/iot1.png"
            alt="iot1"
            className="w-full max-w-[250px] rounded-lg shadow-lg"
          />
        </div>
        <div className="flex justify-center">
          <img
            src="/images/iot2.png"
            alt="iot2"
            className="w-full max-w-[250px] rounded-lg shadow-lg"
          />
        </div>
        <div className="flex justify-center">
          <img
            src="/images/iot3.png"
            alt="iot3"
            className="w-full max-w-[250px] rounded-lg shadow-lg"
          />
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

<p className="text-sm md:text-base mb-2 text-center">
    Discover how Internet of things (IOT) can transform your Organization. Contact us to schedule a demo and explore how we can help you achieve your goals.
    </p>

      {/* Services Section */}
      <div className="mt-12 md:mt-24">
        <OurServices />
      </div>
    </>
  );
};

export default Iot;
