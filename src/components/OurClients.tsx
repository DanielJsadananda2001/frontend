import React from "react";

const gradientStyle =
  "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)";

const OurClients: React.FC = () => {
  return (
    <>
      <div className="relative w-full  text-white overflow-hidden">
        {/* Content Wrapper */}
        <div
          className="relative h-full text-center py-12 px-6 md:px-12"
          style={{
            background: "rgba(22, 45, 66, 1)",
          }}
        >
          {/* Small Heading */}
          <div className="w-full flex justify-center">
            <h2 className="text-white font-semibold mb-8 relative inline-block text-lg sm:text-xl md:text-2xl text-center">
              What We Do!
              <span
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-[2px] rounded-full"
                style={{ width: "70%", background: gradientStyle }}
              />
            </h2>
          </div>

          {/* Paragraph */}
          <p className="text-sm text-gray-200 leading-relaxed md:line-clamp-6">
            <span className="text-white font-bold">Triune TechMentors</span> is
            a leading provider of innovative software solutions, specializing in
            designing, developing, and delivering high-quality software products
            and services. We leverage cutting-edge technologies and agile
            methodologies to drive digital transformation and empower businesses
            to achieve their goals. Our team of expert developers, designers,
            and engineers collaborate to create tailored solutions that meet the
            unique needs of our clients, fostering growth, efficiency, and
            success.
          </p>
        </div>





      </div>
    </>
  );
};

export default OurClients;
