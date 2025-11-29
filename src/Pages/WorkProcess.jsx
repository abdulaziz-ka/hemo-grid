import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiDroplet, 
  FiSearch, 
  FiMessageSquare, 
  FiUser, 
  FiClock,
  FiCheckCircle,
  FiMapPin,
  FiSmartphone,
  FiShield,
  FiHeart,
  FiArrowRight,
  FiPlus,
  FiMinus,
  FiHelpCircle
} from 'react-icons/fi';

const WorkProcess = () => {
  const [activeTab, setActiveTab] = useState('recipients');
  const [openQuestion, setOpenQuestion] = useState(null);

  // Animated blood drop component
  const BloodDrop = ({ style, delay }) => (
    <motion.div
      className="absolute text-red-500/10"
      style={style}
      initial={{ y: 0, opacity: 0 }}
      animate={{
        y: [0, -40, 0],
        opacity: [0, 0.2, 0],
      }}
      transition={{
        duration: Math.random() * 8 + 6,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
    >
      <FiDroplet />
    </motion.div>
  );

  // Generate random blood drops for background
  const bloodDrops = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 16 + 12,
    delay: Math.random() * 3
  }));

  // Recipient Process Steps
  const recipientSteps = [
    {
      step: 1,
      title: "Search for Donors",
      description: "Enter your location and required blood type to find compatible donors within a 5km radius.",
      icon: <FiSearch className="w-8 h-8" />,
      illustration: (
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <div className="bg-white rounded-xl p-3 shadow-sm mb-3">
            <div className="flex items-center mb-2">
              <div className="w-3 h-3 bg-red-400 rounded-full mr-2"></div>
              <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
            </div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
          <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg p-3 text-center text-sm">
            Search Donors
          </div>
        </div>
      )
    },
    {
      step: 2,
      title: "Send Request",
      description: "Select a suitable donor and send a request. They'll receive an immediate SMS notification.",
      icon: <FiMessageSquare className="w-8 h-8" />,
      illustration: (
        <div className="bg-purple-50 rounded-2xl p-4 border border-purple-100 relative">
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">1</span>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm mb-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-500">Hemo-Grid</span>
              <span className="text-xs text-gray-500">Now</span>
            </div>
            <div className="bg-red-100 rounded-lg p-2 text-sm">
              <p className="font-medium">Blood needed near you</p>
              <div className="flex mt-2 gap-2">
                <div className="flex-1 bg-green-500 text-white text-center py-1 rounded text-xs">Accept</div>
                <div className="flex-1 bg-gray-300 text-center py-1 rounded text-xs">Ignore</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      step: 3,
      title: "Chat Securely",
      description: "Connect through our private chat system. Your phone number remains hidden unless you choose to share it.",
      icon: <FiUser className="w-8 h-8" />,
      illustration: (
        <div className="bg-green-50 rounded-2xl p-4 border border-green-100">
          <div className="bg-white rounded-xl p-3 shadow-sm">
            <div className="flex items-center mb-3">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-2">
                <FiUser className="text-red-600" />
              </div>
              <div>
                <div className="font-medium">Private Chat</div>
                <div className="text-xs text-gray-500">Phone numbers hidden</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="bg-gray-100 rounded-lg p-2 text-sm">
                <p>Hello, I need blood at Services Hospital</p>
              </div>
              <div className="bg-red-100 rounded-lg p-2 text-sm text-right">
                <p>I can be there in 30 minutes</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      step: 4,
      title: "Meet & Donate",
      description: "Coordinate a meeting point at the hospital. The donation takes place with medical professionals.",
      icon: <FiHeart className="w-8 h-8" />,
      illustration: (
        <div className="bg-yellow-50 rounded-2xl p-4 border border-yellow-100 text-center">
          <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <FiHeart className="text-white w-8 h-8" />
          </div>
          <div className="font-medium">Meet at Hospital</div>
          <div className="text-sm text-gray-600">Safe, coordinated donation</div>
        </div>
      )
    }
  ];

  // Donor Process Steps
  const donorSteps = [
    {
      step: 1,
      title: "Register as Donor",
      description: "Create your profile with blood type and location. Verification ensures platform safety.",
      icon: <FiUser className="w-8 h-8" />,
      illustration: (
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <div className="bg-white rounded-xl p-3 shadow-sm text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <FiUser className="text-red-600 w-6 h-6" />
            </div>
            <div className="font-medium">Donor Profile</div>
            <div className="text-xs text-gray-600 mt-1">Blood Type: O+</div>
            <div className="text-xs text-gray-600">Lahore, Pakistan</div>
            <div className="mt-3 bg-red-500 text-white text-sm py-1 rounded">Register</div>
          </div>
        </div>
      )
    },
    {
      step: 2,
      title: "Get Notified",
      description: "Receive SMS alerts when someone nearby needs your blood type. No app required.",
      icon: <FiSmartphone className="w-8 h-8" />,
      illustration: (
        <div className="bg-purple-50 rounded-2xl p-4 border border-purple-100 relative">
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">SMS</span>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-500">Hemo-Grid</span>
              <span className="text-xs text-gray-500">Now</span>
            </div>
            <div className="bg-red-100 rounded-lg p-2 text-sm">
              <p className="font-medium">Urgent: O+ blood needed</p>
              <p className="text-xs">0.8km from you</p>
              <div className="flex mt-2 gap-2">
                <div className="flex-1 bg-green-500 text-white text-center py-1 rounded text-xs">Accept</div>
                <div className="flex-1 bg-gray-300 text-center py-1 rounded text-xs">Ignore</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      step: 3,
      title: "Respond to Request",
      description: "Tap Accept in the SMS to open a secure chat, or Ignore if you're unavailable.",
      icon: <FiCheckCircle className="w-8 h-8" />,
      illustration: (
        <div className="bg-green-50 rounded-2xl p-4 border border-green-100">
          <div className="bg-white rounded-xl p-3 shadow-sm text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <FiCheckCircle className="text-green-600 w-6 h-6" />
            </div>
            <div className="font-medium">Quick Response</div>
            <div className="text-xs text-gray-600 mt-1">Accept or ignore requests</div>
            <div className="flex mt-3 gap-2">
              <div className="flex-1 bg-green-500 text-white text-sm py-1 rounded">Accept</div>
              <div className="flex-1 bg-gray-300 text-sm py-1 rounded">Ignore</div>
            </div>
          </div>
        </div>
      )
    },
    {
      step: 4,
      title: "Donate & Save Lives",
      description: "Meet at the coordinated location. Your donation can save up to 3 lives.",
      icon: <FiDroplet className="w-8 h-8" />,
      illustration: (
        <div className="bg-yellow-50 rounded-2xl p-4 border border-yellow-100 text-center">
          <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <FiDroplet className="text-white w-8 h-8" />
          </div>
          <div className="font-medium">Save Lives</div>
          <div className="text-sm text-gray-600">Your donation matters</div>
        </div>
      )
    }
  ];

  // FAQ Data
  const faqData = [
    {
      question: "Who can donate blood?",
      answer: "Most healthy adults aged 18-65 can donate blood. You must weigh at least 50kg and be in good general health. There are specific eligibility criteria related to travel, medical conditions, and medications that we check during registration."
    },
    {
      question: "How does Hemo-Grid protect my privacy?",
      answer: "We use a double-blind system where phone numbers are never shared automatically. Your exact location is never revealed—only a general area within 5km. All communications are encrypted, and you have full control over what information you choose to share."
    },
    {
      question: "Is there any cost to use Hemo-Grid?",
      answer: "Hemo-Grid is completely free for both donors and recipients. We believe that saving lives should never have a financial barrier. Our platform is supported by partnerships and grants dedicated to improving healthcare access in Pakistan."
    },
    {
      question: "How often can I donate blood?",
      answer: "For your safety, we enforce a mandatory 8-week (56 day) cooldown period between donations. This allows your body to fully recover and maintain healthy iron levels. Our system automatically tracks this and won't notify you during your cooldown period."
    },
    {
      question: "What if I need a rare blood type?",
      answer: "Hemo-Grid is especially valuable for rare blood types. Our network connects you with donors across multiple cities. If your blood type is rare, we recommend registering as a donor too—this helps build our database and helps others with similar needs."
    },
    {
      question: "How quickly can I find a donor in an emergency?",
      answer: "Most requests are fulfilled within 30-60 minutes in urban areas. Our SMS system ensures immediate notification to compatible donors within 5km. Response times may vary based on location, time of day, and blood type availability."
    }
  ];

  return (
    <div className="bg-gradient-to-b from-white to-gray-50/30 min-h-screen relative overflow-hidden">
      {/* Animated blood drops in background */}
      {bloodDrops.map(drop => (
        <BloodDrop 
          key={drop.id} 
          style={{ 
            left: drop.left, 
            top: drop.top,
            fontSize: `${drop.size}px`
          }}
          delay={drop.delay}
        />
      ))}
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-red-100 text-red-700 text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 bg-red-600 rounded-full mr-2 animate-pulse"></span>
            How Hemo-Grid Works
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Saving Lives Made <span className="text-red-600">Simple</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Our streamlined process connects those in need with willing donors in minutes, not hours. 
            See how Hemo-Grid makes blood donation effortless and efficient.
          </motion.p>
        </div>
      </section>

      {/* Audience Tabs Section */}
      <section className="py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex border-b border-gray-200 mb-12">
            <button
              onClick={() => setActiveTab('recipients')}
              className={`py-4 px-6 font-medium text-lg border-b-2 transition-all duration-300 ${
                activeTab === 'recipients'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              For Those Needing Blood
            </button>
            <button
              onClick={() => setActiveTab('donors')}
              className={`py-4 px-6 font-medium text-lg border-b-2 transition-all duration-300 ${
                activeTab === 'donors'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              For Blood Donors
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'recipients' ? (
              <motion.div
                key="recipients"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-20"
              >
                {recipientSteps.map((step, index) => (
                  <div key={index} className="flex flex-col md:flex-row items-start gap-10">
                    <div className="md:w-1/2">
                      <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
                      >
                        <div className="flex items-center mb-6">
                          <div className="w-14 h-14 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl flex items-center justify-center text-white mr-4 shadow-md">
                            {step.icon}
                          </div>
                          <div>
                            <div className="text-sm text-gray-500">Step {step.step}</div>
                            <h3 className="text-2xl font-semibold text-gray-900">{step.title}</h3>
                          </div>
                        </div>
                        <p className="text-gray-600 text-lg mb-6">{step.description}</p>
                        <div className="bg-red-50 rounded-xl p-4 border border-red-100">
                          <div className="flex items-center text-red-700">
                            <FiClock className="mr-2" />
                            <span className="font-medium">Typically takes 2-5 minutes</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                    <div className="md:w-1/2">
                      <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        viewport={{ once: true, margin: "-50px" }}
                        className="sticky top-24"
                      >
                        {step.illustration}
                      </motion.div>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="donors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-20"
              >
                {donorSteps.map((step, index) => (
                  <div key={index} className="flex flex-col md:flex-row items-start gap-10">
                    <div className="md:w-1/2">
                      <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
                      >
                        <div className="flex items-center mb-6">
                          <div className="w-14 h-14 bg-gradient-to-r from-red-600 to-red-700 rounded-2xl flex items-center justify-center text-white mr-4 shadow-md">
                            {step.icon}
                          </div>
                          <div>
                            <div className="text-sm text-gray-500">Step {step.step}</div>
                            <h3 className="text-2xl font-semibold text-gray-900">{step.title}</h3>
                          </div>
                        </div>
                        <p className="text-gray-600 text-lg mb-6">{step.description}</p>
                        <div className="bg-red-50 rounded-xl p-4 border border-red-100">
                          <div className="flex items-center text-red-700">
                            <FiShield className="mr-2" />
                            <span className="font-medium">Your privacy is protected</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                    <div className="md:w-1/2">
                      <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        viewport={{ once: true, margin: "-50px" }}
                        className="sticky top-24"
                      >
                        {step.illustration}
                      </motion.div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-4xl font-bold text-gray-900 mb-6"
            >
              Frequently Asked <span className="text-red-600">Questions</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true, margin: "-50px" }}
              className="text-xl text-gray-600"
            >
              Everything you need to know about using Hemo-Grid
            </motion.p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200"
              >
                <button
                  onClick={() => setOpenQuestion(openQuestion === index ? null : index)}
                  className="flex items-center justify-between w-full p-6 text-left font-medium text-gray-900 hover:bg-gray-100 transition-colors duration-300"
                >
                  <span className="flex items-center">
                    <FiHelpCircle className="text-red-600 mr-3" />
                    {faq.question}
                  </span>
                  {openQuestion === index ? (
                    <FiMinus className="text-red-600 flex-shrink-0" />
                  ) : (
                    <FiPlus className="text-red-600 flex-shrink-0" />
                  )}
                </button>
                <AnimatePresence>
                  {openQuestion === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-gray-600 bg-white">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-red-700 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-3xl md:text-4xl font-bold text-white mb-6"
          >
            Ready to <span className="text-yellow-300">Make a Difference</span>?
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-xl text-red-100 mb-10 max-w-3xl mx-auto"
          >
            Join thousands of Pakistanis who are using Hemo-Grid to save lives in their community
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="/find-donor"
              className="inline-flex items-center px-8 py-4 bg-white text-red-700 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiSearch className="mr-3 w-5 h-5" />
              Find a Donor
              <FiArrowRight className="ml-3 w-5 h-5" />
            </motion.a>
            
            <motion.a
              href="/register-donor"
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-red-700 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FiUser className="mr-3 w-5 h-5" />
              Become a Donor
              <FiArrowRight className="ml-3 w-5 h-5" />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default WorkProcess;