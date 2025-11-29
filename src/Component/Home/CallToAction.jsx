import React from 'react';
import { motion } from 'framer-motion';
import { FiDroplet, FiArrowRight, FiUsers } from 'react-icons/fi';

const CallToActionBanner = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden border-t border-gray-200">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-10">
        {/* Subtle blood drops */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-red-200"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 16 + 12}px`
            }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: Math.random() * 6 + 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <FiDroplet />
          </motion.div>
        ))}
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to <span className="text-red-600">Save a Life</span>?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join Pakistan's digital blood lifeline today. Your action could make the difference between life and death.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {/* I Need Blood Button */}
            <motion.a
              href="/search"
              className="group relative flex items-center justify-center px-6 py-3 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
              whileHover={{ 
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Hover effect background */}
              <motion.div 
                className="absolute inset-0 bg-red-700"
                whileHover={{
                  opacity: 1,
                }}
                transition={{ duration: 0.3 }}
              />
              
              <span className="relative flex items-center">
                <FiDroplet className="mr-2 w-4 h-4" />
                I Need Blood
                <FiArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </motion.a>

            {/* I Can Donate Button */}
            <motion.a
              href="/register-donor"
              className="group relative flex items-center justify-center px-6 py-3 bg-white border border-gray-300 text-gray-800 font-semibold rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden hover:border-red-300"
              whileHover={{ 
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Hover effect background */}
              <motion.div 
                className="absolute inset-0 bg-red-50"
                whileHover={{
                  opacity: 1,
                }}
                transition={{ duration: 0.3 }}
              />
              
              <span className="relative flex items-center">
                <FiUsers className="mr-2 w-4 h-4" />
                I Can Donate
                <FiArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </motion.a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mt-8 flex justify-center items-center space-x-6 text-gray-500 text-sm"
          >
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span>100% secure</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              <span>Privacy protected</span>
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
              <span>Verified donors</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionBanner;