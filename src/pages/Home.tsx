import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IndustriesWeServe from '../components/IndustriesWeServe';
import OurClients from '../components/OurClients';
import ClientsPartners from '../components/ClientPartners';
import OurProducts from '../components/OurProducts';
import OurServices from '../components/OurServices';
import JobOpportunities from '../components/JobOpportunities';


const banners = [
  '/images/banner1.png',
  '/images/banner2.png',
  '/images/banner3.png',
];

const services = [
  'Software Development',
  'Mobile Development',
  'Consulting',
  'Training',
  'Digital Marketing',
  'Support',
];

// Gradient background + circle border radius for service
const gradientStyle = {
  background: 'linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)',
  borderTopLeftRadius: '24px',   // smaller top-left radius
  borderBottomRightRadius: '24px', // smaller bottom-right radius
};


// Gradient style for text
const gradientTextStyle = {
  background: 'rgba(9, 142, 231, 1)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  display: 'inline-block', // ensures background color applies correctly
  padding: '0 4px', // optional, adds slight spacing around text
};

interface HomeProps {
  careersRef: React.RefObject<HTMLDivElement>;
}

const Home: React.FC<HomeProps> = ({  careersRef }) => {
 

  const [currentBanner, setCurrentBanner] = useState<number>(0);
  const [activeService, setActiveService] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService(prev => (prev + 1) % services.length);
      setCurrentBanner(prev => {
        let next = prev;
        while (next === prev) {
          next = Math.floor(Math.random() * banners.length);
        }
        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);



  return (
    <>
      <div className="relative w-full min-h-screen overflow-hidden">
        {/* Banner Section */}
        <AnimatePresence>
          <motion.img
            key={currentBanner}
            src={banners[currentBanner]}
            alt={`Banner ${currentBanner + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute top-0 left-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Dark overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-60" />

        {/* Overlay content */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-white drop-shadow-lg mb-8 leading-snug">
            We are here to <span style={gradientTextStyle}>Enhance</span> your <span style={gradientTextStyle}>Business</span> through
          </h1>

          {/* Services */}
          <div
            className="relative h-16 w-[300px] md:h-24 md:w-[500px] flex items-center justify-center"
            style={gradientStyle}
          >
            {services.map((service, index) => (
              <AnimatePresence key={service}>
                {activeService === index && (
                  <motion.div
                    key={service}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -50 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 flex items-center justify-center text-3md md:text-3xl font-extrabold text-white px-6 py-2"
                  >
                    {service}
                  </motion.div>
                )}
              </AnimatePresence>
            ))}
          </div>
        </div>
      </div>

      <IndustriesWeServe />
      <OurClients />
      <ClientsPartners />

      {/* Attach refs */}
        <OurProducts />
        <OurServices />
      

      <div ref={careersRef}>
        <JobOpportunities />
      </div>
    </>
  );
};


export default Home;
