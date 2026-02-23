import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHome,
  FiUsers,
  FiDroplet,
  FiInfo,
  FiHelpCircle,
  FiMenu,
  FiX,
  FiLogIn,
  FiUserPlus,
} from "react-icons/fi";

const NAVIGATION_LINKS = [
  { name: "Home", href: "/", icon: <FiHome size={18} /> },
  { name: "Find Donors", href: "/DonorPage", icon: <FiUsers size={18} /> },
  {
    name: "Request Blood",
    href: "/RequestBlood",
    icon: <FiDroplet size={18} />,
  },
  {
    name: "How It Works",
    href: "/workprocess",
    icon: <FiHelpCircle size={18} />,
  },
  { name: "About Us", href: "/about", icon: <FiInfo size={18} /> },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest("nav")) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">
        <motion.nav
          className={`flex items-center justify-between h-16 lg:h-20 backdrop-blur-md transition-all duration-300 rounded-b-xl ${
            isScrolled
              ? "bg-white/95 shadow-lg border-b border-gray-200"
              : "bg-white/90"
          }`}
        >
          {/* Logo */}
          <motion.a
            href="/"
            className="flex items-center gap-2 ml-4 lg:ml-6"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            aria-label="Hemo-Grid Home"
          >
            <motion.div
              className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-center shadow-lg relative overflow-hidden"
              whileHover={{
                rotate: [0, -5, 5, 0],
                transition: { duration: 0.5 },
              }}
            >
              <motion.div
                className="absolute inset-0 bg-white opacity-0"
                whileHover={{
                  opacity: 0.2,
                  transition: { duration: 0.3 },
                }}
              />
              <FiDroplet size={20} className="text-white" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl lg:text-2xl font-bold text-gray-900 tracking-tight">
                Hemo-Grid
              </span>
              <span className="text-xs text-red-600 -mt-1">
                Blood Donation Network
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {NAVIGATION_LINKS.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className={`relative flex items-center px-4 py-2 text-gray-600 hover:text-red-600 text-sm font-medium transition-colors duration-300 group ${
                  location.pathname === link.href ? "text-red-600" : ""
                }`}
                onClick={() => setActiveLink(link.name)}
                aria-current={activeLink === link.name ? "page" : undefined}
              >
                <span className="mr-2 opacity-80">{link.icon}</span>
                {link.name}
                {location.pathname === link.href && (
                  <motion.span
                    className="absolute left-0 bottom-0 w-full h-0.5 bg-red-600"
                    layoutId="activeIndicator"
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3 lg:space-x-4 mr-4 lg:mr-6">
            <motion.a
              href="/login"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="flex items-center px-4 py-2.5 text-sm font-medium text-gray-600 hover:text-red-600 rounded-full transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiLogIn className="mr-2" />
              Login
            </motion.a>
            <motion.a
              href="/register"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="flex items-center px-5 py-2.5 lg:px-6 lg:py-3 bg-gradient-to-r from-red-600 to-red-700 text-white text-sm font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 10px 25px -5px rgba(239, 68, 68, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <FiUserPlus className="mr-2" />
              Register as Donor
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 p-2 mr-2 relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100"
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <FiX size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <FiMenu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 bg-black/20 backdrop-blur-sm md:hidden"
                onClick={() => setIsMenuOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 300 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="fixed top-0 right-0 h-full w-80 bg-white shadow-xl md:hidden z-50"
              >
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-center">
                        <FiDroplet size={20} className="text-white" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">Hemo-Grid</div>
                        <div className="text-xs text-red-600">
                          Blood Donation Network
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto py-4 px-4 space-y-2">
                    {NAVIGATION_LINKS.map((link, index) => (
                      <motion.a
                        key={link.name}
                        href={link.href}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className={`flex items-center text-gray-700 hover:text-red-600 py-3 px-4 text-base font-medium transition-colors duration-300 rounded-lg hover:bg-red-50 ${
                          activeLink === link.name
                            ? "bg-red-50 text-red-600"
                            : ""
                        }`}
                        onClick={() => {
                          setActiveLink(link.name);
                          setIsMenuOpen(false);
                        }}
                        aria-current={
                          activeLink === link.name ? "page" : undefined
                        }
                      >
                        <span className="mr-3 opacity-80">{link.icon}</span>
                        {link.name}
                      </motion.a>
                    ))}
                  </div>

                  <div className="p-4 border-t border-gray-200 space-y-3 bg-gray-50">
                    <motion.a
                      href="/login"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.6 }}
                      className="flex items-center justify-center w-full px-4 py-3 text-gray-700 hover:text-red-600 text-base font-medium transition-colors duration-300 rounded-lg hover:bg-white border border-gray-300"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <FiLogIn className="mr-2" />
                      Login
                    </motion.a>
                    <motion.a
                      href="/register"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.7 }}
                      className="flex items-center justify-center w-full px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white text-base font-semibold rounded-full shadow-md transition-all duration-300"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <FiUserPlus className="mr-2" />
                      Register as Donor
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
