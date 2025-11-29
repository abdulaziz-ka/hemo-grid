import React from "react";
import { motion } from "framer-motion";

// Using React Icons for optimized loading - only importing what we need
import { 
  FaHeart, 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn,
  FaArrowRight
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const footerData = {
    company: {
      title: "Hemogrid Life Network",
      tagline: "Connecting Blood Donors and Those in Need",
      description: "A revolutionary platform saving lives through instant connections between donors and recipients.",
    },
    links: [
      {
        title: "Navigation",
        items: [
          { name: "About Us", href: "/about" },
          { name: "How It Works", href: "/how-it-works" },
          { name: "Success Stories", href: "/stories" },
          { name: "Campaigns", href: "/campaigns" },
        ]
      },
      {
        title: "Support",
        items: [
          { name: "FAQs / Help Center", href: "/help" },
          { name: "Contact Us", href: "/contact" },
          { name: "Donor Resources", href: "/resources" },
          { name: "Emergency Request", href: "/emergency" }
        ]
      },
      {
        title: "Legal",
        items: [
          { name: "Privacy Policy", href: "/privacy" },
          { name: "Terms of Service", href: "/terms" },
          { name: "Data Protection", href: "/data-protection" },
          { name: "Cookie Policy", href: "/cookies" },
        ]
      }
    ],
    social: [
      { name: "Facebook", href: "#", icon: <FaFacebookF /> },
      { name: "Twitter", href: "#", icon: <FaTwitter /> },
      { name: "Instagram", href: "#", icon: <FaInstagram /> },
      { name: "LinkedIn", href: "#", icon: <FaLinkedinIn /> }
    ]
  };

  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative bg-gradient-to-b from-slate-900 to-slate-800 border-t border-slate-700 overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full pattern-dots pattern-red-500 pattern-size-4"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-5">
              <motion.div 
                className="w-12 h-12 rounded-xl bg-gradient-to-r from-red-600 to-red-700 flex items-center justify-center shadow-lg"
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.3 }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 2s-6 6.3-6 10.4A6 6 0 0012 22a6 6 0 006-9.6C18 8.3 12 2 12 2z"
                    fill="white"
                  />
                </svg>
              </motion.div>
              <div>
                <h3 className="text-xl font-bold text-white">Hemogrid</h3>
                <p className="text-sm text-red-400 font-medium">{footerData.company.tagline}</p>
              </div>
            </div>
            
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              {footerData.company.description}
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-3">
              {footerData.social.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-lg bg-slate-700 hover:bg-red-600 flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links sections */}
          {footerData.links.map((section, sectionIndex) => (
            <motion.div 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + sectionIndex * 0.1 }}
            >
              <h4 className="text-md font-semibold text-white mb-5 pb-2 border-b border-slate-700">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.items.map((link, linkIndex) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + linkIndex * 0.05 }}
                  >
                    <a 
                      href={link.href} 
                      className="text-slate-400 hover:text-red-400 transition-colors duration-300 flex items-center group text-sm"
                    >
                      <FaArrowRight className="w-3 h-3 mr-2 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-slate-700 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-slate-500 text-sm mb-4 md:mb-0">
            © {currentYear} Hemogrid. All rights reserved.
          </p>
          
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-red-500 mr-2"
              >
                <FaHeart />
              </motion.div>
              <span className="text-slate-500">Made to save lives</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;