// src/components/ClientsPartners.tsx
import React from "react";
import { motion } from "framer-motion";

// Company data
const companies = [
  {
    logo: "/images/card1.png",
    name: "Bishop Cottons Boys School, Bangalore",
  },
  {
    logo: "/images/card2.png",
    name: "Bishop Cottons Girls School, Bangalore",
  },
  {
    logo: "/images/card3.png",
    name: "iTriangle Infotech",
  },
  {
    logo: "/images/card4.png",
    name: "Gigin Technologies",
  },
  {
    logo: "/images/card5.png",
    name: "Franks Hotdog",
  },
   {
    logo: "/images/card6.png",
    name: "Amazon Web Services",
  },
   {
    logo: "/images/card7.png",
    name: "Bangalore International School",
  },
   {
    logo: "/images/card8.png",
    name: "Electrono Solutions Pvt. Ltd.",
  },
   {
    logo: "/images/card9.png",
    name: "Crossing Language Barriers",
  },
   {
    logo: "/images/card10.png",
    name: "RNS Institute of Technology",
  },
   {
    logo: "/images/card10.png",
    name: "Mathrusri Ramabai Ambedkar Dental College and Hospital",
  },
];

const gradientSectionStyle = {
  background:
    "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)",
  borderTopLeftRadius: "50px",
  borderBottomRightRadius: "50px",
};

const ClientsPartners: React.FC = () => {
  return (
    <div className="w-full bg-white py-12 flex flex-col items-center overflow-hidden">
      {/* Heading */}
      <div
        className="relative h-16 w-[300px] md:h-24 md:w-[500px] flex items-center justify-center rounded-lg mb-10"
        style={gradientSectionStyle}
      >
        <h2 className="text-base md:text-2xl font-extrabold text-white">
          Our Prestigious Clients & Partners
        </h2>
      </div>

      {/* Scrolling Cards */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-6"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            ease: "linear",
            duration: 20,
            repeat: Infinity,
          }}
        >
          {/* Double list for seamless loop */}
          {[...companies, ...companies].map((company, idx) => (
            <div
              key={idx}
              className="min-w-[200px] md:min-w-[240px] h-[160px] flex flex-col items-center justify-center rounded-xl shadow-lg p-4"
              style={{
                background:
                  "linear-gradient(180.17deg, #FFFFFF 21.63%, #E5FAFF 99.85%)",
              }}
            >
              <img
                src={company.logo}
                alt={company.name}
                className="w-16 h-16 object-contain mb-3"
              />
              <p className="text-center text-sm md:text-base font-semibold text-gray-800">
                {company.name}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default ClientsPartners;
