import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiMapPin, 
  FiFilter, 
  FiDroplet, 
  FiHome, 
  FiAward, 
  FiCheckCircle, 
  FiSearch, 
  FiClock, 
  FiArrowRight,
  FiUser
} from 'react-icons/fi';

function FeatureSpotlightSearch() {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const filters = [
    { id: 'all', label: 'All Donors', icon: <FiDroplet className="w-4 h-4" /> },
    { id: 'available', label: 'Available Now', icon: <FiCheckCircle className="w-4 h-4" /> },
    { id: 'nearby', label: 'Near Hospital', icon: <FiHome className="w-4 h-4" /> },
    { id: 'premium', label: 'Premium Heroes', icon: <FiAward className="w-4 h-4" /> }
  ];

  const donors = [
    { id: 1, name: 'Sarah M.', type: 'O+', status: 'available', tier: 'premium', distance: '0.8km', lastDonation: '2 weeks ago' },
    { id: 2, name: 'Michael T.', type: 'A-', status: 'available', tier: 'community', distance: '1.2km', lastDonation: '3 weeks ago' },
    { id: 3, name: 'Jessica L.', type: 'B+', status: 'unavailable', tier: 'premium', distance: '1.5km', lastDonation: '1 month ago' },
    { id: 4, name: 'David K.', type: 'AB+', status: 'available', tier: 'community', distance: '2.1km', lastDonation: '2 months ago' },
    { id: 5, name: 'Emma R.', type: 'O-', status: 'available', tier: 'premium', distance: '2.3km', lastDonation: '3 weeks ago' }
  ];

  const hospitals = [
    { id: 1, name: 'City General Hospital', distance: '0.5km' },
    { id: 2, name: 'Central Medical Center', distance: '1.8km' }
  ];

  // Blood drop animation component (same as in ProcessFlow)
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
      {/* Animated blood drops in background (same as ProcessFlow) */}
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
            Advanced Search Technology
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Intelligent Donor <span className="text-red-600">Matching</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our advanced search and mapping system connects those in need with the most suitable donors in real-time
          </p>
        </motion.div>

        {/* Split Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Mockup */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            {/* Mockup Container */}
            <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
              {/* Mockup Header */}
              <div className="bg-gradient-to-r from-red-600 to-red-700 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FiMapPin className="text-white mr-2" />
                    <span className="font-semibold">Current Location</span>
                  </div>
                  <div className="text-sm">Lahore, Pakistan</div>
                </div>
              </div>
              
              {/* Map Area */}
              <div className="relative h-80 bg-gradient-to-br from-red-50 to-pink-50 overflow-hidden">
                {/* Grid Lines */}
                <div className="absolute inset-0 opacity-20">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="absolute w-full h-px bg-gray-400" style={{ top: `${i * 10}%` }}></div>
                  ))}
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="absolute h-full w-px bg-gray-400" style={{ left: `${i * 10}%` }}></div>
                  ))}
                </div>
                
                {/* Hospital Markers */}
                {hospitals.map(hospital => (
                  <motion.div 
                    key={hospital.id}
                    className="absolute w-10 h-10 bg-red-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer"
                    style={{ 
                      top: `${20 + hospital.id * 25}%`, 
                      left: `${30 + hospital.id * 10}%` 
                    }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <FiHome className="text-white" />
                  </motion.div>
                ))}
                
                {/* Donor Markers */}
                {donors.map(donor => (
                  <motion.div 
                    key={donor.id}
                    className={`absolute w-8 h-8 rounded-full flex items-center justify-center shadow-lg cursor-pointer ${
                      donor.tier === 'premium' ? 'bg-yellow-400' : 'bg-green-500'
                    }`}
                    style={{ 
                      top: `${15 + donor.id * 15}%`, 
                      left: `${20 + donor.id * 12}%` 
                    }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <FiDroplet className={donor.tier === 'premium' ? 'text-yellow-800' : 'text-white'} />
                  </motion.div>
                ))}
                
                {/* User Location Marker */}
                <motion.div 
                  className="absolute w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg"
                  style={{ top: '50%', left: '50%' }}
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <div className="absolute inset-0 border-2 border-red-300 rounded-full animate-ping"></div>
                </motion.div>
              </div>
              
              {/* Filters Bar */}
              <div className="p-4 bg-gray-50 border-t border-gray-200">
                <div className="flex flex-wrap gap-2">
                  {filters.map(filter => (
                    <motion.button
                      key={filter.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
                        activeFilter === filter.id 
                          ? 'bg-red-100 text-red-700' 
                          : 'bg-white text-gray-700 border border-gray-300'
                      }`}
                      onClick={() => setActiveFilter(filter.id)}
                    >
                      <span className="mr-2">{filter.icon}</span>
                      {filter.label}
                    </motion.button>
                  ))}
                </div>
              </div>
              
              {/* Results List */}
              <div className="max-h-60 overflow-y-auto">
                {donors.filter(donor => {
                  if (activeFilter === 'all') return true;
                  if (activeFilter === 'available') return donor.status === 'available';
                  if (activeFilter === 'premium') return donor.tier === 'premium';
                  return true;
                }).map(donor => (
                  <motion.div 
                    key={donor.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center p-4 border-b border-gray-100 hover:bg-red-50 transition-colors duration-200"
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                      donor.tier === 'premium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {donor.tier === 'premium' ? <FiAward /> : <FiUser />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-gray-800">{donor.name}</h4>
                        <span className="text-sm text-gray-500">{donor.distance}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <span className="mr-4">Blood Type: {donor.type}</span>
                        <span className={`inline-flex items-center ${
                          donor.status === 'available' ? 'text-green-600' : 'text-red-600'
                        }`}>
                          <span className={`w-2 h-2 rounded-full mr-1 ${
                            donor.status === 'available' ? 'bg-green-500' : 'bg-red-500'
                          }`}></span>
                          {donor.status === 'available' ? 'Available' : 'Unavailable'}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Decorative elements around mockup */}
            <div className="absolute -z-10 -top-4 -left-4 w-24 h-24 bg-red-200 rounded-lg blur-xl opacity-30"></div>
            <div className="absolute -z-10 -bottom-4 -right-4 w-24 h-24 bg-pink-200 rounded-lg blur-xl opacity-30"></div>
          </motion.div>

          {/* Right Side - Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:pl-8"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Find the Nearest Donor, <span className="text-red-600">Precisely</span> When You Need Them
            </h3>
            
            <ul className="space-y-6 mb-8">
              <motion.li 
                className="flex items-start"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="bg-red-100 p-2 rounded-lg mr-4 mt-1">
                  <FiMapPin className="text-red-600 text-lg" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Live distance tracking</h4>
                  <p className="text-gray-600">Real-time location-based distance calculation to find the closest available donors</p>
                </div>
              </motion.li>
              
              <motion.li 
                className="flex items-start"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="bg-green-100 p-2 rounded-lg mr-4 mt-1">
                  <FiCheckCircle className="text-green-600 text-lg" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Active availability filter</h4>
                  <p className="text-gray-600">Find donors who are currently available and ready to help immediately</p>
                </div>
              </motion.li>
              
              <motion.li 
                className="flex items-start"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="bg-red-100 p-2 rounded-lg mr-4 mt-1">
                  <FiHome className="text-red-600 text-lg" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Hospital proximity search</h4>
                  <p className="text-gray-600">Locate donors near specific hospitals or medical facilities for urgent needs</p>
                </div>
              </motion.li>
              
              <motion.li 
                className="flex items-start"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="bg-yellow-100 p-2 rounded-lg mr-4 mt-1">
                  <FiAward className="text-yellow-600 text-lg" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Donor tier selection</h4>
                  <p className="text-gray-600">Choose between community heroes and premium verified donors based on your needs</p>
                </div>
              </motion.li>
            </ul>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              viewport={{ once: true }}
              className="flex items-center group cursor-pointer text-red-600 font-semibold"
            >
              <span className="mr-2">See How Search Works</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <FiArrowRight />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default FeatureSpotlightSearch;