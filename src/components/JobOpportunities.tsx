import React from "react";
import { ArrowRight } from "lucide-react";

const jobs = [
  {
    title: "CUSTOMER SUPPORT",
    years: "2 YRS",
    description:
      "Provide exceptional service to our customers by responding to inquiries, resolving issues, and addressing concerns in a timely and professional manner.",
    link: "/careers/customer-support",
  },
  {
    title: "BUSINESS EXECUTIVE",
    years: "5 YRS",
    description:
      "Drive business growth and strategy by leading cross-functional teams, developing and implementing business plans, and fostering key relationships with clients and stakeholders.",
    link: "/careers/business-executive",
  },
  {
    title: "DIGITAL MARKETING",
    years: "3 YRS",
    description:
      "Develop and execute online marketing strategies to drive brand awareness and conversions. Manage digital campaigns across social media, email, and paid advertising channels.",
    link: "/careers/digital-marketing",
  },
  {
    title: "GRAPHIC DESIGNER",
    years: "3 YRS",
    description:
      "Create visually appealing designs for various mediums, including digital and print. Develop concepts, graphics, and visual elements that align with brand identity. Design logos, brochures, websites, and other marketing materials.",
    link: "/careers/graphic-designer",
  },
  {
    title: "APP DEVELOPER",
    years: "2 YRS",
    description:
      "Design, develop, and test mobile applications for various platforms. Create user-friendly and high-performance apps that meet client requirements.",
    link: "/careers/app-developer",
  },
];

const gradientSectionStyle = {
  background:
    "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)",
  borderTopLeftRadius: "50px",
  borderBottomRightRadius: "50px",
};
const JobOpportunities: React.FC = () => {
  return (

    <>
    <div className="w-full px-6 py-10 flex flex-col items-center">
      {/* Gradient Heading */}
     <div
        className="h-16 md:h-24 px-6 w-[300px] md:w-[500px] flex items-center justify-center rounded-lg mb-6"
        style={gradientSectionStyle}
      >
        <h2 className="text-base md:text-2xl font-extrabold text-white">Job Opportunities</h2>
      </div>

      {/* Subheading */}
      <h2 className="text-xl md:text-2xl font-bold mb-8 text-center">
        Some opportunities for you to explore
      </h2>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl ">
  {jobs.map((job, index) => (
    <a key={index} href={job.link} className="no-underline">
      <div className="group bg-white rounded-xl shadow-md p-6 flex flex-col justify-between transition-all duration-300">
        {/* Title row */}
        <div className="flex justify-between items-center mb-4">
          <h3
            className="font-bold text-sm md:text-base transition-colors duration-300"
            style={{ color: "rgba(9, 142, 231, 1)" }}
          >
            {job.title}
          </h3>
          <span className="text-xs md:text-sm font-semibold">{job.years}</span>
        </div>

        {/* Description */}
        <p className="text-sm mb-6">{job.description}</p>

        {/* Footer */}
        <div className="flex justify-between items-center">
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full transition-colors duration-300"
            style={{ color: "rgba(0, 183, 73, 1)" }}
          >
            FULL TIME
          </span>

          {/* Apply button (hidden until hover) */}
          <button className="hidden group-hover:flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-black text-white transition">
            Apply Now <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Custom hover style */}
        <style>
          {`
            .group:hover {
              background: linear-gradient(90deg, #052187 0%, #00C8FF 100%);
              color: white;
            }
            .group:hover h3,
            .group:hover span,
            .group:hover p {
              color: white !important;
            }
          `}
        </style>
      </div>
    </a>
  ))}
</div>

    </div>



    </>
  );


};


export default JobOpportunities;
