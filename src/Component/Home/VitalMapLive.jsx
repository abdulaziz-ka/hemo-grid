import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaHeartbeat, FaHandHoldingHeart, FaUsers, FaGlobeAmericas, FaSync, FaCompass } from 'react-icons/fa';

function VitalMapLive() {
  const [activeRegion, setActiveRegion] = useState('global');
  const [liveConnections, setLiveConnections] = useState(0);
  const [todayDonations, setTodayDonations] = useState(0);
  const [activeEmergencies, setActiveEmergencies] = useState(0);
  const containerRef = useRef(null);
  
  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveConnections(prev => prev + Math.floor(Math.random() * 5) + 1);
      setTodayDonations(prev => prev + Math.floor(Math.random() * 3));
      setActiveEmergencies(prev => Math.max(12, prev + Math.floor(Math.random() * 4) - 2));
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  // Initialize with realistic values
  useEffect(() => {
    setLiveConnections(1247);
    setTodayDonations(342);
    setActiveEmergencies(18);
  }, []);

  const regions = [
    { id: 'global', name: 'Global View', donors: 5236, connections: 1247, color: 'bg-blue-100', textColor: 'text-blue-600' },
    { id: 'north-america', name: 'North America', donors: 1842, connections: 512, color: 'bg-red-100', textColor: 'text-red-600' },
    { id: 'europe', name: 'Europe', donors: 1568, connections: 423, color: 'bg-green-100', textColor: 'text-green-600' },
    { id: 'asia', name: 'Asia Pacific', donors: 1327, connections: 312, color: 'bg-purple-100', textColor: 'text-purple-600' },
  ];

  const emergencies = [
    { location: 'Chicago, IL', bloodType: 'O-', urgency: 'Critical', time: '12 min ago' },
    { location: 'London, UK', bloodType: 'AB+', urgency: 'High', time: '23 min ago' },
    { location: 'Tokyo, Japan', bloodType: 'B-', urgency: 'Critical', time: '34 min ago' },
    { location: 'Sydney, AU', bloodType: 'A+', urgency: 'Medium', time: '47 min ago' },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-slate-100 opacity-30"></div>
      <div className="absolute top-20 -left-20 w-72 h-72 bg-red-100 rounded-full mix-blend-multiply opacity-20 animate-blob"></div>
      <div className="absolute top-40 -right-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply opacity-20 animate-blob animation-delay-4000"></div>
      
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
            Live Global Network
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            The Pulse of <span className="text-red-600">Global Compassion</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Witness how thousands of donors are making a difference in real-time across the world
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Live Activity Visualization */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100"
            ref={containerRef}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-slate-900">Live Activity Stream</h3>
              <div className="flex items-center text-green-600 text-sm">
                <FaSync className="mr-1 animate-spin" style={{ animationDuration: '3s' }} />
                <span>Live</span>
              </div>
            </div>
            
            {/* Pulse Visualization */}
            <div className="relative h-48 mb-6 rounded-xl bg-slate-50 overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-red-200 rounded-full flex items-center justify-center"
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <FaHeartbeat className="text-red-600 text-2xl" />
                  </motion.div>
                </motion.div>
              </div>
              
              {/* Orbiting elements */}
              {[0, 1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  className="absolute w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center"
                  animate={{
                    rotate: 360,
                    x: [0, 60 * Math.cos((i * Math.PI) / 2), 0],
                    y: [0, 60 * Math.sin((i * Math.PI) / 2), 0],
                  }}
                  transition={{
                    duration: 4 + i,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <FaHandHoldingHeart className={`text-${['red', 'blue', 'green', 'purple'][i]}-500 text-sm`} />
                </motion.div>
              ))}
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{liveConnections}</div>
                <div className="text-sm text-slate-600 mt-1">Live Connections</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{todayDonations}</div>
                <div className="text-sm text-slate-600 mt-1">Today's Donations</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{activeEmergencies}</div>
                <div className="text-sm text-slate-600 mt-1">Active Emergencies</div>
              </div>
            </div>
          </motion.div>

          {/* Regional Stats */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100"
          >
            <h3 className="text-xl font-semibold text-slate-900 mb-6">Regional Impact</h3>
            
            <div className="mb-6 flex space-x-2 overflow-x-auto pb-2">
              {regions.map(region => (
                <button
                  key={region.id}
                  onClick={() => setActiveRegion(region.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                    activeRegion === region.id 
                      ? 'bg-slate-900 text-white' 
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {region.name}
                </button>
              ))}
            </div>
            
            {regions.filter(r => r.id === activeRegion).map(region => (
              <div key={region.id} className="space-y-6">
                <div className="flex items-center justify-center">
                  <div className={`w-32 h-32 ${region.color} rounded-full flex items-center justify-center`}>
                    <FaGlobeAmericas className={`text-4xl ${region.textColor}`} />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <div className="text-2xl font-bold text-slate-900">{region.donors}</div>
                    <div className="text-sm text-slate-600 mt-1">Active Donors</div>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <div className="text-2xl font-bold text-slate-900">{region.connections}</div>
                    <div className="text-sm text-slate-600 mt-1">Connections Made</div>
                  </div>
                </div>
                
                <div className="bg-slate-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Response Rate</span>
                    <span className="text-sm font-bold text-green-600">92%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ width: '92%' }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Current Emergencies */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-slate-900">Current Emergency Requests</h3>
            <div className="flex items-center text-red-600 text-sm">
              <span className="w-2 h-2 bg-red-600 rounded-full mr-2 animate-pulse"></span>
              <span>Immediate Response Needed</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {emergencies.map((emergency, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
                className="p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-slate-900">{emergency.location}</h4>
                    <p className="text-sm text-slate-600 mt-1">Blood Type: <span className="font-medium">{emergency.bloodType}</span></p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    emergency.urgency === 'Critical' 
                      ? 'bg-red-100 text-red-800' 
                      : emergency.urgency === 'High'
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {emergency.urgency}
                  </span>
                </div>
                <div className="flex items-center mt-3 text-sm text-slate-500">
                  <FaCompass className="mr-1" />
                  <span>{emergency.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            viewport={{ once: true }}
            className="inline-block bg-gradient-to-r from-red-100 via-blue-100 to-green-100 rounded-2xl p-1 mb-8"
          >
            <div className="bg-white rounded-xl py-3 px-6">
              <p className="text-lg text-slate-700 font-medium">
                Every <span className="text-red-600 font-bold">2 seconds</span> someone needs blood
              </p>
            </div>
          </motion.div>
          
          <p className="text-xl text-slate-700 mb-8 font-light">
            Be the difference in someone's emergency
          </p>
          <motion.a
            href="/register"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-300 shadow-lg"
          >
            Join the Lifesaving Network
          </motion.a>
        </motion.div>
      </div>
      
      <style jsx global>{`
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

export default VitalMapLive;