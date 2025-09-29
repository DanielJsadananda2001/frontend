import  { forwardRef } from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

const Footer = forwardRef<HTMLDivElement>((props, ref) => {
  console.log(props)
  return (
    <footer
    
      className="w-full pt-4 pb-10 text-white"
      ref={ref}
      style={{ background: 'rgba(9, 33, 55, 1)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center px-6 md:px-12">

        {/* Top "Get in touch!" section */}
        <div
          className="mb-12 px-6 py-2 rounded-full text-white font-semibold text-sm md:text-sm text-center"
          style={{ background: 'rgba(255, 255, 255, 0.42)' }}
        >
          Get in touch!
        </div>

        {/* Main footer content */}
        <div className="w-full flex flex-col md:flex-row justify-start items-start md:items-center">
          {/* Left section - image */}
          <div className="flex-shrink-0 mb-6 md:mb-0">
            <img
              src="/images/footer.png"
              alt="Footer"
              className="h-[200px] md:h-[300px] w-auto"
            />
          </div>

          {/* Right section */}
          <div className="flex flex-col gap-8 md:ml-[150px]">
            {/* CONTACT US */}
      <div className="text-left w-full md:w-auto">
  <h2 className="text-white font-semibold mb-4 relative inline-block text-lg md:text-xl">
    CONTACT US
    <span
      className="absolute bottom-0 left-0 h-[2px] rounded-full"
      style={{
        width: '70%',
        background:
          'linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)',
      }}
    ></span>
  </h2>

  <div className="mt-4 text-white text-sm space-y-4 md:space-y-2">
    {/* First row: Email + Phone */}
    <div className="flex flex-wrap gap-6">
      <div className="flex items-center gap-3 w-full md:w-auto">
        <div
          className="flex items-center justify-center rounded-full p-2 flex-shrink-0"
          style={{
            background:
              'linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)',
          }}
        >
          <img src="/images/mail.png" alt="Email" className="h-7 w-7" />
        </div>
        <a
          href="mailto:info@triunetechm.com"
          className="hover:underline truncate"
          style={{ maxWidth: 'calc(100% - 48px)' }}
        >
          info@triunetechm.com
        </a>
      </div>

      <div className="flex items-center gap-3 w-full md:w-auto">
        <div
          className="flex items-center justify-center rounded-full p-2 flex-shrink-0"
          style={{
            background:
              'linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)',
          }}
        >
          <img src="/images/call.png" alt="Phone" className="h-7 w-7" />
        </div>
        <a
          href="tel:+917795961034"
          className="hover:underline truncate"
          style={{ maxWidth: 'calc(100% - 48px)' }}
        >
          +91-7795961034
        </a>
      </div>
    </div>

    {/* Second row: Address */}
    <div className="flex items-center gap-3 mt-2 w-full md:w-auto">
      <div
        className="flex items-center justify-center rounded-full p-2 flex-shrink-0"
        style={{
          background:
            'linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)',
        }}
      >
        <img src="/images/address.png" alt="Address" className="h-7 w-7" />
      </div>
      <a
        href="https://www.google.com/maps/search/?api=1&query=79+Rajanna+Layout,+Hormavu+Agara+Road,+Bangalore+560043"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline truncate"
        style={{ maxWidth: 'calc(100% - 48px)' }}
      >
        #79 Rajanna Layout, Hormavu Agara Road, Bangalore - 560043
      </a>
    </div>
  </div>
</div>







            {/* SOCIAL MEDIA */}
           

{/* SOCIAL MEDIA */}
<div>
  <h2 className="text-white font-semibold mb-2 relative inline-block">
    SOCIAL MEDIA
    <span
      className="absolute bottom-0 left-0 h-[2px] rounded-full"
      style={{
        width: '70%',
        background:
          'linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)',
      }}
    ></span>
  </h2>

  <div className="mt-2 flex gap-4">
    {[
      { icon: <FaFacebookF />, link: 'https://facebook.com' },
      { icon: <FaTwitter />, link: 'https://twitter.com' },
      { icon: <FaLinkedinIn />, link: 'https://linkedin.com' },
      { icon: <FaInstagram />, link: 'https://instagram.com' },
    ].map((social, index) => (
      <a
        key={index}
        href={social.link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center rounded-full p-3 transition-transform transform hover:scale-110"
        style={{
          background:
            'linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)',
        }}
      >
        <span className="text-white text-xl">{social.icon}</span>
      </a>
    ))}
  </div>
</div>

          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 text-center text-sm text-gray-300">
          Copyright © 2024 by Triune TechMentors LLP | All Rights Reserved.
        </div>
      </div>
    </footer>
  );
});

export default Footer;
