import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaAward, FaRibbon, FaCheckCircle, FaUsers, FaStar, FaTrophy, FaHandHoldingHeart } from 'react-icons/fa';

function DonorTiers() {
  const [activeLevel, setActiveLevel] = useState('hero');
  
  const recognitionLevels = [
    {
      name: "First-Time Donor",
      badge: <FaHeart className="text-pink-500" />,
      description: "Begin your lifesaving journey",
      requirements: "Donate blood for the first time",
      benefits: [
        "Welcome kit with donor card",
        "Basic donor profile",
        "Listed in search results",
        "Email notifications"
      ],
      color: "pink",
      icon: <FaHeart className="text-white text-xl" />
    },
    {
      name: "Regular Donor",
      badge: <FaAward className="text-blue-500" />,
      description: "Consistent commitment to saving lives",
      requirements: "3+ successful donations",
      benefits: [
        "Verified donor status",
        "Priority in search results",
        "Digital certificate of appreciation",
        "Donation history tracking",
        "Special recognition badge"
      ],
      color: "blue",
      icon: <FaAward className="text-white text-xl" />
    },
    {
      name: "Life Saver Hero",
      badge: <FaRibbon className="text-red-500" />,
      description: "Exceptional dedication to the cause",
      requirements: "10+ successful donations",
      benefits: [
        "Featured donor status",
        "Top placement in search results",
        "Personalized thank you letter",
        "Community spotlight feature",
        "Exclusive hero badge",
        "Priority notifications for urgent needs"
      ],
      color: "red",
      icon: <FaRibbon className="text-white text-xl" />
    }
  ];

  const getColorClasses = (color, isBg = false) => {
    switch(color) {
      case 'pink': return isBg ? 'bg-pink-100' : 'text-pink-600';
      case 'blue': return isBg ? 'bg-blue-100' : 'text-blue-600';
      case 'red': return isBg ? 'bg-red-100' : 'text-red-600';
      default: return isBg ? 'bg-gray-100' : 'text-gray-600';
    }
  };

  const getBorderColor = (color) => {
    switch(color) {
      case 'pink': return 'border-pink-200';
      case 'blue': return 'border-blue-200';
      case 'red': return 'border-red-200';
      default: return 'border-gray-200';
    }
  };

  const stats = [
    { value: '50,000+', label: 'Lives Saved' },
    { value: '25,000+', label: 'Active Donors' },
    { value: '100%', label: 'Free Service' },
    { value: '24/7', label: 'Support' }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-r from-red-50 to-pink-50 opacity-50"></div>
      <div className="absolute top-20 -left-20 w-72 h-72 bg-pink-100 rounded-full mix-blend-multiply opacity-20 animate-blob"></div>
      <div className="absolute top-40 -right-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply opacity-20 animate-blob animation-delay-2000"></div>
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
            Completely Free Service
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Donor <span className="text-red-600">Recognition</span> Levels
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We celebrate every donor's contribution. Your commitment to saving lives is recognized through our free tier system - no payments, just appreciation.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-md border border-gray-100">
              <div className="text-3xl font-bold text-red-600 mb-2">{stat.value}</div>
              <div className="text-sm text-slate-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Recognition Levels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {recognitionLevels.map((level, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                ease: "easeOut"
              }}
              viewport={{ once: true, margin: "-50px" }}
              className={`relative rounded-2xl overflow-hidden border ${getBorderColor(level.color)} bg-white shadow-lg hover:shadow-xl transition-all duration-300`}
              onMouseEnter={() => setActiveLevel(level.name.toLowerCase().replace(' ', '-'))}
            >
              <div className={`p-8 ${getColorClasses(level.color, true)}`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-slate-900">{level.name}</h3>
                  <span className="text-2xl">{level.badge}</span>
                </div>
                <p className="text-slate-700">{level.description}</p>
              </div>
              
              <div className="p-8">
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-slate-500 mb-2">Requirements:</h4>
                  <p className="text-slate-800">{level.requirements}</p>
                </div>
                
                <h4 className="text-sm font-semibold text-slate-500 mb-4">Benefits & Recognition:</h4>
                <ul className="space-y-3 mb-8">
                  {level.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-3 mt-1 text-green-500">
                        <FaCheckCircle />
                      </span>
                      <span className="text-slate-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 px-6 rounded-xl font-semibold bg-white border ${getBorderColor(level.color)} ${getColorClasses(level.color)} transition-colors duration-300 shadow-md hover:${getColorClasses(level.color, true)}`}
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Community Recognition */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-gradient-to-r from-red-50 to-pink-50 rounded-3xl p-8 md:p-12 shadow-lg border border-red-100 mb-16"
        >
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500 rounded-full mb-6">
              <FaHandHoldingHeart className="text-white text-2xl" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Our Appreciation for Every Donor</h3>
            <p className="text-lg text-slate-700 mb-6">
              We believe every blood donor is a hero. That's why we've created a recognition system that celebrates your contributions without any cost. 
              From your first donation to your tenth, we're here to honor your commitment to saving lives.
            </p>
            <div className="bg-white rounded-xl p-6 inline-flex items-center shadow-md">
              <FaStar className="text-yellow-400 text-2xl mr-2" />
              <span className="text-slate-800 font-medium">100% free - now and forever</span>
            </div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <p className="text-xl text-slate-700 mb-8 font-light">
            Ready to make a difference and join our community of lifesavers?
          </p>
          
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block relative"
          >
            <motion.div 
              className="absolute inset-0 bg-red-600 rounded-xl"
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.7, 0.4, 0.7]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity
              }}
            />
            <motion.a
              href="/register"
              className="relative inline-block px-10 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              whileHover={{ 
                background: ["linear-gradient(to right, #dc2626, #b91c1c)", "linear-gradient(to right, #b91c1c, #991b1b)", "linear-gradient(to right, #dc2626, #b91c1c)"],
                transition: { duration: 0.5 }
              }}
            >
              <span className="flex items-center justify-center">
                Join as a Donor - It's Free
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </motion.a>
          </motion.div>
          
          <motion.p 
            className="text-slate-500 mt-6 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1 }}
            viewport={{ once: true }}
          >
            No fees, no subscriptions, no hidden costs - just lifesaving
          </motion.p>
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
}

export default DonorTiers;