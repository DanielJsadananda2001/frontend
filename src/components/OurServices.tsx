import React, { useEffect, useState, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface Service {
  title: string;
  description: string;
  image: string;
}

interface Service {
  title: string;
  description: string;
  image: string;
  link: string; // new field for navigation
}

const services: Service[] = [
  {
    title: "School / College Management Software",
    description:
      "Our School/College Management Software is designed to streamline administrative tasks, enhance communication, and improve student outcomes. Our comprehensive solution covers various aspects of institution management.",
    image: "/images/service1.png",
    link: "/services/school-management",
  },
  {
    title: "Mobile App Development",
    description:
      "Mobile app development is the process of creating software applications for mobile devices, such as smartphones and tablets. It involves designing, building, testing, and deploying apps that provide a seamless user experience.",
    image: "/images/service2.png",
    link: "/services/mobile-app",
  },
  {
    title: "Magazine / Brochure Design & Printing",
    description:
      "School Magazine, Brochure design and printing services for magazines and brochures. Our team creates visually appealing and informative materials that showcase your school's achievements, events, and stories.",
    image: "/images/service3.png",
    link: "/services/magazine-brochure",
  },
  {
    title: "Institution Fee & Communication Portal and Website",
    description:
      "Institution Fee & Communication Portal and Website provide a comprehensive platform for institutions to manage fee payments, enhance communication, and engage with stakeholders.",
    image: "/images/service4.png",
    link: "/services/fee-portal-website",
  },
  {
    title: "Computer / Laptop/ CCTV & Lab Equipments",
    description:
      "High-quality computer, laptop, CCTV, and lab equipment solutions for educational institutions. Our products enhance learning, improve security, and support hands-on training. From desktops and laptops to advanced surveillance systems and science lab equipment, we offer a comprehensive range of solutions.",
    image: "/images/service5.png",
    link: "/services/computer-lab-equipment",
  },
  {
    title: "Staff Recruitment",
    description:
      "Staff recruitment is the process of identifying, attracting, and hiring the best talent to fill job openings within an organization. It involves creating a positive candidate experience, showcasing the company's employer brand, and selecting candidates who fit the company's culture and values.",
    image: "/images/service6.png",
    link: "/services/staff-recruitment",
  },
  {
    title: "Employee Background Verification",
    description:
      "Employee Background Verification service conducts thorough checks on potential employees to ensure credibility and reliability. We verify identity, employment history, education, and criminal records to mitigate risks.",
    image: "/images/service7.png",
    link: "/services/background-verification",
  },
    {
    title: "Emerging Technology Training",
    description:
      "Stay ahead of the curve with our emerging technology training programs, designed to equip you with the skills and knowledge needed to thrive in a rapidly evolving tech landscape.",
    image: "/images/service11.png",
    link: "/services/emerging-tech-training",
  },
  {
    title: "Foreign Language Lab (French, German etc)",
    description:
      "Our Foreign Language Lab provides an immersive language learning experience through interactive software, audio-visual tools, and real-time practice. Students can improve their speaking, listening, reading, and writing skills in a foreign language.",
    image: "/images/service12.png",
    link: "/services/foreign-language-lab",
  },
   {
    title: "Psychometric based Scientific Career Counselling",
    description:
      "Our Psychometric-based Career Counselling & Guidance helps individuals discover their strengths, interests, and aptitudes through scientifically validated assessments. Personalized guidance enables informed career choices, aligning with their unique profile.",
    image: "/images/service13.png",
    link: "/services/psychometric-counselling",
  },
  {
    title: "Digital Marketing",
    description:
      "Digital marketing is the promotion of products, brands, or services using digital channels such as search engines, social media platforms, email, and websites. It involves using digital tools and techniques to reach, engage, and convert target audiences.",
    image: "/images/service8.png",
    link: "/services/digital-marketing",
  },
   {
    title: "Consulting",
    description:
      "Job consulting is a specialized service that provides expert guidance and support to individuals seeking employment or career transition. Job consultants work with clients to identify their strengths, skills, and interests, and develop personalized strategies to achieve their career goals.",
    image: "/images/service10.png",
    link: "/services/consulting",
  },
  {
    title: "Internet of Things (IoT)",
    description:
      "The Internet of Things (IoT) refers to the network of physical devices, vehicles, home appliances, and other items embedded with sensors, software, and connectivity, allowing them to collect and exchange data with other devices and systems over the internet.",
    image: "/images/service9.png",
    link: "/services/iot",
  },
 

  
 
];


const CARD_WIDTH = 310;
const gradientSectionStyle = {
  background:
    "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)",
  borderTopLeftRadius: "50px",
  borderBottomRightRadius: "50px",
};

const OurServices: React.FC = () => {
  const controls = useAnimation();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [manualOffset, setManualOffset] = useState(0);
  const [autoOffset, setAutoOffset] = useState(0);
  const frameRef = useRef<number | null>(null);

  // duplicate for seamless infinite scroll
  const loopedServices = [...services, ...services];

  const startAutoSlide = () => {
    const totalWidth = CARD_WIDTH * services.length;

    const animate = () => {
      setAutoOffset(prev => {
        let next = prev + 1.5; // speed
        if (next >= totalWidth) next = 0;
        controls.set({ x: -(next + manualOffset) });
        return next;
      });

      frameRef.current = requestAnimationFrame(animate);
      console.log(autoOffset)
    };

    frameRef.current = requestAnimationFrame(animate);
  };

  const stopAutoSlide = () => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, [manualOffset]);

  const handleNext = () => {
    let newManual = manualOffset + CARD_WIDTH;
    if (newManual >= CARD_WIDTH * services.length) newManual = 0;
    setManualOffset(newManual);
  };

  const handlePrev = () => {
    let newManual = manualOffset - CARD_WIDTH;
    if (newManual < 0) newManual = CARD_WIDTH * (services.length - 1);
    setManualOffset(newManual);
  };

  return (
    <div className="w-full flex flex-col items-center px-4 py-10 overflow-hidden">
      {/* Heading */}
      <div
        className="h-16 md:h-24 px-6 w-[300px] md:w-[500px] flex items-center justify-center rounded-lg mb-6"
        style={gradientSectionStyle}
      >
        <h2 className="text-base md:text-2xl font-extrabold text-white">Our Services</h2>
      </div>

      {/* Carousel */}
     <div className="relative w-full overflow-hidden md:min-h-[420px]">
  <motion.div className="flex" animate={controls}>
    {loopedServices.map((service, index) => {
      const isHovered = hoveredIndex === index % services.length;

      return (
        <motion.div
          key={service.title + index}
          className="flex-shrink-0 w-[150px] h-[200px] md:w-[300px] md:h-[350px] rounded-xl shadow-lg relative mx-2 cursor-pointer overflow-hidden"
          onMouseEnter={() => {
            setHoveredIndex(index % services.length);
            stopAutoSlide(); // pause auto-slide
          }}
          onMouseLeave={() => {
            setHoveredIndex(null);
            startAutoSlide(); // resume auto-slide
          }}
          // ✅ On mobile: click directly navigates
          onClick={() => {
            if (window.innerWidth < 768) {
              window.location.href = service.link;
            }
          }}
        >
          <div
            className="w-full h-full rounded-xl relative"
            style={{
              background: isHovered
                ? "rgba(22,45,66,1)"
                : "linear-gradient(156.95deg, #FFFFFF 14.93%, #9DE4F7 91.52%)",
            }}
          >
            {/* Image */}
            <motion.img
              src={service.image}
              alt={service.title}
              className="object-contain absolute"
              animate={{
                top: isHovered ? 10 : "50%",
                left: isHovered ? 10 : "50%",
                width: isHovered ? 60 : 100,
                height: isHovered ? 60 : 100,
                x: isHovered ? 0 : "-50%",
                y: isHovered ? 0 : "-50%",
              }}
              transition={{ duration: 0.5 }}
            />

            {/* Title */}
            <motion.h3
              className="text-white font-semibold absolute pr-2"
              style={{ left: 80 }}
              animate={{
                top: isHovered ? 10 : "85%",
                x: isHovered ? 0 : "-50%",
                fontSize: isHovered ? "12px" : "16px",
              }}
              transition={{ duration: 0.5 }}
            >
              {service.title}
            </motion.h3>

            {/* Bottom info section */}
            {!isHovered && (
              <div
                className="absolute bottom-0 w-full rounded-b-xl px-4 flex flex-col justify-center text-white"
                style={{ background: "rgba(27,27,27,0.96)", height: "80px" }}
              >
                <h3 className="text-[10px] sm:text-base font-semibold">
                  {service.title}
                </h3>
              </div>
            )}

            {/* Hover section (desktop only) */}
            {isHovered && (
              <>
                <motion.div
                  className="absolute top-[115px] left-[80px] right-4 overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-white text-sm line-clamp-3">
                    {service.description}
                  </p>
                </motion.div>

                <a
                  href={service.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:block" // ✅ only visible on desktop
                >
                  <motion.button
                    className="absolute flex items-center gap-2 px-4 py-2 rounded-full text-white font-semibold text-xs sm:text-sm"
                    style={{
                      top: 200,
                      left: 80,
                      background:
                        "linear-gradient(90deg, #0084D7 0%, #C53BF3 100%)",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    Explore More
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </a>
              </>
            )}
          </div>
        </motion.div>
      );
    })}
  </motion.div>

  {/* Navigation */}
  <div className="flex justify-between w-full px-4 absolute top-[150px] md:top-[375px]">
    <button
      onClick={handlePrev}
      className="bg-blue-500 text-white font-semibold px-4 py-2 rounded-full hover:bg-blue-600"
    >
      &lt;
    </button>
    <button
      onClick={handleNext}
      className="bg-blue-500 text-white font-semibold px-4 py-2 rounded-full hover:bg-blue-600"
    >
      &gt;
    </button>
  </div>
</div>

    </div>
  );
};

export default OurServices;
