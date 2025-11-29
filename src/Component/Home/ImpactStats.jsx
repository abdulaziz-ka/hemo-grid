import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiDroplet, 
  FiClock, 
  FiUser, 
  FiHeart,
  FiMapPin,
  FiSmartphone,
  FiShield
} from 'react-icons/fi';

function ImpactStats() {
  const stats = [
    {
      icon: <FiDroplet className="w-8 h-8" />,
      value: "15,000+",
      label: "Lives Saved",
      description: "Successful blood donations facilitated through our platform",
      color: "from-red-500 to-red-600",
      delay: 0.1
    },
    {
      icon: <FiUser className="w-8 h-8" />,
      value: "85,000+",
      label: "Active Donors",
      description: "Registered donors ready to respond to emergencies",
      color: "from-blue-500 to-blue-600",
      delay: 0.2
    },
    {
      icon: <FiClock className="w-8 h-8" />,
      value: "22 min",
      label: "Average Response Time",
      description: "From request to donor acceptance",
      color: "from-purple-500 to-purple-600",
      delay: 0.3
    },
    {
      icon: <FiMapPin className="w-8 h-8" />,
      value: "40+",
      label: "Cities Covered",
      description: "Across Pakistan with active donor networks",
      color: "from-green-500 to-green-600",
      delay: 0.4
    }
  ];

  const features = [
    {
      icon: <FiSmartphone className="w-6 h-6" />,
      title: "99.8% SMS Delivery Rate",
      description: "Optimized for all Pakistani mobile networks"
    },
    {
      icon: <FiShield className="w-6 h-6" />,
      title: "100% Privacy Protected",
      description: "No personal data shared without consent"
    },
    {
      icon: <FiHeart className="w-6 h-6" />,
      title: "24/7 Availability",
      description: "Round-the-clock emergency response system"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-red-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-20 w-80 h-80 bg-blue-400 rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <motion.div 
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-red-100 text-red-700 text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 bg-red-600 rounded-full mr-2 animate-pulse"></span>
            Measurable Impact
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Hemo-Grid <span className="text-red-600">By The Numbers</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our data-driven approach is transforming emergency blood donation across Pakistan
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: stat.delay,
                ease: "easeOut"
              }}
              viewport={{ once: true, margin: "-50px" }}
              className="relative"
            >
              <div className="bg-white rounded-2xl p-8 h-full border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300">
                {/* Icon */}
                <motion.div 
                  className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center text-white mb-6 mx-auto shadow-lg`}
                  whileHover={{
                    rotate: [0, -5, 5, -5, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  {stat.icon}
                </motion.div>
                
                {/* Value */}
                <motion.div 
                  className="text-4xl font-bold text-gray-900 text-center mb-2"
                  initial={{ scale: 0.9 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: stat.delay + 0.2 }}
                  viewport={{ once: true }}
                >
                  {stat.value}
                </motion.div>
                
                {/* Label */}
                <h3 className="text-lg font-semibold text-gray-900 text-center mb-3">
                  {stat.label}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 text-center text-sm">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 mb-16 shadow-lg"
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why <span className="text-red-600">Hemo-Grid</span> Works
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                className="text-center p-6 bg-gray-50 rounded-2xl border border-gray-200 hover:border-red-200 transition-colors duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Real Impact Story */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-gradient-to-r from-red-600 to-red-700 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -mr-32 -mt-32 opacity-10"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full -ml-32 -mb-32 opacity-10"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
            <div>
              <h3 className="text-3xl font-bold mb-6">Real Impact: Lahore Emergency</h3>
              <p className="text-red-100 text-lg mb-6">
                "During the Lahore factory incident, Hemo-Grid connected 47 donors with victims in under 45 minutes. The system's rapid response helped save 12 critical patients who needed immediate transfusions."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mr-4">
                  <FiUser className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-semibold">Dr. Ayesha Khan</p>
                  <p className="text-red-200">Emergency Director, Lahore General Hospital</p>
                </div>
              </div>
            </div>
            
            <motion.div 
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="bg-white bg-opacity-10 rounded-2xl p-6 text-center backdrop-blur-sm">
                <div className="text-3xl font-bold mb-2">47</div>
                <div className="text-red-200">Donors Responded</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-2xl p-6 text-center backdrop-blur-sm">
                <div className="text-3xl font-bold mb-2">45</div>
                <div className="text-red-200">Minutes Response</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-2xl p-6 text-center backdrop-blur-sm">
                <div className="text-3xl font-bold mb-2">12</div>
                <div className="text-red-200">Lives Saved</div>
              </div>
              <div className="bg-white bg-opacity-10 rounded-2xl p-6 text-center backdrop-blur-sm">
                <div className="text-3xl font-bold mb-2">100%</div>
                <div className="text-red-200">Match Accuracy</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ImpactStats;