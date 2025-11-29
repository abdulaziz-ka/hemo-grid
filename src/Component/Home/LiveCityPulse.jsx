import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaTint, FaHeartbeat, FaMapMarkerAlt, FaCity, FaWaveSquare } from 'react-icons/fa';

function LiveCityPulse() {
  const [city, setCity] = useState("Karachi");
  const [loggedIn] = useState(true);
  const [userBloodType] = useState("O+");
  const [pulseValue, setPulseValue] = useState(0);

  // Simulate pulse animation
  useEffect(() => {
    const interval = setInterval(() => {
      setPulseValue(prev => (prev + 1) % 100);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const metrics = [
    {
      id: 1,
      icon: <FaUsers className="w-6 h-6" />,
      label: `Active Donors in ${city}`,
      value: 247,
      trend: "+12% this week",
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      icon: <FaTint className="w-6 h-6" />,
      label: loggedIn ? `Available ${userBloodType} Donors` : "Available Donors",
      value: 93,
      trend: "+8% today",
      color: "from-red-500 to-red-600"
    },
    {
      id: 3,
      icon: <FaHeartbeat className="w-6 h-6" />,
      label: "Successful Matches This Week",
      value: 42,
      trend: "23% faster response",
      color: "from-green-500 to-green-600"
    },
    {
      id: 4,
      icon: <FaCity className="w-6 h-6" />,
      label: "City Donation Rank",
      value: "#3",
      trend: "Moving up 2 spots",
      color: "from-purple-500 to-purple-600"
    }
  ];

  return (
    <section className="relative py-20 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10% w-80 h-80 bg-red-200 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-15% w-96 h-96 bg-blue-200 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-20% w-72 h-72 bg-green-200 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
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
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-100 text-red-700 text-sm font-medium mb-6">
            <FaWaveSquare className="mr-2 animate-pulse" />
            Live City Pulse
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            <span className="text-red-600">{city}</span>'s Lifesaving Rhythm
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Real-time insights into our city's blood donation ecosystem and community impact
          </p>
        </motion.div>

        {/* Pulse Visualization */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative bg-white rounded-2xl p-8 shadow-lg border border-slate-100 mb-12"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <FaMapMarkerAlt className="text-red-500 mr-3 text-xl" />
              <h3 className="text-2xl font-bold text-slate-900">City Pulse Monitor</h3>
            </div>
            <div className="flex items-center bg-slate-100 px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></div>
              <span className="text-sm font-medium text-slate-700">Live</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pulse Wave Visualization */}
            <div className="md:col-span-2">
              <div className="bg-slate-50 rounded-xl p-6 h-48 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-red-200 via-blue-200 to-green-200"></div>
                </div>
                
                {/* Animated Pulse Wave */}
                <svg className="w-full h-full" viewBox="0 0 500 200">
                  <motion.path
                    d="M0,100 Q125,50 250,100 T500,100"
                    stroke="url(#pulseGradient)"
                    strokeWidth="4"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <defs>
                    <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#EF4444" />
                      <stop offset="50%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="absolute bottom-4 left-4">
                  <p className="text-xs text-slate-500">Community Donation Activity</p>
                </div>
              </div>
            </div>

            {/* City Stats */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 text-white">
              <h4 className="text-lg font-semibold mb-4">City Health Score</h4>
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-green-400">87%</div>
                <div className="text-sm text-slate-300">Blood Supply Adequacy</div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Emergency Readiness</span>
                  <span className="font-semibold">92%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Donor Engagement</span>
                  <span className="font-semibold">78%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300"
            >
              {/* Icon */}
              <div className={`w-14 h-14 bg-gradient-to-r ${metric.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {metric.icon}
              </div>

              {/* Value */}
              <motion.div 
                className="text-3xl font-bold text-slate-900 mb-2"
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
              >
                {metric.value}
              </motion.div>

              {/* Label */}
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {metric.label}
              </h3>

              {/* Trend */}
              <p className="text-sm text-slate-600">
                {metric.trend}
              </p>

              {/* Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-50 to-white opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 -z-10"></div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center"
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
                <span className="text-red-600 font-bold">{city}</span> needs{' '}
                <span className="text-red-600 font-bold">42 more donors</span> today
              </p>
            </div>
          </motion.div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="/live-map"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-500/25 flex items-center justify-center"
            >
              Explore Live Donor Map
              <FaMapMarkerAlt className="ml-2" />
            </motion.a>
            
            <motion.a
              href="/register"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-white text-slate-800 border border-slate-200 hover:border-slate-300 font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center"
            >
              Join {city}'s Donors
              <FaUsers className="ml-2" />
            </motion.a>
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
}

export default LiveCityPulse;