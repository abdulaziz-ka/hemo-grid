import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  FiDroplet, 
  FiHeart, 
  FiUsers, 
  FiTarget, 
  FiShield, 
  FiClock,
  FiStar,
  FiMap,
  FiUser,
  FiAward,
  FiGlobe,
  FiCalendar,
  FiLayers,
  FiLock,
  FiMessageSquare,
  FiArrowRight,
  FiActivity
} from 'react-icons/fi';

const About = () => {
  const [activeTimeline, setActiveTimeline] = useState(0);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [1, 1, 0.3, 0.3]);

  // Animated blood drop component
  const BloodDrop = ({ style, delay, size }) => (
    <motion.div
      className="absolute text-red-500/20"
      style={style}
      initial={{ y: 0, opacity: 0 }}
      animate={{
        y: [0, -60, 0],
        opacity: [0, 0.4, 0],
        scale: [1, 1.1, 1]
      }}
      transition={{
        duration: Math.random() * 10 + 8,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
    >
      <FiDroplet style={{ fontSize: `${size}px` }} />
    </motion.div>
  );

  // Generate random blood drops for background
  const bloodDrops = Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 20 + 15,
    delay: Math.random() * 5
  }));

  // Mission Statement Data
  const missionPoints = [
    {
      icon: <FiHeart className="w-8 h-8" />,
      title: "Our Mission",
      description: "To save lives by instantly connecting blood donors and recipients through a secure, efficient, and location-based platform, eliminating the delays and risks of traditional methods."
    },
    {
      icon: <FiTarget className="w-8 h-8" />,
      title: "The Crisis",
      description: "Every day in Pakistan, families face desperate searches for blood donors through chaotic social media posts and endless phone calls during life-threatening emergencies."
    },
    {
      icon: <FiShield className="w-8 h-8" />,
      title: "Our Revolution",
      description: "Hemo-Grid transforms this chaos into a streamlined digital ecosystem that connects those in need with willing donors in minutes, not hours, with complete privacy and security."
    }
  ];

  // Timeline Data
  const timelineData = [
    {
      year: "2023",
      title: "The Vision Ignited",
      description: "Witnessing critical delays in emergency blood donations inspired our founders to create a technological solution for Pakistan's blood crisis.",
      icon: <FiDroplet className="w-6 h-6" />,
      color: "from-red-500 to-red-600"
    },
    {
      year: "2024 Q1",
      title: "Architecture Designed",
      description: "Developed our secure double-blind matching system and partnered with Pakistani telecom providers for reliable SMS delivery.",
      icon: <FiLayers className="w-6 h-6" />,
      color: "from-orange-500 to-orange-600"
    },
    {
      year: "2024 Q2",
      title: "Pilot Launch",
      description: "Successfully tested in Lahore, Karachi, and Islamabad with hospitals and blood banks, achieving 94% response rate.",
      icon: <FiActivity className="w-6 h-6" />,
      color: "from-amber-500 to-amber-600"
    },
    {
      year: "Present",
      title: "National Expansion",
      description: "Officially launched across major Pakistani cities, creating Pakistan's first digital blood donation network.",
      icon: <FiGlobe className="w-6 h-6" />,
      color: "from-emerald-500 to-emerald-600"
    },
    {
      year: "Future",
      title: "AI & USSD Integration",
      description: "Implementing predictive analytics, intelligent matching, and feature phone access to reach every Pakistani.",
      icon: <FiStar className="w-6 h-6" />,
      color: "from-blue-500 to-blue-600"
    }
  ];

  // Team Data
  const teamData = [
    {
      name: "Dr. Ali Rahman",
      role: "Medical Director",
      bio: "Emergency physician with 12+ years experience. Leads our donor health and safety protocols.",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&q=80",
      animationDelay: 0
    },
    {
      name: "Sarah Khan",
      role: "Tech Lead",
      bio: "Software engineer specializing in secure platform development. Ensures our technology remains reliable and private.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&q=80",
      animationDelay: 0.1
    },
    {
      name: "Usman Ahmed",
      role: "Community Director",
      bio: "Leads our donor outreach programs and partnerships with hospitals across Pakistan.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&q=80",
      animationDelay: 0.2
    },
    {
      name: "Fatima Malik",
      role: "Operations Director",
      bio: "Manages day-to-day platform operations and ensures seamless experiences for donors and recipients.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&q=80",
      animationDelay: 0.3
    }
  ];

  // Trust & Safety Data
  const safetyData = [
    {
      icon: <FiClock className="w-8 h-8" />,
      title: "Intelligent Cooldown Periods",
      description: "Automated 8-week intervals between donations protect donor health and ensure blood quality."
    },
    {
      icon: <FiShield className="w-8 h-8" />,
      title: "Advanced Anti-Spam System",
      description: "Smart request limits prevent system abuse while ensuring urgent needs get immediate attention."
    },
    {
      icon: <FiLock className="w-8 h-8" />,
      title: "Military-Grade Encryption",
      description: "End-to-end encryption protects all personal data and communications on our platform."
    },
    {
      icon: <FiMap className="w-8 h-8" />,
      title: "Privacy-First Location",
      description: "Precise 5km radius matching without revealing exact addresses protects everyone's privacy."
    }
  ];

  // Partners Data
  const partnersData = [
    { name: "Services Hospital", logo: "🏥", description: "Leading healthcare partner in Lahore" },
    { name: "Jinnah Hospital", logo: "⚕️", description: "Emergency care specialists in Karachi" },
    { name: "Pakistan Red Crescent", logo: "🕊️", description: "National humanitarian organization" },
    { name: "Health Ministry", logo: "🇵🇰", description: "Government health initiative support" },
    { name: "Edhi Foundation", logo: "❤️", description: "Largest social welfare organization" },
    { name: "Chhipa Welfare", logo: "🆘", description: "Emergency response and medical care" }
  ];

  // Stats Data
  const statsData = [
    { value: "1,247+", label: "Lives Saved", icon: <FiHeart className="w-8 h-8" /> },
    { value: "5,892+", label: "Active Donors", icon: <FiUsers className="w-8 h-8" /> },
    { value: "94%", label: "Response Rate", icon: <FiActivity className="w-8 h-8" /> },
    { value: "12+", label: "Cities Covered", icon: <FiMap className="w-8 h-8" /> }
  ];

  return (
    <div className="bg-gradient-to-b from-white to-gray-50/30 relative overflow-hidden">
      {/* Animated blood drops in background */}
      {bloodDrops.map(drop => (
        <BloodDrop 
          key={drop.id} 
          style={{ 
            left: drop.left, 
            top: drop.top,
          }}
          size={drop.size}
          delay={drop.delay}
        />
      ))}
      
      {/* Hero Section */}
      <section className="pt-40 pb-28 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-gradient-to-r from-red-100 to-red-50 text-red-700 text-sm font-medium mb-8 shadow-sm border border-red-200"
          >
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse"></span>
            Transforming Emergency Response in Pakistan
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight"
          >
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-700">Digital Lifeline</span><br />Pakistan Deserves
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed"
          >
            We're revolutionizing how Pakistan responds to blood emergencies through technology, 
            creating a seamless connection between those who need blood and those willing to donate.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="/find-donor"
              className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative flex items-center">
                <FiDroplet className="mr-3 w-5 h-5" />
                Find a Donor Now
                <FiArrowRight className="ml-3 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </motion.a>
            
            <motion.a
              href="/register-donor"
              className="group inline-flex items-center px-8 py-4 bg-white border border-gray-300 text-gray-800 font-semibold rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden hover:border-red-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative flex items-center">
                <FiUsers className="mr-3 w-5 h-5" />
                Become a Donor
                <FiArrowRight className="ml-3 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white relative z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {statsData.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className="text-center"
              >
                <div className="bg-red-100 w-16 h-16 rounded-2xl flex items-center justify-center text-red-600 mb-4 mx-auto shadow-sm">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement Section */}
      <section className="py-28 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Why <span className="text-red-600">Hemo-Grid</span> Exists
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              In critical moments, technology should save lives—not create barriers. We're here to ensure it does.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {missionPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true, margin: "-50px" }}
                className="group"
              >
                <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 h-full border border-gray-100 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
                  
                  <motion.div 
                    className="w-20 h-20 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl flex items-center justify-center text-white mb-6 mx-auto shadow-lg relative z-10"
                    whileHover={{
                      rotate: [0, -5, 5, 0],
                      transition: { duration: 0.5 }
                    }}
                  >
                    {point.icon}
                  </motion.div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center relative z-10">
                    {point.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-center relative z-10">
                    {point.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Timeline Section */}
      <section className="py-28 bg-gradient-to-br from-gray-50 to-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Our <span className="text-red-600">Journey</span> of Innovation
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              From a powerful idea to a life-saving platform—here's how we're transforming emergency response in Pakistan
            </motion.p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-red-100 to-red-200"></div>
            
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true, margin: "-50px" }}
                className={`flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center mb-16 relative`}
                onMouseEnter={() => setActiveTimeline(index)}
              >
                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} mb-6 md:mb-0`}>
                  <motion.div 
                    className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100"
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className={`inline-block bg-gradient-to-r ${item.color} text-white text-sm font-medium px-3 py-1 rounded-full mb-4`}>
                      {item.year}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </motion.div>
                </div>
                
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white rounded-full border-4 border-red-500 shadow-lg z-10 flex items-center justify-center">
                  <motion.div 
                    animate={{ scale: activeTimeline === index ? 1.2 : 1 }}
                    transition={{ duration: 0.3 }}
                    className="w-2 h-2 bg-red-500 rounded-full"
                  ></motion.div>
                </div>
                
                {/* Icon */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'} flex justify-center`}>
                  <motion.div 
                    className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center text-red-600 shadow-lg border border-gray-100"
                    animate={{ 
                      scale: activeTimeline === index ? 1.1 : 1,
                      boxShadow: activeTimeline === index ? "0 10px 25px -5px rgba(239, 68, 68, 0.3)" : "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {item.icon}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Showcase Section */}
      <section className="py-28 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              The <span className="text-red-600">Visionaries</span> Behind the Mission
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Dedicated professionals working tirelessly to create Pakistan's most reliable blood donation network
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamData.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: member.animationDelay }}
                viewport={{ once: true, margin: "-50px" }}
                className="group"
              >
                <div className="bg-gradient-to-b from-white to-gray-50 rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 h-full border border-gray-100 text-center overflow-hidden">
                  <div className="relative mb-6">
                    <div className="relative inline-block">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-white shadow-lg"
                      />
                      <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-r from-red-600 to-red-700 rounded-full flex items-center justify-center shadow-md">
                        <FiUser className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-red-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                  <div className="text-red-600 font-medium mb-4">{member.role}</div>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                  
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <div className="flex justify-center space-x-2">
                      {[...Array(5)].map((_, i) => (
                        <FiStar 
                          key={i} 
                          className="w-4 h-4 text-yellow-400 fill-current" 
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Safety Section */}
      <section className="py-28 bg-gradient-to-br from-red-50 to-red-100/30 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Uncompromising <span className="text-red-600">Safety & Privacy</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Our commitment to protecting donors, recipients, and their data is at the core of everything we do
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {safetyData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true, margin: "-50px" }}
                className="group"
              >
                <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 h-full border border-gray-100 text-center">
                  <motion.div 
                    className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 mb-6 mx-auto shadow-sm"
                    whileHover={{
                      rotate: [0, -5, 5, 0],
                      transition: { duration: 0.5 }
                    }}
                  >
                    {item.icon}
                  </motion.div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners & Supporters Section */}
      <section className="py-28 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              Trusted by <span className="text-red-600">Pakistan's</span> Leading Organizations
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              We partner with healthcare institutions and NGOs to ensure our platform reaches those who need it most
            </motion.p>
          </div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            {partnersData.map((partner, index) => (
             <motion.div
  viewport={{ once: true, margin: "-50px" }}
  whileHover={{ y: -5 }}
  transition={{ duration: 0.3 }}
  className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg border border-gray-100 text-center flex flex-col items-center justify-center"
>

                <div className="text-4xl mb-4">{partner.logo}</div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">{partner.name}</h3>
                <p className="text-xs text-gray-500">{partner.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 bg-gradient-to-r from-red-600 to-red-700 relative z-10 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <FiDroplet 
              key={i}
              className="absolute text-white"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 30 + 20}px`,
                opacity: Math.random() * 0.3 + 0.1
              }}
            />
          ))}
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Join the <span className="text-yellow-300">Life-Saving</span> Revolution
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xl text-red-100 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Whether you need blood or can donate, together we can build a stronger, healthier Pakistan where no one has to struggle to find blood in an emergency.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="/find-donor"
              className="group inline-flex items-center px-8 py-4 bg-white text-red-700 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiDroplet className="mr-3 w-5 h-5" />
              Find a Donor
              <FiArrowRight className="ml-3 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
            </motion.a>
            
            <motion.a
              href="/register-donor"
              className="group inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-red-700 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiUsers className="mr-3 w-5 h-5" />
              Become a Donor
              <FiArrowRight className="ml-3 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;