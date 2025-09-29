import React from "react";

const ContactForDemo: React.FC = () => {
  return (
<>
    <p className="text-sm md:text-base mb-2 text-center">
      Contact us to schedule a demo and explore how we can help you achieve your goals.
    </p>
    <div
      className="w-full flex flex-col md:flex-row items-center justify-center px-6 md:px-20 py-12 text-white"
      style={{ backgroundColor: "#00172D" }}
    >
      
      {/* Left side image */}
      <div className="flex justify-center md:w-1/2 mb-8 md:mb-0">
        <img
          src="/images/demo.png"
          alt="Demo"
          className="w-full max-w-[400px] rounded-lg shadow-lg"
        />
      </div>

      {/* Center divider line */}
      <div className="hidden md:block w-[2px] h-[300px] bg-white/30 mx-8"></div>

      {/* Right side form */}
      <div className="md:w-1/2 w-full">
      <h2 className="text-xl md:text-2xl font-bold mb-6 text-center md:text-left">

         {/* Intro Text */}
    

  To schedule a Demo <span style={{ color: "rgba(0, 200, 255, 1)" }}>Contact Us</span>
</h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full px-4 py-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full px-4 py-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <input
            type="email"
            placeholder="Email Id"
            className="w-full px-4 py-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <select className="w-full px-4 py-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-sky-500">
            <option value="">Select Service Type</option>
            <option value="transport">School Transport Management</option>
            <option value="tracking">GPS Tracking</option>
            <option value="safety">Student Safety Solutions</option>
            <option value="custom">Custom Solutions</option>
          </select>
          <textarea
            maxLength={300}
            placeholder="Your Query (max 300 characters)"
            className="w-full px-4 py-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-sky-500"
            rows={4}
          />
          <div className="flex justify-center mt-4">
  <button
    type="submit"
    className="w-[250px] px-6 py-3 rounded-lg text-white font-semibold shadow-lg"
    style={{
      background: "linear-gradient(90deg, #0084D7 0%, #C53BF3 100%)",
    }}
  >
    Submit
  </button>
</div>

        </form>
      </div>
    </div>
    </>
  );
};

export default ContactForDemo;
