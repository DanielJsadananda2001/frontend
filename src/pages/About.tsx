import React from "react";

const gradientHeadingStyle = {
  background: "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)",
  borderTopLeftRadius: "50px",
  borderBottomRightRadius: "50px",
};

const About: React.FC = () => {
  return (
    <>
    <div className="relative top-[80px] w-full px-6 py-10 flex flex-col items-center">
      
      {/* Main Heading */}
      <div
        className="h-16 md:h-24 px-6 w-[300px] md:w-[500px] flex items-center justify-center rounded-lg mb-6"
        style={gradientHeadingStyle}
      >
        <h2 className="text-base md:text-2xl font-extrabold text-white">
          About Our Company
        </h2>
      </div>

      {/* About Text */}
     <div className="w-full flex justify-center px-4">
  <p className="text-sm md:text-base w-full max-w-7xl text-justify mb-8">
    Welcome to <span style={{
      background: "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      display: "inline"
    }}>Triune TechMentors</span>, your trusted partner in the dynamic world of technology. Headquartered in the vibrant tech hub of Bangalore, we are a leading software product and service-based company dedicated to delivering innovative solutions that empower businesses and individuals alike. At <span style={{
      background: "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      display: "inline"
    }}>Triune TechMentors</span>, we believe in harnessing the power of technology to drive meaningful change and foster growth. With a passionate team of experts and a commitment to excellence, we strive to exceed expectations and deliver unparalleled value to our clients. Our comprehensive range of services includes cutting-edge software development, tailored IT solutions, and top-notch consulting services. Whether you’re a startup looking to launch your first product or an established enterprise seeking to optimize your operations, we’ve got you covered. What sets us apart is our unwavering focus on customer satisfaction and our relentless pursuit of excellence. We take the time to understand your unique needs and challenges, and we work closely with you every step of the way to ensure your success. But we’re more than just a technology company – we’re a community of innovators, collaborators, and problem solvers. We believe in the power of teamwork and collaboration, and we’re always striving to push the boundaries of what’s possible. Join us on this exciting journey as we continue to shape the future of technology together. Whether you’re looking to transform your business or embark on a new digital adventure, <span style={{
      background: "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      display: "inline"
    }}>Triune TechMentors</span> is here to help you succeed.
  </p>
</div>



      {/* Small Gradient Heading */}
      <div
        className="px-4 py-2 rounded mb-6"
        style={{ background: "linear-gradient(90deg, #052187 0%, #00C8FF 100%)" }}
      >
        <h3 className="text-white text-lg md:text-xl font-semibold text-center">
          Let’s build something incredible together.
        </h3>
      </div>



<div className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center items-center ">
     <img src="/images/about1.png" alt="About 1" className="w-full md:w-[300px] rounded-lg shadow-md" />
      <img src="/images/about2.png" alt="About 2" className="w-full md:w-[300px] rounded-lg shadow-md" /> 
      <img src="/images/about3.png" alt="About 3" className="w-full md:w-[300px] rounded-lg shadow-md" /> 
      </div>


    </div>
<br/><br/><br/>

</>
  );
};

export default About;
