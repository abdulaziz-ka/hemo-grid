import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiMapPin, 
  FiMessageSquare, 
  FiUsers, 
  FiHeart,
  FiSmartphone,
  FiShield,
  FiMap,
  FiCheck,
  FiX,
  FiArrowRight,
  FiDroplet
} from 'react-icons/fi';

function ProcessFlow() {
  const [activeStep, setActiveStep] = useState(1);
  
  const steps = [
    {
      step: 1,
      icon: <FiMapPin className="w-8 h-8" />,
      title: "Urgent Need Arises",
      description: "A patient requires blood. Instead of frantic social media posts, the recipient visits Hemo-Grid and enters the required blood type and location near a major Pakistani hospital.",
      color: "from-red-600 to-red-700",
      iconColor: "text-red-600",
      highlight: "Location-based search within 5km radius"
    },
    {
      step: 2,
      icon: <FiSmartphone className="w-8 h-8" />,
      title: "Instant SMS Notification",
      description: "Compatible donors within 5km receive an immediate SMS alert on their Pakistani mobile number—no app required. The message contains a secure link to respond.",
      color: "from-blue-600 to-blue-700",
      iconColor: "text-blue-600",
      highlight: "SMS gateway ensures 99% delivery rate"
    },
    {
      step: 3,
      icon: <FiMessageSquare className="w-8 h-8" />,
      title: "Secure Double-Blind Connection",
      description: "Donor clicks the secure link—no login needed. A private chat opens where both parties coordinate meeting details. Phone numbers remain hidden unless voluntarily shared.",
      color: "from-purple-600 to-purple-700",
      iconColor: "text-purple-600",
      highlight: "Token-based authentication protects privacy"
    },
    {
      step: 4,
      icon: <FiHeart className="w-8 h-8" />,
      title: "Life-Saving Donation",
      description: "Donor and recipient meet at the predetermined hospital location. The donation takes place, and a life is saved through Pakistan's digital blood lifeline.",
      color: "from-green-600 to-green-700",
      iconColor: "text-green-600",
      highlight: "Cooldown periods protect donor health"
    }
  ];

  // Blood drop animation component
  const BloodDrop = ({ style, delay }) => (
    <motion.div
      className="absolute text-red-500 opacity-20"
      style={style}
      initial={{ y: -100, opacity: 0 }}
      animate={{ 
        y: ["0%", "100%"],
        opacity: [0, 0.3, 0],
        scale: [0.8, 1, 0.8]
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
    >
      <FiDroplet className="w-12 h-12" />
    </motion.div>
  );

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Animated blood drops in background */}
      <BloodDrop style={{ top: '10%', left: '5%' }} delay={0} />
      <BloodDrop style={{ top: '20%', left: '15%' }} delay={1} />
      <BloodDrop style={{ top: '15%', left: '85%' }} delay={2} />
      <BloodDrop style={{ top: '30%', left: '75%' }} delay={3} />
      <BloodDrop style={{ top: '40%', left: '10%' }} delay={4} />
      <BloodDrop style={{ top: '50%', left: '90%' }} delay={5} />
      <BloodDrop style={{ top: '60%', left: '20%' }} delay={6} />
      <BloodDrop style={{ top: '70%', left: '80%' }} delay={7} />
      
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-1/2 opacity-10">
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
          className="text-center mb-20"
        >
          <motion.div 
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-red-100 text-red-700 text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 bg-red-600 rounded-full mr-2 animate-pulse"></span>
            Pakistan's Digital Blood Lifeline
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How <span className="text-red-600">Hemo-Grid</span> Saves Lives in Minutes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our SMS-first platform connects blood donors and recipients securely, bypassing the chaos of social media
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative mb-24">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                ease: "easeOut"
              }}
              viewport={{ once: true, margin: "-50px" }}
              className="relative"
              onMouseEnter={() => setActiveStep(step.step)}
              onMouseLeave={() => setActiveStep(1)}
            >
              {/* Step connector lines */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 -right-4 w-8 h-0.5 bg-gray-300">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-red-600 to-red-700 rounded-full"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    transition={{ duration: 1, delay: index * 0.3 + 0.5 }}
                    viewport={{ once: true }}
                  />
                </div>
              )}
              
              {/* Step Card */}
              <motion.div 
                className={`bg-white rounded-2xl p-8 h-full border ${
                  activeStep === step.step ? 'border-red-500 shadow-lg shadow-red-100' : 'border-gray-200'
                } transition-all duration-300`}
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.3 }
                }}
              >
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-12 h-12 flex items-center justify-center z-10">
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-r ${step.color} rounded-full shadow-lg`}
                    animate={{
                      scale: activeStep === step.step ? [1, 1.2, 1] : 1
                    }}
                    transition={{ duration: 0.5 }}
                  />
                  <span className="relative z-10 text-white font-bold text-lg">
                    {step.step}
                  </span>
                </div>
                
                {/* Icon Container */}
                <motion.div 
                  className={`w-16 h-16 bg-gradient-to-b from-gray-100 to-white rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg border border-gray-200`}
                  animate={{
                    rotate: activeStep === step.step ? [0, -5, 5, -5, 0] : 0,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <div className={step.iconColor}>
                    {step.icon}
                  </div>
                </motion.div>
                
                {/* Content */}
                <motion.h3 
                  className="text-xl font-semibold text-gray-900 mb-4 text-center"
                  animate={{
                    color: activeStep === step.step ? "#dc2626" : "#111827"
                  }}
                >
                  {step.title}
                </motion.h3>
                <motion.p 
                  className="text-gray-600 leading-relaxed text-center mb-4"
                >
                  {step.description}
                </motion.p>
                
                {/* Highlight badge */}
                <motion.div 
                  className="text-xs bg-red-50 text-red-700 px-3 py-1.5 rounded-full text-center"
                  animate={{
                    opacity: activeStep === step.step ? 1 : 0.7
                  }}
                >
                  {step.highlight}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* SMS Notification Demo */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 mb-20 relative overflow-hidden shadow-lg"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-100 rounded-full -mr-32 -mt-32 opacity-40"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-100 rounded-full -ml-32 -mb-32 opacity-40"></div>
          
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12 relative z-10">
            The <span className="text-red-600">Critical SMS</span> That Makes It Work
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* SMS Demo */}
            <motion.div 
              className="bg-gray-900 rounded-3xl p-6 shadow-2xl border border-gray-800 mx-auto max-w-xs"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-gray-500 rounded-full mr-1"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full mr-1"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                </div>
                <div className="text-gray-400 text-xs">10:24 AM</div>
                <div className="w-6 h-4 bg-gray-700 rounded-sm flex items-center justify-center">
                  <span className="text-xs text-gray-400">92%</span>
                </div>
              </div>
              
              <div className="bg-gray-800 rounded-2xl p-4 mb-4">
                <div className="text-white text-sm font-medium mb-1">Hemo-Grid Pakistan</div>
                <div className="text-gray-400 text-xs mb-2">+92 300 1234567</div>
                
                <div className="bg-red-900 bg-opacity-20 rounded-lg p-3 border border-red-800 border-opacity-50">
                  <p className="text-white text-sm mb-3">Urgent: Someone needs O+ blood near Services Hospital, Lahore.</p>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <a href="#" className="bg-green-600 hover:bg-green-700 text-white text-xs text-center py-2 rounded-lg transition-colors">
                      Accept
                    </a>
                    <a href="#" className="bg-gray-700 hover:bg-gray-600 text-gray-300 text-xs text-center py-2 rounded-lg transition-colors">
                      Ignore
                    </a>
                  </div>
                  
                  <p className="text-gray-400 text-xs mt-3">Message ID: #HG92748</p>
                </div>
              </div>
              
              <div className="text-center text-gray-600 text-xs">
                Reply STOP to unsubscribe
              </div>
            </motion.div>
            
            {/* SMS Benefits */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              viewport={{ once: true }}
            >
              <h4 className="text-2xl font-bold text-gray-900 mb-6">Why SMS is Our Primary Channel</h4>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-lg mr-4">
                    <FiUsers className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h5 className="text-gray-900 font-semibold">Universal Reach</h5>
                    <p className="text-gray-600">Works on all mobile phones—no smartphone or app required</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-purple-100 p-2 rounded-lg mr-4">
                    <FiSmartphone className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h5 className="text-gray-900 font-semibold">Instant Delivery</h5>
                    <p className="text-gray-600">SMS notifications arrive within seconds, critical for emergencies</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-lg mr-4">
                    <FiCheck className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h5 className="text-gray-900 font-semibold">High Open Rates</h5>
                    <p className="text-gray-600">98% of SMS messages are read within 3 minutes of receipt</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-lg mr-4">
                    <FiMap className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h5 className="text-gray-900 font-semibold">Pakistan-Optimized</h5>
                    <p className="text-gray-600">Integrated with local Pakistani telecom providers for reliability</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Security & Privacy Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 mb-20 shadow-lg"
        >
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            <span className="text-red-600">Privacy-First</span> Design
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Privacy Feature 1 */}
            <motion.div 
              className="text-center p-6 bg-gray-50 rounded-2xl border border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FiShield className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Double-Blind System</h4>
              <p className="text-gray-600">Phone numbers remain completely hidden until donors voluntarily share them</p>
            </motion.div>
            
            {/* Privacy Feature 2 */}
            <motion.div 
              className="text-center p-6 bg-gray-50 rounded-2xl border border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FiShield className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Secure Token Authentication</h4>
              <p className="text-gray-600">One-time secure tokens in SMS links eliminate the need for passwords</p>
            </motion.div>
            
            {/* Privacy Feature 3 */}
            <motion.div 
              className="text-center p-6 bg-gray-50 rounded-2xl border border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FiMap className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Generalized Locations</h4>
              <p className="text-gray-600">Donors are shown only within a 5km radius—exact addresses are never revealed</p>
            </motion.div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            viewport={{ once: true }}
            className="inline-block bg-gradient-to-r from-red-100 to-red-50 rounded-2xl p-1 mb-8 border border-red-200"
          >
            <div className="bg-white rounded-xl py-3 px-6">
              <p className="text-lg text-gray-700 font-medium">
                Every minute, <span className="text-red-600 font-bold">3 people</span> in Pakistan need blood
              </p>
            </div>
          </motion.div>
          
          <p className="text-xl text-gray-700 mb-8 font-light">
            Join Pakistan's digital blood lifeline today
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
                href="/find-donor"
                className="relative inline-block px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center justify-center">
                  Find a Donor Now
                  <FiArrowRight className="w-5 h-5 ml-2" />
                </span>
              </motion.a>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block relative"
            >
              <motion.a
                href="/register-donor"
                className="inline-block px-8 py-4 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-xl transition-all duration-300 border border-gray-300 shadow-md hover:shadow-lg"
              >
                <span className="flex items-center justify-center">
                  Become a Donor
                  <FiArrowRight className="w-5 h-5 ml-2" />
                </span>
              </motion.a>
            </motion.div>
          </div>
          
          <motion.p 
            className="text-gray-500 mt-6 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            viewport={{ once: true }}
          >
            Registration takes less than 3 minutes
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

export default ProcessFlow;