import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from "lucide-react";


const products = [
  { title: 'Triune TransitShield', image: '/images/slit1.png', link: '/products/triunetransitshield' },
  { title: 'Triune Matrimony', image: '/images/slit2.png', link: '/products/triunematrimony' },
  { title: 'Triune ERP', image: '/images/slit3.png', link: '/products/triuneerp' },
  { title: 'Summer Camp', image: '/images/slit4.png', link: '/products/summercamp' },
  { title: 'Edu-Fee Master', image: '/images/slit5.png', link: '/products/edufeemaster' },
  { title: 'Foreign Lang', image: '/images/slit6.png', link: '/products/foriegnlan' },
];


const gradientSectionStyle = {
  background:
    "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)",
  borderTopLeftRadius: "50px",
  borderBottomRightRadius: "50px",
};

const gradientStyle =
    'linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)';


const OurProducts: React.FC = () => {
 
    const [activeIndex, setActiveIndex] = useState<number>();

  // Ensure first card is expanded on mount
  useEffect(() => {
    setActiveIndex(0);
  }, []);


  return (

    <div className='flex flex-col'>
  <div className="relative w-full flex flex-col gap-4 items-center justify-center mb-10 text-center">
  {/* Gradient Heading */}
  <div
    className="h-16 md:h-24 px-6 w-[300px] md:w-[500px] flex items-center justify-center rounded-lg"
    style={gradientSectionStyle}
  >
    <h2 className="text-base md:text-2xl font-extrabold text-white">
      Our Products
    </h2>
  </div>

  {/* Subtitle */}
  <div className="w-full flex justify-center">
    <h2 className="text-gray-700 font-semibold mb-8 relative inline-block text-lg sm:text-xl md:text-2xl">
      Have a Look At our Work
      <span
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-[2px] rounded-full"
        style={{ width: "70%", background: gradientStyle }}
      />
    </h2>
  </div>
</div>

<div className="flex flex-row justify-start md:justify-center items-center gap-4 sm:gap-6 md:gap-12 w-full overflow-x-auto px-4">
  {products.map((product, index) => {
    const isActive = activeIndex === index;

    return (
 <motion.div
  key={index}
  className={`
    relative cursor-pointer overflow-hidden rounded-lg shadow-md flex-shrink-0
    ${activeIndex === index
       ? 'w-[300px] sm:w-[300px] md:w-[400px] h-[200px] sm:h-[250px] md:h-[275px]'
      : 'w-[50px] sm:w-[120px] md:w-[60px] h-[180px] sm:h-[200px] md:h-[275px]'
    }
  `}
  initial={false}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
  onClick={() => setActiveIndex(index)}
  onMouseEnter={() => window.innerWidth >= 768 && setActiveIndex(index)} // Expand on hover for desktop

>

  {/* Image with overlay */}
  <div className="relative w-full h-full rounded-lg overflow-hidden">
  <img
    src="/images/slitExpanded.png"
    alt={product.title}
    className="w-full h-full object-cover"
  />
  <div className="absolute inset-0 bg-black/50 pointer-events-none" />
</div>



  {/* Collapsed vertical title */}
  {!isActive && (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="text-white text-[10px] sm:text-xs font-semibold transform -rotate-90 whitespace-nowrap drop-shadow-lg">
        {product.title}
      </div>
      <img
        src={product.image}
        alt={product.title}
        className="absolute bottom-1 sm:bottom-2 right-1 sm:right-2 w-10 sm:w-12 h-10 sm:h-12 object-contain drop-shadow-md"
      />
    </div>
  )}

  {/* Expanded view */}
  <AnimatePresence>
    {isActive && (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        className="absolute bottom-0 w-full flex flex-col items-center justify-center py-1 sm:py-2"
      >
        <h2 className="text-white text-[10px] md:text-lg sm:text-sm font-bold drop-shadow-lg mb-[60px]">
          {product.title}
        </h2>
        <img
          src={product.image}
          alt={product.title}
          className="w-16 sm:w-[75px] h-16 sm:h-[75px] object-contain mb-[25px] md:mb-[45px] sm:mb-6 drop-shadow-md"
        />
        
   

<a href={product.link} target="_blank" rel="noopener noreferrer">
  <button
    className="flex items-center gap-2 px-4 py-2 rounded-full text-white font-semibold text-xs sm:text-sm"
    style={{
      background: "linear-gradient(90deg, #0084D7 0%, #C53BF3 100%)",
    }}
  >
    Explore More
    <ArrowRight className="w-4 h-4" />
  </button>
</a>

      </motion.div>
    )}
  </AnimatePresence>
</motion.div>


    );
  })}
</div>



      {/* Dots */}
      <div className="flex justify-center mt-6">
        <div
          className="flex gap-2 px-4 py-2 rounded-full"
          
        >
          {products.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeIndex === index ? 'bg-blue-500 scale-125' : 'bg-blue-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurProducts;











