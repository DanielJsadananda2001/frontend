import React from "react";
import OurServices from "../OurServices";

const gradientStyle =
  "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)";

const InstitutionFee: React.FC = () => {
  return (
    <>
      <div
        className="w-full mt-[115px] min-h-screen relative bg-cover bg-center flex items-start justify-center"
        style={{ backgroundImage: "url(/images/fee.png)" }}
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
           Institute Fee & Communication Portal and Website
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
           "Our online portal provides a convenient & secure way for parents to manage institute fees, communicate with teachers, and stay updated on Educational Institute activities. With features like online fee payment, attendance tracking, & messaging, our portal streamlines school operations and enhances parent-teacher-student collaboration."
           </p>
          </div>
        </div>
      </div>

      

    <br/>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 md:px-20 mb-12">
  <div className="flex justify-center">
    <img
      src="/images/feebenifits.png"
      alt="Institution Benifits"
      className="w-full max-w-[450px] rounded-lg shadow-lg"
    />
  </div>
  <div className="flex justify-center">
    <img
      src="/images/feekeyfeatures.png"
      alt="sb"
      className="w-full max-w-[450px] rounded-lg shadow-lg"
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
     Discover how our Institute Fee & Communication Portal and Website can transform your institution. Contact us to schedule a demo and explore how we can help you achieve your goals.
    </p>

      {/* Services Section */}
      <div className="mt-12 md:mt-24">
        <OurServices />
      </div>
    </>
  );
};

export default InstitutionFee;
