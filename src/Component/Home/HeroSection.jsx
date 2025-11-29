import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDroplet, FiUsers, FiMap, FiClock, FiArrowRight, FiZap, FiShield, FiHeart } from 'react-icons/fi';

function HeroBanner() {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Floating blood cells animation component
  const FloatingBloodCells = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-red-500 opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, Math.random() * 20 - 10, 0],
            rotate: [0, Math.random() * 360],
          }}
          transition={{
            duration: 5 + Math.random() * 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        >
          <FiDroplet size={20} />
        </motion.div>
      ))}
    </div>
  );

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-slate-50 to-slate-100 overflow-hidden py-12 lg:py-24 px-4 sm:px-6 lg:px-8">
      {/* Premium background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 w-80 h-80 bg-red-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -right-40 -bottom-40 w-80 h-80 bg-blue-100 rounded-full opacity-20 blur-3xl"></div>
      </div>
      
      <FloatingBloodCells />
      
      {/* Content Container with perfect spacing */}
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 xl:gap-20 relative z-10 px-4 sm:px-6 lg:px-8">
        
        {/* Text Content with balanced left spacing */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full lg:w-1/2 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-red-50 text-red-700 text-sm font-medium mb-8 border border-red-100 shadow-sm"
          >
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></span>
            Life-Saving Connection Platform
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-8 max-w-2xl"
          >
            <span className="bg-gradient-to-r from-gray-900 to-red-700 bg-clip-text text-transparent">
              Connect. Donate.
            </span>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
              className="block text-red-600 mt-4"
            >
              Save Lives.
            </motion.span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
            className="text-xl text-gray-700 mb-10 max-w-2xl leading-relaxed"
          >
            Hemo-Grid is the world's first AI-powered platform that instantly connects blood donors with patients in critical need. Your quick response can save lives within minutes.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start mb-12 w-full max-w-md"
          >
            <motion.a
              href="/register"
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 15px 30px -5px rgba(220, 38, 38, 0.3)"
              }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-base font-semibold rounded-xl transition-all duration-300 inline-flex items-center justify-center shadow-lg flex-1 min-w-max"
            >
              <FiDroplet className="mr-3" />
              Join as Donor
              <FiArrowRight className="ml-3" />
            </motion.a>
            
            <motion.a
              href="/request"
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 15px 30px -5px rgba(0, 0, 0, 0.1)"
              }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-white text-gray-800 border border-gray-200 hover:border-gray-300 text-base font-semibold rounded-xl transition-all duration-300 inline-flex items-center justify-center shadow-sm flex-1 min-w-max"
            >
              <FiZap className="mr-3" />
              Request Blood
              <FiArrowRight className="ml-3" />
            </motion.a>
          </motion.div>

          {/* Premium Trust indicators */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.8, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full max-w-2xl"
          >
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                <FiUsers className="text-red-600 text-xl" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">1,000+</h3>
                <p className="text-sm text-gray-600">Active Donors</p>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <FiClock className="text-blue-600 text-xl" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">24/7</h3>
                <p className="text-sm text-gray-600">Availability</p>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                <FiShield className="text-green-600 text-xl" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">100%</h3>
                <p className="text-sm text-gray-600">Secure</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
        
        {/* Visual Content with balanced right spacing */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
          className="w-full lg:w-1/2 flex justify-center items-center relative"
        >
          <div className="relative w-full max-w-xl">
            {/* Main visual element with layered design */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.9, ease: "easeOut" }}
              className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-blue-500/5 z-0"></div>
              
              <img
                src="https://images.unsplash.com/photo-1584697964358-3e14ca57658b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
                alt="Healthcare professionals discussing"
                className="w-full h-auto object-cover relative z-10"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-20"></div>
              
              {/* Animated live indicator */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.1, ease: "easeOut" }}
                className="absolute top-6 right-6 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center z-30 border border-gray-100"
              >
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-3 h-3 bg-red-500 rounded-full mr-3"
                />
                <span className="text-sm font-semibold text-gray-800">Live Donor Map</span>
              </motion.div>

              {/* Floating stats element */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.3, ease: "easeOut" }}
                className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg px-5 py-4 z-30 border border-gray-100"
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                    <FiHeart className="text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">42</h3>
                    <p className="text-xs text-gray-600">Lives saved today</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
            
            {/* Feature highlights with premium design */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
              className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-5 shadow-md border border-gray-100">
                <div className="flex items-start mb-3">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mr-4">
                    <FiUsers className="text-red-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Verified Donors</h3>
                    <p className="text-sm text-gray-600 mt-1">All donors are properly screened and verified</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-5 shadow-md border border-gray-100">
                <div className="flex items-start mb-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                    <FiZap className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Instant Matching</h3>
                    <p className="text-sm text-gray-600 mt-1">Find donors in your area within minutes</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Premium scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8, ease: "easeOut" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:block"
      >
        <div className="flex flex-col items-center text-gray-400">
          <span className="text-xs mb-3 font-medium tracking-wider">SCROLL TO EXPLORE</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-3 bg-red-500 rounded-full mt-2"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default HeroBanner;