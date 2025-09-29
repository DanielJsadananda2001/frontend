import { Routes, Route  } from "react-router-dom";
import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./pages/About";
import { useRef } from "react";
import ProductTransitShield from "./components/Products/ProductTransitShield";
import ProductTriuneMatrimony from "./components/Products/ProductTriuneMatrimony";
import ProductTriuneErp from "./components/Products/ProductTriuneErp";
import ProductSummerCamp from "./components/Products/ProductSummerCamp";
import ProductEduFeeMaster from "./components/Products/ProductEduFeeMaster"
import ProductForeignLang from "./components/Products/ProductForeignLang";
import SchoolMangement from "./components/Services/SchoolMangement";
import MobileAppDevelopment from "./components/Services/MobileAppDevelopment";
import Magazine from "./components/Services/Magazine";
import InstitutionFee from "./components/Services/InstitutionFee";
import Computer from "./components/Services/Computer";
import StaffReq from "./components/Services/StaffReq";
import Verification from "./components/Services/Verification";
import Technology from "./components/Services/Technology";
import Foreign from "./components/Services/Foreign";
import Counselling from "./components/Services/Counselling";
import DigitalMarketing from "./components/Services/DigitalMarketing";
import Consulting from "./components/Services/Consulting";
import Iot from "./components/Services/Iot";
import Carriers from "./pages/Carriers";

// Define buttons
const customerSupportButtons = [
  {
    title: "Customer Support",
    bgGradient: "linear-gradient(98.99deg, #FF150D 43.17%, #990C08 99.77%)",
    topLeftRadius: "24px",
    bottomRightRadius: "24px",
  },
  {
    title: "Currently Remote",
    legend: "Work Location",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
  {
    title: "1-3 yrs",
    legend: "Exp-Level",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
  {
    title: "Full Time",
    legend: "Job Type",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
];

// Paragraph cards
const customerSupportCards = [
  {
    title: "About Us",
    content:
      "We are a software product development startup company offering innovative solutions across industries. We are committed to delivering exceptional service and building long-lasting relationships with our clients. To maintain our high standards of customer satisfaction, we are looking for a dedicated Customer Support Specialist to join our team. If you have a passion for helping others and resolving technical issues, we want to hear from you!",
  },
  {
    title: "Job Description",
    content:
      "As a Customer Support Specialist at Triune TechMentors LLP, you will be the first point of contact for our clients, ensuring that their queries and issues are addressed efficiently and professionally. You will play a critical role in maintaining customer satisfaction by providing timely, accurate, and empathetic support. This role requires excellent communication skills, problem-solving abilities, and a customer-first mindset.",
  },
];

// Bullet cards
const customerSupportBulletCards = [
  {
    title: "Key Responsibilities",
    bullets: [
      "Respond to customer inquiries via email, phone, and chat in a prompt and courteous manner.",
      "Collect customer feedback and identify areas for product or service improvement.",
      "Maintain a positive, empathetic, and professional attitude toward customers at all times.",
      "Continuously strive to improve customer satisfaction and support processes.",
    ],
  },
  {
    title: "Qualifications",
    bullets: [
      "Bachelor’s degree in Business, Communications, or a related field.",
      "1-3 years of experience in customer support, help desk, or a related role.",
      "Strong written and verbal communication skills.",
      "Experience using customer support software (e.g., Zendesk, Freshdesk, or similar).",
      "Familiarity with CRM systems for tracking customer interactions.",
      "Patience, empathy, and a passion for helping others.",
    ],
  },
  {
    title: "Nice to Have",
    bullets: [
      "Excellent interpersonal skills with a focus on customer satisfaction.",
      "Problem-solving mindset with a proactive approach.",
      "Strong attention to detail.",
      "Ability to work independently as well as in a team.",
      "Willingness to learn and adapt to new systems and processes.",
    ],
  },
  {
    title: "Must Have",
    bullets: [
      "Excellent interpersonal skills with a focus on customer satisfaction.",
      "Problem-solving mindset with a proactive approach.",
      "Strong attention to detail.",
      "Ability to work independently as well as in a team.",
      "Willingness to learn and adapt to new systems and processes.",
    ],
  },
];



// Define buttons
const businessExecButtons = [
  {
    title: "Business Development Executive",
    bgGradient: "linear-gradient(98.99deg, #FF150D 43.17%, #990C08 99.77%)",
    topLeftRadius: "24px",
    bottomRightRadius: "24px",
  },
  {
    title: "Currently Remote",
    legend: "Work Location",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
  {
    title: "1-4 yrs",
    legend: "Exp-Level",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
  {
    title: "Full Time",
    legend: "Job Type",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
];

// Paragraph cards
const businessExecCards = [
  {
    title: "About Us",
    content:
      "We are a software product development startup company offering innovative solutions across industries to help businesses transform and succeed. We are committed to driving growth and excellence through cutting-edge technologies. As part of our expansion, we are looking for a dynamic and results-oriented Business Development Executive to identify new opportunities and help us expand our client base.",
  },
  {
    title: "Job Description",
    content:
      "As a Business Development Executive at Triune TechMentors LLP, you will play a key role in driving the company’s growth. You will be responsible for identifying business opportunities, building and maintaining relationships with potential clients, and developing strategies to increase sales. The ideal candidate is a proactive individual with excellent communication and negotiation skills, who thrives on meeting targets and has a passion for business growth.",
  },
];

// Bullet cards
const businessExecBulletCards = [
  {
    title: "Key Responsibilities",
    bullets: [
      "Identify new business opportunities by researching and analyzing market trends, competition, and potential clients.",
      "Develop and execute sales strategies to achieve business growth and revenue targets.",
      "Build and maintain strong relationships with clients through regular meetings, calls, and emails.",
      "Collaborate with internal teams (marketing, technical, and product development) to understand product offerings and deliver tailored solutions to clients.",
      "Prepare and deliver compelling sales presentations and proposals to potential clients.",
      "Negotiate and close deals to achieve or exceed sales targets.",
      "Act as a point of contact for clients, ensuring excellent customer service and addressing their needs throughout the sales process.",
      "Track sales performance and provide regular updates and reports to management.",
      "Attend industry events, conferences, and networking sessions to represent the company and generate leads.",
      "Stay informed about industry developments and competitor activities to adjust strategies as needed.",
    ],
  },
  {
    title: "Qualifications",
    bullets: [
      "Bachelor’s degree in Business, Marketing, or a related field.",
      "1-4 years of experience in business development, sales, or a related role.",
      "Proven track record of meeting or exceeding sales targets.",
      "Strong communication, presentation, and interpersonal skills.",
      "Excellent negotiation and closing skills.",
      "Ability to develop strong client relationships and provide exceptional customer service.",
      "Familiarity with CRM software for managing client relationships and sales pipelines.",
      "Understanding of market research techniques and data analysis.",
    ],
  },
  {
    title: "Nice to Have",
    bullets: [
      "Experience in the technology or IT consulting sector.",
      "Knowledge of SaaS or tech product sales.",
      "Ability to adapt to a fast-paced and evolving industry landscape.",
      "Goal-oriented with a passion for driving results.",
      "Strong problem-solving skills and ability to think strategically.",
      "Self-motivated, proactive, and able to work independently.",
    ],
  },
  {
    title: "Must Have",
    bullets: [
      "Excellent organizational and time management skills.",
      "Adaptable to change and able to thrive in a fast-paced environment.",
      "Strong interpersonal and problem-solving skills.",
      "Ability to work independently and collaboratively.",
      "Passion for business growth and achieving targets.",
    ],
  },
];



// Buttons
export const digitalMarketingButtons = [
  {
    title: "Digital Marketing Specialist",
    bgGradient: "linear-gradient(98.99deg, #FF150D 43.17%, #990C08 99.77%)",
    topLeftRadius: "24px",
    bottomRightRadius: "24px",
  },
  {
    title: "Currently Remote",
    legend: "Work Location",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
  {
    title: "1+ yrs",
    legend: "Exp-Level",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
  {
    title: "Full Time",
    legend: "Job Type",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
];

// Paragraph cards
export const digitalMarketingCards = [
  {
    title: "About Us",
    content:
      "We are a software product development startup company looking for a talented Digital Marketing Specialist to join our marketing team. As a Digital Marketing Specialist, you will play a key role in creating visually stunning marketing materials, brochures, and social media content that showcases our brand’s identity and resonates with our target audience.",
  },
  {
    title: "Job Description",
    content:
      "We’re seeking a creative and skilled Digital Marketing Specialist with expertise in creating engaging marketing content, brochures, and social media graphics. The ideal candidate will have a strong portfolio showcasing their design skills and a passion for creating marketing materials that drive results and also to develop and execute marketing campaigns that drive brand awareness, engagement, and conversions.",
  },
];

// Bullet cards
export const digitalMarketingBulletCards = [
  {
    title: "Responsibilities",
    bullets: [
      "Design high-quality marketing materials, including brochures, flyers, posters, email templates, and for events, webinars, and trade shows.",
      "Create, manage and schedule engaging social media graphics or content across multiple platforms (Facebook, Twitter, LinkedIn, Instagram, etc.).",
      "Develop compelling marketing content for various campaigns, including email marketing, social media, and blog posts.",
      "Develop and maintain our brand’s visual identity across all marketing channels.",
      "Collaborate with the marketing team to design cohesive visual branding across all marketing materials and implement marketing campaigns.",
      "Stay up-to-date with industry trends and design best practices.",
    ],
  },
  {
    title: "Requirements",
    bullets: [
      "1+ year of experience in digital marketing, graphic design, preferably in a marketing or advertising agency or software services/product development company.",
      "Proficiency in Adobe Creative Suite (Photoshop, Illustrator, InDesign, Canva etc.)",
      "Strong understanding of color theory, typography, and composition",
      "Excellent communication and collaboration skills",
      "Portfolio that showcases your design expertise in marketing materials and social media graphics",
      "Ability to work under deadlines and deliver high-quality designs quickly",
      "Experience with social media management tools.",
    ],
  },
  {
    title: "Nice to Have",
    bullets: [
      "Analyze social media metrics and adjust content strategies accordingly.",
      "Knowledge and experience in Figma tool.",
      "Knowledge/Experience in creating Reels, short videos for promotions.",
      "Knowledge/Experience with video editing software (After Effects, Premiere Pro, etc.)",
      "Knowledge of HTML and CSS",
      "Experience with open source marketing automation tools.",
      "Certification in digital marketing.",
    ],
  },
  {
    title: "What We Offer",
    bullets: [
      "Flexible working",
      "Competitive salary",
      "Opportunity to work on exciting product development and technologies",
      "Collaborative and dynamic work environment",
      "Professional development and growth opportunities",
      "Job Category: Marketing and Sales Executive",
      "Job Type: Full Time",
    ],
  },
];


// Buttons
export const graphicDesignerButtons = [
  {
    title: "Graphic Designer",
    bgGradient: "linear-gradient(98.99deg, #FF150D 43.17%, #990C08 99.77%)",
    topLeftRadius: "24px",
    bottomRightRadius: "24px",
  },
  {
    title: "Currently Remote",
    legend: "Work Location",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
  {
    title: "1+ yrs",
    legend: "Exp-Level",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
  {
    title: "Full Time",
    legend: "Job Type",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
];

// Paragraph cards
export const graphicDesignerCards = [
  {
    title: "About Us",
    content:
      "We are a software product development startup company looking for a talented Graphics Designer to join our marketing team. As a Graphics Designer, you will play a key role in creating visually stunning marketing materials, brochures, and social media content that showcases our brand’s identity and resonates with our target audience.",
  },
  {
    title: "Job Description",
    content:
      "We’re seeking an experienced Graphics Designer to design high-quality marketing materials, including brochures, flyers, posters, email templates, and event-related graphics for webinars, trade shows, and conferences. The ideal candidate will have a keen eye for detail and excellent design skills.",
  },
];

// Bullet cards
export const graphicDesignerBulletCards = [
  {
    title: "Responsibilities",
    bullets: [
      "Design engaging brochures, flyers, posters, and other print materials.",
      "Create email templates, newsletters, and other digital marketing materials.",
      "Develop and maintain our brand’s visual identity across all marketing channels.",
      "Design eye-catching banners, backdrops, and display materials for events, webinars, and trade shows.",
      "Create presentation materials, such as PowerPoint templates and speaker profiles.",
      "Develop event-specific graphics, including badges, lanyards, and on-site signage.",
      "Ensure consistent application of the company’s brand guidelines.",
      "Develop and maintain a library of branded assets, including logos, icons, and imagery.",
      "Develop compelling marketing content for various campaigns, including email marketing, social media, and blog posts.",
      "Stay up-to-date with industry trends and design best practices.",
    ],
  },
  {
    title: "Requirements",
    bullets: [
      "1+ year of experience in digital marketing, graphic design, preferably in a marketing or advertising agency or software services/product development company.",
      "Proficiency in Adobe Creative Suite (Photoshop, Illustrator, InDesign, Canva, Dreamweaver etc.)",
      "Strong understanding of color theory, typography, and composition",
      "Excellent communication and collaboration skills",
      "Portfolio showcasing marketing material and event graphics design expertise.",
    ],
  },
  {
    title: "Nice to Have",
    bullets: [
      "Knowledge and experience in Figma tool for UI/UX design for website/mobile app.",
      "Knowledge / Experience in creating Reels, short videos for promotions.",
      "Knowledge / Experience with any video editing software.",
      "Knowledge of HTML and CSS",
    ],
  },
  {
    title: "What We Offer",
    bullets: [
      "Flexible working",
      "Competitive salary",
      "Opportunity to work on exciting product development and technologies",
      "Collaborative and dynamic work environment",
      "Professional development and growth opportunities",
      "Job Category: Design",
      "Job Type: Full Time",
    ],
  },
];


// Buttons
export const mobileAppDeveloperButtons = [
  {
    title: "Mobile App Developer",
    bgGradient: "linear-gradient(98.99deg, #FF150D 43.17%, #990C08 99.77%)",
    topLeftRadius: "24px",
    bottomRightRadius: "24px",
  },
  {
    title: "Bangalore, India",
    legend: "Work Location",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
  {
    title: "1+ yrs",
    legend: "Exp-Level",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
  {
    title: "Full Time",
    legend: "Job Type",
    bgGradient: "linear-gradient(360deg, #001122 0%, #2B3949 100%)",
  },
];

// Paragraph cards
export const mobileAppDeveloperCards = [
  {
    title: "About Us",
    content:
      "Triune Techmentors LLP is a leading software product development and services company based in Bangalore. We specialize in innovative software solutions, harnessing cutting-edge technology to deliver high-quality products that empower businesses worldwide. Learn more about us at www.triunetechm.com.",
  },
  {
    title: "Job Description",
    content:
      "We are seeking a talented and dedicated Mobile App Developer skilled in Flutter, Android, and iOS platforms to join our growing team. The ideal candidate has over a year of hands-on experience in mobile app development and is passionate about delivering smooth, efficient, and user-friendly applications. We are looking for an immediate joiner ready to make an impact from day one.",
  },
];

// Bullet cards
export const mobileAppDeveloperBulletCards = [
  {
    title: "Key Responsibilities",
    bullets: [
      "Design and Development: Develop robust, high-quality mobile applications using Flutter, Android (Java/Kotlin), and iOS (Swift).",
      "Collaboration: Work closely with cross-functional teams including product management, design, and back-end engineering to create seamless and responsive applications.",
      "Maintenance & Optimization: Ensure application performance, quality, and responsiveness. Identify and fix bugs to improve application performance.",
      "Testing: Write clean, maintainable, and testable code, utilizing unit testing and integration testing as part of development.",
      "Documentation: Document code structures and development processes to facilitate maintenance and updates.",
    ],
  },
  {
    title: "Required Skills",
    bullets: [
      "Flutter & Dart – Strong understanding of the Flutter framework and Dart language",
      "Android Development – Proficiency in Java/Kotlin, Android Studio, and Android SDK",
      "iOS Development – Experience with Swift, Xcode, and Apple development tools",
      "API Integration – Knowledge of RESTful APIs and integration techniques",
      "UI/UX Principles – Familiarity with mobile design principles and best practices",
    ],
  },
  {
    title: "Good to Have Skills",
    bullets: [
      "Cross-Platform Dev – Knowledge of cross-platform mobile app development tools",
      "Version Control – Experience with Git and version control best practices",
      "Agile Methodologies – Understanding of Agile development processes and tools",
      "Debugging Tools – Proficiency in using debugging tools and techniques for app optimization",
      "Cloud Services – Experience with cloud-based services like Firebase or AWS for mobile development",
    ],
  },
  {
    title: "Preferred Qualifications & Benefits",
    bullets: [
      "Bachelor’s degree in Computer Science, Engineering, or a related field",
      "Strong problem-solving and analytical skills",
      "Excellent communication and team collaboration abilities",
      "Exposure to a range of challenging projects and advanced technologies",
      "Opportunity to work with a talented and dynamic team in Bangalore",
      "Exposure to diverse projects and cutting-edge technologies",
      "Professional growth and learning opportunities",
      "Friendly and inclusive work environment",
      "Job Category: Software Development",
      "Job Type: Full Time",
    ],
  },
];






// import Trackingbus from "./components/ParentDashboard/Trackingbus";

const App: React.FC = () => {
const footerRef = useRef<HTMLDivElement | null>(null)
  const careersRef = useRef<HTMLDivElement | null>(null);
  return (
    <>
            <Header
        footerRef={footerRef}
      />
            <Routes >
              
              <Route
          path="/"
          element={
            <Home
              careersRef={careersRef}
            />
          }
        />
              <Route path="/about" element={<About />} />


              <Route path="/products" element={<ProductTransitShield />} />
              {/* Individual product pages */}
              <Route path="/products/triunetransitshield" element={<ProductTransitShield />} />
              <Route path="/products/triunematrimony" element={<ProductTriuneMatrimony />} />
              <Route path="/products/triuneerp" element={<ProductTriuneErp />} />
              <Route path="/products/summercamp" element={<ProductSummerCamp />} />
              <Route path="/products/edufeemaster" element={<ProductEduFeeMaster />} />
              <Route path="/products/foriegnlan" element={<ProductForeignLang />} />


             <Route path="/services" element={<SchoolMangement />} />
              {/* Individual product pages */}
              <Route path="/services/school-management" element={<SchoolMangement />} />
              <Route path="/services/mobile-app" element={<MobileAppDevelopment />} />
              <Route path="/services/magazine-brochure" element={<Magazine />} />
              <Route path="/services/fee-portal-website" element={<InstitutionFee />} />
              <Route path="/services/computer-lab-equipment" element={<Computer />} />
              <Route path="/services/staff-recruitment" element={<StaffReq />} />
              <Route path="/services/background-verification" element={<Verification />} />
              <Route path="/services/emerging-tech-training" element={<Technology />} />
              <Route path="/services/foreign-language-lab" element={<Foreign />} />
              <Route path="/services/psychometric-counselling" element={<Counselling />} />
              <Route path="/services/digital-marketing" element={<DigitalMarketing />} />
              <Route path="/services/consulting" element={<Consulting />} />
              <Route path="/services/iot" element={<Iot />} />

              <Route
                path="/careers"
                element={
                  <Carriers
                    buttons={customerSupportButtons}
                    cards={customerSupportCards}
                    bulletCards={customerSupportBulletCards}
                  />
                }
              />

                <Route
                path="/careers/customer-support"
                element={
                  <Carriers
                    buttons={customerSupportButtons}
                    cards={customerSupportCards}
                    bulletCards={customerSupportBulletCards}
                  />
                }
              />

              <Route
                path="/careers/business-executive"
                element={
                  <Carriers
                    buttons={businessExecButtons}
                    cards={businessExecCards}
                    bulletCards={businessExecBulletCards}
                  />
                }
              />

              <Route
                path="/careers/digital-marketing"
                element={
                  <Carriers
                    buttons={digitalMarketingButtons}
                    cards={digitalMarketingCards}
                    bulletCards={digitalMarketingBulletCards}
                  />
                }
              />

              <Route
                path="/careers/graphic-designer"
                element={
                  <Carriers
                    buttons={graphicDesignerButtons}
                    cards={graphicDesignerCards}
                    bulletCards={graphicDesignerBulletCards}
                  />
                }
              />

              <Route
                path="/careers/app-developer"
                element={
                  <Carriers
                    buttons={mobileAppDeveloperButtons}
                    cards={mobileAppDeveloperCards}
                    bulletCards={mobileAppDeveloperBulletCards}
                  />
                }
              />

            </Routes>
          <Footer ref={footerRef} /> {/* Attach ref */}
          
    </>
  );
};



export default App;
