import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Slide {
  image: string;
  title: string;
  description: string;
}

const slides: Slide[] = [
  {
    image: '/images/industry1.png',
    title: 'Education & Learning',
    description:
      'We design and develop e-learning platforms, virtual classrooms, and educational management systems that engage learners and enhance teaching methods. Our solutions are scalable, interactive, and customized to your institution’s needs.',
  },
  {
    image: '/images/industry2.png',
    title: 'Internet of Things - IOT',
    description:
      'We empower travel agencies and hospitality businesses with custom booking platforms, hotel management systems, and travel itinerary apps, enhancing guest experiences and improving operational efficiency.',
  },
  {
    image: '/images/industry3.png',
    title: 'E-Commerce',
    description:
      'From startups to established brands, we create robust e-commerce platforms that drive sales and offer seamless shopping experiences. Our services include custom online stores, payment gateway integration, and inventory management systems.',
  },
  {
    image: '/images/industry4.png',
    title: 'Logistics & Supply Chain',
    description:
      'We help logistics companies optimize operations with real-time tracking systems, inventory management, and automated workflows. Our technology solutions improve efficiency, reduce costs, and provide greater visibility into your supply chain.',
  },
  {
    image: '/images/industry5.png',
    title: 'Health Care',
    description:
      'We build secure and compliant healthcare software solutions that enhance patient care, improve operational efficiency, and ensure seamless data management. Our expertise includes telemedicine apps, electronic health records (EHR), and patient management systems.',
  },
  {
    image: '/images/industry6.png',
    title: 'Banking',
    description:
      'Our finance solutions include secure, scalable platforms for online banking, investment management, and payment processing. We ensure compliance with industry regulations while delivering user-friendly financial tools for businesses and consumers alike.',
  },
];

const IndustriesWeServe: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);


  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const startAutoSlide = () => {
    if (intervalRef.current) return; // already running
    intervalRef.current = setInterval(() => {
      nextSlide();
    }, 4000);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide(); // cleanup on unmount
  }, []);

  const gradientStyle =
    'linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)';

  return (
    <section
      className="h-[600px] md:h-[400px] w-full max-w-5xl mx-auto my-12 rounded-lg relative overflow-hidden"
      style={{
        background:
          'linear-gradient(180.34deg, #FFFFFF 9.92%, rgba(29, 206, 255, 0.27) 200.11%)',
        borderImageSlice: 1,
        borderImageSource: 'linear-gradient(90deg, #00A8D7 0%, #0351AA 100%)',
      }}
      onMouseEnter={stopAutoSlide}
      onMouseLeave={startAutoSlide}
    >
      <div
        className="top-0 left-0 w-full"
        style={{
          height: '15px',
          background: 'linear-gradient(90deg, #052187 0%, #00C8FF 100%)',
        }}
      ></div>

      {/* Heading */}
      <div className="w-full flex justify-center">
        <h2 className="text-gray-700 font-semibold mb-8 relative inline-block text-lg sm:text-xl md:text-2xl text-center">
          Industries We Serve
          <span
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-[2px] rounded-full"
            style={{ width: '70%', background: gradientStyle }}
          />
        </h2>
      </div>

      {/* Slider */}
      <div className="relative w-full">
        <AnimatePresence mode="wait">
          {slides.map(
            (slide, index) =>
              index === currentSlide && (
                <motion.div
                  key={index}
                  className="flex flex-col md:flex-row items-center gap-4 md:gap-12"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.8 }}
                >
                  {/* Left Image */}
                  <div className="flex-shrink-0 w-full md:w-1/2 flex justify-start">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full ml-0 max-w-[300px] h-auto rounded-lg shadow-lg object-contain"
                    />
                  </div>

                  {/* Right Description */}
                  <div className="flex flex-col w-full md:w-1/2 px-2 md:px-0 mt-4 md:mt-0 text-center md:text-left">
                    <p className="text-gray-700 text-base sm:text-base md:text-base">
                      {slide.description}
                    </p>
                  </div>
                </motion.div>
              )
          )}
        </AnimatePresence>

        {/* Slide Title, Indicators & Buttons */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-full flex flex-col items-center">
          {/* Slide Title */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0351AA] mb-2 text-center">
            {slides[currentSlide].title}
          </h3>

          {/* Slide Indicators */}
          <div className="flex gap-2 justify-center mb-4">
            {slides.map((_, index) => (
              <motion.div
                key={index}
                className="h-1 rounded-full"
                animate={{ width: currentSlide === index ? 24 : 12 }}
                transition={{ duration: 0.5 }}
                style={{ background: gradientStyle }}
              />
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="absolute w-full top-0 left-0 flex justify-between px-4 md:px-6 mt-16">
            <button
              onClick={prevSlide}
              className="px-3 py-1 rounded-full font-bold text-white"
              style={{ background: gradientStyle }}
            >
              &lt;
            </button>
            <button
              onClick={nextSlide}
              className="px-3 py-1 rounded-full font-bold text-white"
              style={{ background: gradientStyle }}
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesWeServe;
