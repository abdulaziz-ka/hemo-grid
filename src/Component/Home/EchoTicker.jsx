import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiSmartphone, 
  FiShield, 
  FiMapPin, 
  FiHeart,
  FiCheck,
  FiMessageSquare
} from 'react-icons/fi';

const WhyHemoGrid = () => {
  const features = [
    {
      icon: <FiMessageSquare className="w-8 h-8" />,
      title: "Instant SMS Alerts",
      description: "Donors are reached immediately, even without a smartphone. Our SMS gateway ensures 99% delivery rate across all Pakistani networks.",
      color: "from-red-500 to-red-600"
    },
    {
      icon: <FiShield className="w-8 h-8" />,
      title: "Privacy First",
      description: "Your personal number and exact location are never revealed publicly. Our double-blind system protects both donors and recipients.",
      color: "from-red-500 to-red-600"
    },
    {
      icon: <FiMapPin className="w-8 h-8" />,
      title: "Pakistan-Wide Network",
      description: "Find donors in major cities like Karachi, Lahore, and Islamabad. Growing network across all major Pakistani urban centers.",
      color: "from-red-500 to-red-600"
    },
    {
      icon: <FiHeart className="w-8 h-8" />,
      title: "Safe & Secure",
      description: "Built-in cooldown periods protect donor health and prevent spam. Verified donor profiles with health screening reminders.",
      color: "from-red-500 to-red-600"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-white opacity-50"></div>
      <div className="absolute top-20 -left-20 w-72 h-72 bg-red-100 rounded-full mix-blend-multiply opacity-20 animate-blob"></div>
      <div className="absolute top-40 -right-20 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-72 h-72 bg-red-100 rounded-full mix-blend-multiply opacity-20 animate-blob animation-delay-4000"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-red-100 text-red-700 text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-red-600 rounded-full mr-2 animate-pulse"></span>
            Why Choose Hemo-Grid
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Pakistan's <span className="text-red-600">Digital Lifeline</span> for Blood
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We've solved the critical challenges of traditional blood donation methods with a secure, efficient platform designed for Pakistan
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-gray-100 relative overflow-hidden">
                {/* Hover effect background */}
                <motion.div 
                  className={`absolute inset-0 opacity-0 bg-gradient-to-r ${feature.color} rounded-2xl`}
                  whileHover={{
                    opacity: 0.05
                  }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Icon Container */}
                <motion.div 
                  className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6 mx-auto shadow-lg`}
                  whileHover={{
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  {feature.icon}
                </motion.div>
                
                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-center">
                  {feature.description}
                </p>
                
                {/* Animated underline */}
                <motion.div 
                  className={`h-1 w-0 bg-gradient-to-r ${feature.color} rounded-full mt-6 mx-auto`}
                  whileHover={{
                    width: "100%"
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-24 bg-gray-50 rounded-3xl p-8 md:p-12 shadow-inner border border-gray-200"
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Stop the <span className="text-red-600">Chaotic Search</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* The Problem */}
            <motion.div 
              className="bg-white rounded-2xl p-8 border border-red-200 relative overflow-hidden"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-4 right-4 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <FiCheck className="w-6 h-6 text-red-600" />
              </div>
              
              <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-lg mr-3">Traditional Methods</span>
              </h4>
              
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded mr-3 mt-0.5">
                    <FiCheck className="w-4 h-4 text-red-600" />
                  </div>
                  <span>Frantic social media posts that get lost in feeds</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded mr-3 mt-0.5">
                    <FiCheck className="w-4 h-4 text-red-600" />
                  </div>
                  <span>Personal numbers exposed to strangers</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded mr-3 mt-0.5">
                    <FiCheck className="w-4 h-4 text-red-600" />
                  </div>
                  <span>No verification of donor eligibility</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-red-100 p-1 rounded mr-3 mt-0.5">
                    <FiCheck className="w-4 h-4 text-red-600" />
                  </div>
                  <span>Limited to personal networks</span>
                </li>
              </ul>
            </motion.div>
            
            {/* The Solution */}
            <motion.div 
              className="bg-white rounded-2xl p-8 border border-green-200 relative overflow-hidden"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              viewport={{ once: true }}
            >
              <div className="absolute top-4 right-4 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <FiCheck className="w-6 h-6 text-green-600" />
              </div>
              
              <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg mr-3">Hemo-Grid Solution</span>
              </h4>
              
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded mr-3 mt-0.5">
                    <FiCheck className="w-4 h-4 text-green-600" />
                  </div>
                  <span>Targeted SMS alerts to compatible nearby donors</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded mr-3 mt-0.5">
                    <FiCheck className="w-4 h-4 text-green-600" />
                  </div>
                  <span>Double-blind system protects privacy</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded mr-3 mt-0.5">
                    <FiCheck className="w-4 h-4 text-green-600" />
                  </div>
                  <span>Health screening and cooldown period enforcement</span>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-1 rounded mr-3 mt-0.5">
                    <FiCheck className="w-4 h-4 text-green-600" />
                  </div>
                  <span>Nationwide network of verified donors</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-20 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <motion.div 
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-4xl font-bold text-red-600 mb-2">99%</div>
              <div className="text-gray-600">SMS Delivery Rate</div>
            </motion.div>
            
            <motion.div 
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-4xl font-bold text-red-600 mb-2">5km</div>
              <div className="text-gray-600">Average Donor Distance</div>
            </motion.div>
            
            <motion.div 
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-4xl font-bold text-red-600 mb-2">15min</div>
              <div className="text-gray-600">Average Response Time</div>
            </motion.div>
            
            <motion.div 
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="text-4xl font-bold text-red-600 mb-2">8</div>
              <div className="text-gray-600">Major Cities Covered</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      <style jsx>{`
        @keyframes blob {
          0% { transform: scale(1); }
          33% { transform: scale(1.1); }
          66% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default WhyHemoGrid;