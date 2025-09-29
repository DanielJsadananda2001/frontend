import React, { useState, useEffect } from "react"; 
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

const navItems = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Products", link: "/products" },   // ✅ no leading slash
  { name: "Services", link: "/services" },   // ✅ no leading slash
  { name: "Careers", link: "/careers" },     // ✅ no leading slash
  { name: "Contact Us", link: "#contactus" },
];

interface HeaderProps {
  footerRef: React.RefObject<HTMLDivElement>;
}


const Header: React.FC<HeaderProps> = ({ footerRef }) => {
  const [open, setOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("Home");
  const [headerBg, setHeaderBg] = useState<string>("bg-transparent");
  const navigate = useNavigate(); // ✅ React Router navigation
   useEffect(() => {
    // update active nav when route changes
    const currentItem = navItems.find((item) => item.link === location.pathname);
    if (currentItem) setActiveNav(currentItem.name);
  }, [location.pathname]);

useEffect(() => {
  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (location.pathname === "/") {
      // Home page → transparent on top, dark on scroll
      if (scrollY < 100) {
        setHeaderBg("bg-transparent");
      } else {
        setHeaderBg("bg-black/60 backdrop-blur-md");
      }
    } else {
      // Other pages → white background
      setHeaderBg("bg-white");
    }

    // Special case: if user clicked Contact Us and navigated to Home
    if (activeNav === "Contact Us") {
      setHeaderBg("bg-black/60 backdrop-blur-md");
    }
  };

  handleScroll(); // Run once on mount
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, [location.pathname, activeNav]);



  useEffect(() => {
  const path = location.pathname.toLowerCase();

  // Check for nested routes
  if (path.startsWith("/products")) {
    setActiveNav("Products");
  }
  else if (path.startsWith("/services")) {
    setActiveNav("Services");
  }
   else if (path.startsWith("/careers")) {
    setActiveNav("Careers");
  }  
  else if (path === "/about") {
    setActiveNav("About");
  } else if (path === "/") {
    setActiveNav("Home");
  }
  // Add more checks if you have nested routes for other sections
}, [location.pathname]);


// 1️⃣ Define the scroll helper at the top of Header component
const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
  if (!ref.current) return;
  const yOffset = -100; // adjust this based on fixed header height
  const y = ref.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
  window.scrollTo({ top: y, behavior: 'smooth' });
};

// 2️⃣ Updated handleNavClick
const handleNavClick = (itemName: string, e: React.MouseEvent) => { 
  e.preventDefault();

  if (itemName === "About") {
    navigate("/about");
  } else if (itemName === "Products") {
    navigate("/products");
  } else if (itemName === "Services") {
    navigate("/services");
  } else if (itemName === "Careers") {
    navigate("/careers");
  } else if (itemName === "Contact Us") {
    if (location.pathname !== "/") {
      // Navigate to Home first, then scroll to footer
      navigate("/", { state: { scrollTo: itemName } });
    } else {
      scrollToSection(footerRef);
    }
  } else if (itemName === "Home") {
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  setActiveNav(itemName);
  setOpen(false);
};







  return (
<header
  className={`fixed w-full top-0 left-0 z-50 p-5 transition-colors duration-500 ${
    activeNav === "Home" || activeNav === "Contact Us"
      ? headerBg // controlled by scroll (dark on scroll or Contact Us)
      : "bg-gray-50 shadow-md" // white background with shadow
  }`}
>




  <div className="max-w-7xl mx-auto flex justify-between items-center">
    {/* Logo */}
    <div className="flex-shrink-0">
      <img
        src="/images/company_logo.png"
        alt="Company Logo"
        className="h-[75px] w-auto "
      />
    </div>

    {/* Desktop Nav */}
<nav className="hidden md:flex space-x-14 relative">
  {navItems.map((item) => {
    const isActive = activeNav === item.name;
    const isWhiteBg = !(activeNav === "Home" || activeNav === "Contact Us");

    return (
      <motion.div
        key={item.name}
        className={`relative px-6 py-3 cursor-pointer rounded-tl-full rounded-br-full transition-colors duration-300 ${
          isActive
            ? "text-white" // ✅ active item always white
            : isWhiteBg
            ? "text-gray-800 hover:text-white hover:bg-[linear-gradient(92.69deg,rgba(4,45,144,0.76)-8.23%,rgba(0,188,247,0.76)97.86%)]"
            : "text-white"
        }`}
        onClick={(e) => handleNavClick(item.name, e)}
        layout
      >
        {isActive && (
          <motion.div
            layoutId="nav-bg"
            className="absolute inset-0 rounded-tl-full rounded-br-full z-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              background:
                "linear-gradient(92.69deg, rgba(4,45,144,0.76)-8.23%, rgba(0,188,247,0.76) 97.86%)",
            }}
          />
        )}
        <motion.a
          href={item.link}
          className={`font-medium z-20 relative ${
            isActive ? "text-white" : isWhiteBg ? "text-gray-800" : "text-white"
          }`}
        >
          {item.name}
        </motion.a>
      </motion.div>
    );
  })}
</nav>


    {/* Mobile Menu Button */}
    <div className="relative md:hidden mr-[200px]">
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-md text-blue-700 bg-gray-100"
      >
        {open ? (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>
    </div>
  </div>

  {/* Mobile Nav */}
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        className="md:hidden bg-white text-black shadow-md"
      >
        <div className="px-4 pt-2 pb-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              className="block relative text-black hover:text-indigo-600 font-medium"
              onClick={(e: any) => handleNavClick(item.name, e)}
            >
              <span className="relative inline-block">
                {item.name}
                {activeNav === item.name && (
                  <span
                    className="absolute left-0 bottom-0 h-[2px] w-full rounded-full"
                    style={{
                      background:
                        "linear-gradient(92.69deg, rgba(4, 45, 144, 0.76) -8.23%, rgba(0, 188, 247, 0.76) 97.86%)",
                    }}
                  />
                )}
              </span>
            </a>
          ))}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
</header>

  );
};

export default Header;
