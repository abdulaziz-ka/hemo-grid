import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiDroplet, 
  FiSearch, 
  FiMap, 
  FiList,
  FiMapPin,
  FiUser,
  FiClock,
  FiAward,
  FiCheckCircle,
  FiXCircle,
  FiArrowRight,
  FiFilter,
  FiPhone,
  FiMessageSquare,
  FiHeart,
  FiUsers,
  FiAlertCircle,
  FiStar,
  FiInfo,
  FiX,
  FiArrowLeft
} from 'react-icons/fi';

const FindDonorPage = () => {
  const [bloodType, setBloodType] = useState('O+');
  const [location, setLocation] = useState('');
  const [locationSuggestions, setLocationSuggestions] = useState([]);
  const [viewMode, setViewMode] = useState('map');
  const [isSearching, setIsSearching] = useState(false);
  const [donors, setDonors] = useState([]);
  const [selectedDonor, setSelectedDonor] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [showBloodInfo, setShowBloodInfo] = useState(false);

  // Blood types for selector
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  // Mock location suggestions
  const pakistaniLocations = [
    "Services Hospital, Lahore",
    "Jinnah Hospital, Lahore",
    "Aga Khan Hospital, Karachi",
    "Civil Hospital, Karachi",
    "Pakistan Institute of Medical Sciences, Islamabad",
    "Shifa International Hospital, Islamabad",
    "Lady Reading Hospital, Peshawar",
    "Holy Family Hospital, Rawalpindi",
    "Nishtar Hospital, Multan",
    "Civil Hospital, Quetta"
  ];

  // Mock donor data
  const mockDonors = [
    {
      id: 1,
      name: "Ahmed R.",
      bloodType: "O+",
      location: "Services Hospital, Lahore",
      distance: "0.8km",
      donorType: "premium",
      lastDonation: "2 weeks ago",
      isEligible: true,
      lat: 31.5204,
      lng: 74.3587,
      responseTime: "15 min",
      donations: 12,
      rating: 4.9,
      completionRate: "98%",
      lastActive: "2 hours ago"
    },
    {
      id: 2,
      name: "Fatima K.",
      bloodType: "A-",
      location: "Jinnah Hospital, Lahore",
      distance: "1.2km",
      donorType: "community",
      lastDonation: "3 weeks ago",
      isEligible: true,
      lat: 31.5055,
      lng: 74.3508,
      responseTime: "25 min",
      donations: 8,
      rating: 4.7,
      completionRate: "95%",
      lastActive: "5 hours ago"
    },
    {
      id: 3,
      name: "Usman S.",
      bloodType: "B+",
      location: "Pakistan Institute of Medical Sciences, Islamabad",
      distance: "1.5km",
      donorType: "premium",
      lastDonation: "1 month ago",
      isEligible: false,
      lat: 33.7201,
      lng: 73.0904,
      responseTime: "10 min",
      donations: 15,
      rating: 4.8,
      completionRate: "97%",
      lastActive: "1 day ago"
    }
  ];

  // Animated blood drop component
  const BloodDrop = ({ style, delay, size }) => (
    <motion.div
      className="absolute text-red-500/20"
      style={style}
      initial={{ y: 0, opacity: 0 }}
      animate={{
        y: [0, -80, 0],
        opacity: [0, 0.4, 0],
        scale: [1, 1.2, 1],
        rotate: [0, 5, 0]
      }}
      transition={{
        duration: Math.random() * 12 + 8,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
    >
      <FiDroplet style={{ fontSize: `${size}px` }} />
    </motion.div>
  );

  // Generate random blood drops for background
  const bloodDrops = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 25 + 15,
    delay: Math.random() * 7
  }));

  // Filter location suggestions
  useEffect(() => {
    if (location.length > 2) {
      const filtered = pakistaniLocations.filter(loc => 
        loc.toLowerCase().includes(location.toLowerCase())
      );
      setLocationSuggestions(filtered);
    } else {
      setLocationSuggestions([]);
    }
  }, [location]);

  // Simulate search
  const handleSearch = () => {
    if (!bloodType || !location) return;
    
    setIsSearching(true);
    setHasSearched(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const filteredDonors = mockDonors.filter(donor => 
        donor.bloodType === bloodType && 
        donor.location.toLowerCase().includes(location.toLowerCase())
      );
      setDonors(filteredDonors);
      setIsSearching(false);
    }, 1000);
  };

  // Filter donors by eligibility
  const eligibleDonors = useMemo(() => 
    donors.filter(donor => donor.isEligible), 
    [donors]
  );

  // Blood type color mapping
  const bloodTypeColors = {
    'A+': 'from-red-600 to-red-700',
    'A-': 'from-red-700 to-red-800',
    'B+': 'from-blue-600 to-blue-700',
    'B-': 'from-blue-700 to-blue-800',
    'AB+': 'from-purple-600 to-purple-700',
    'AB-': 'from-purple-700 to-purple-800',
    'O+': 'from-green-600 to-green-700',
    'O-': 'from-green-700 to-green-800',
  };

  // Stats data
  const statsData = [
    { value: "1,247+", label: "Lives Saved", icon: <FiHeart className="w-6 h-6" /> },
    { value: "5,892+", label: "Active Donors", icon: <FiUsers className="w-6 h-6" /> },
    { value: "94%", label: "Response Rate", icon: <FiCheckCircle className="w-6 h-6" /> },
    { value: "12+", label: "Cities Covered", icon: <FiMapPin className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100/30 relative overflow-hidden">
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
      
      {/* Main Content with proper spacing from top */}
      <div className="pt-20">
        
        {/* Search Panel - Properly sticky */}
        <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-xl border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="flex flex-col md:flex-row gap-5 items-start md:items-center">
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 flex flex-col sm:flex-row gap-4 w-full"
              >
                {/* Blood Type Selector */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                    Blood Type
                    <button 
                      onClick={() => setShowBloodInfo(!showBloodInfo)}
                      className="ml-2 text-gray-400 hover:text-gray-600"
                    >
                      <FiInfo className="w-4 h-4" />
                    </button>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {bloodTypes.map(type => (
                      <motion.button
                        key={type}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className={`px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                          bloodType === type 
                            ? `bg-gradient-to-r ${bloodTypeColors[type]} text-white shadow-md`
                            : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
                        }`}
                        onClick={() => setBloodType(type)}
                      >
                        {type}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Location Search Input */}
                <div className="flex-1 relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <div className="relative">
                    <FiMapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Enter hospital or area..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                    />
                    {locationSuggestions.length > 0 && (
                      <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                        {locationSuggestions.map((suggestion, index) => (
                          <div
                            key={index}
                            className="px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100 last:border-b-0"
                            onClick={() => {
                              setLocation(suggestion);
                              setLocationSuggestions([]);
                            }}
                          >
                            <div className="flex items-center">
                              <FiMapPin className="text-red-500 mr-2 w-4 h-4" />
                              {suggestion}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Search Button */}
                <div className="flex items-end">
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSearch}
                    disabled={isSearching || !bloodType || !location}
                    className="px-6 py-3.5 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all disabled:opacity-50 flex items-center"
                  >
                    {isSearching ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Searching...
                      </>
                    ) : (
                      <>
                        <FiSearch className="mr-2 w-5 h-5" />
                        Find Donors
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.div>

              {/* View Toggle */}
              <div className="flex items-center mt-2">
                <div className="flex bg-gray-100 rounded-xl p-1.5">
                  <button
                    onClick={() => setViewMode('map')}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === 'map' 
                        ? 'bg-white text-red-600 shadow-sm' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <FiMap className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === 'list' 
                        ? 'bg-white text-red-600 shadow-sm' 
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <FiList className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blood Type Info Popup */}
        <AnimatePresence>
          {showBloodInfo && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-xl"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Blood Type Compatibility</h3>
                  <button 
                    onClick={() => setShowBloodInfo(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Who can receive from whom?</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                        <span className="font-medium">AB+</span>
                        <span className="text-gray-600">Universal Recipient</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                        <span className="font-medium">AB-</span>
                        <span className="text-gray-600">AB-, A-, B-, O-</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                        <span className="font-medium">A+</span>
                        <span className="text-gray-600">A+, A-, O+, O-</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                        <span className="font-medium">A-</span>
                        <span className="text-gray-600">A-, O-</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Who can donate to whom?</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                        <span className="font-medium">O+</span>
                        <span className="text-gray-600">O+, A+, B+, AB+</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                        <span className="font-medium">O-</span>
                        <span className="text-gray-600">Universal Donor</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                        <span className="font-medium">B+</span>
                        <span className="text-gray-600">B+, AB+</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-gray-50 rounded-lg">
                        <span className="font-medium">B-</span>
                        <span className="text-gray-600">B+, B-, AB+, AB-</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {!hasSearched ? (
            // Pre-search inspirational content
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="space-y-12"
            >
              {/* Hero Section */}
              <div className="text-center py-8">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Find <span className="text-red-600">Blood Donors</span> in Minutes
                </h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                  Connect with verified blood donors across Pakistan. Our platform makes it easy to find the right donor at the right time.
                </p>
                
                <motion.div 
                  className="bg-red-50 rounded-2xl p-6 border border-red-100 max-w-2xl mx-auto"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center justify-center mb-4">
                    <FiAlertCircle className="text-red-600 w-6 h-6 mr-2" />
                    <span className="font-semibold text-red-700">How it works:</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-red-600 font-bold">1</span>
                      </div>
                      <p>Select blood type and location</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-red-600 font-bold">2</span>
                      </div>
                      <p>Find compatible donors nearby</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-red-600 font-bold">3</span>
                      </div>
                      <p>Connect securely and save lives</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Stats Section */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {statsData.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 text-center"
                  >
                    <div className="text-red-600 mb-3 flex justify-center">
                      {stat.icon}
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                    <div className="text-gray-600 text-sm">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Emergency Section */}
              <motion.div 
                className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-bold mb-4">Emergency Situation?</h2>
                <p className="mb-6 max-w-2xl mx-auto">
                  If you need blood urgently, our platform can connect you with multiple donors simultaneously to increase your chances of finding a match quickly.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-white text-red-700 font-semibold rounded-lg shadow-md"
                  onClick={() => {
                    setBloodType('O+');
                    setLocation('Services Hospital, Lahore');
                    setTimeout(handleSearch, 100);
                  }}
                >
                  <FiAlertCircle className="inline mr-2" />
                  Show Emergency Donors
                </motion.button>
              </motion.div>
            </motion.div>
          ) : donors.length === 0 && !isSearching ? (
            // No Results State
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FiSearch className="w-12 h-12 text-red-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                No {bloodType} donors found near {location}
              </h3>
              <p className="text-gray-600 max-w-md mx-auto mb-6">
                We couldn't find any available donors matching your criteria. Don't worry—here are some suggestions:
              </p>
              <div className="space-y-3 max-w-sm mx-auto">
                <div className="flex items-center text-sm text-gray-500">
                  <FiArrowRight className="mr-2 text-red-500" />
                  Try expanding your search area
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <FiArrowRight className="mr-2 text-red-500" />
                  Check different hospitals in the area
                </div>
                <div className="flex items-center text-sm text-gray-500">
                  <FiArrowRight className="mr-2 text-red-500" />
                  Try again in a few hours—new donors register regularly
                </div>
              </div>
              <button 
                onClick={() => setHasSearched(false)}
                className="mt-8 text-red-600 hover:text-red-700 font-medium flex items-center justify-center mx-auto"
              >
                <FiArrowLeft className="mr-2" />
                Back to search
              </button>
            </motion.div>
          ) : (
            // Results Container
            <>
              {/* Results Summary */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">
                    {donors.length} Donor{donors.length !== 1 ? 's' : ''} Found
                  </h2>
                  <p className="text-gray-600">
                    Showing {bloodType} donors near {location}
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-500">
                    {eligibleDonors.length} available now
                  </span>
                  <button className="flex items-center text-sm text-red-600 hover:text-red-700">
                    <FiFilter className="mr-1" />
                    Filter
                  </button>
                </div>
              </div>

              {viewMode === 'map' ? (
                // Interactive Map View
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-2xl shadow-lg border border-gray-200 h-96 relative overflow-hidden"
                >
                  {/* Map placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
                    <div className="text-center">
                      <FiMap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">Interactive Map View</p>
                      <p className="text-sm text-gray-500">(Mapbox GL JS integration would appear here)</p>
                    </div>
                  </div>
                  
                  {/* Map markers */}
                  {donors.map(donor => (
                    <motion.div
                      key={donor.id}
                      className={`absolute w-8 h-8 rounded-full flex items-center justify-center cursor-pointer shadow-lg transform -translate-x-1/2 -translate-y-1/2 ${
                        donor.isEligible 
                          ? donor.donorType === 'premium' 
                            ? 'bg-yellow-400 border-2 border-yellow-500' 
                            : 'bg-green-500 border-2 border-green-600'
                          : 'bg-gray-400 border-2 border-gray-500'
                      }`}
                      style={{
                        left: `${30 + donor.id * 10}%`,
                        top: `${40 + donor.id * 8}%`
                      }}
                      whileHover={{ scale: 1.2 }}
                      onClick={() => setSelectedDonor(donor)}
                    >
                      <FiDroplet className={`w-4 h-4 ${
                        donor.donorType === 'premium' ? 'text-yellow-800' : 'text-white'
                      }`} />
                    </motion.div>
                  ))}

                  {/* Selected Donor Popup */}
                  <AnimatePresence>
                    {selectedDonor && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute top-4 right-4 bg-white rounded-xl shadow-2xl p-6 max-w-sm border border-gray-200"
                      >
                        <DonorCard donor={selectedDonor} bloodTypeColors={bloodTypeColors} onClose={() => setSelectedDonor(null)} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                // List View
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {/* Donor Cards */}
                  {donors.map(donor => (
                    <DonorCard key={donor.id} donor={donor} bloodTypeColors={bloodTypeColors} />
                  ))}
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Enhanced Donor Card Component
const DonorCard = ({ donor, bloodTypeColors, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      {onClose && (
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
        >
          <FiXCircle className="w-5 h-5" />
        </button>
      )}
      
      {/* Header with blood type */}
      <div className={`bg-gradient-to-r ${bloodTypeColors[donor.bloodType]} p-6 text-white relative overflow-hidden`}>
        <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full"></div>
        <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/10 rounded-full"></div>
        
        <div className="flex items-center justify-between relative z-1">
          <div className="text-4xl font-bold">{donor.bloodType}</div>
          {donor.donorType === 'premium' && (
            <div className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-semibold flex items-center">
              <FiAward className="mr-1" />
              Premium
            </div>
          )}
        </div>
      </div>

      {/* Donor Info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{donor.name}</h3>
            <div className="flex items-center text-sm text-gray-500 mt-1">
              <FiMapPin className="mr-1 w-4 h-4" />
              {donor.distance} away
            </div>
            <div className="text-sm text-gray-600 mt-1">{donor.location}</div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-gray-900">{donor.responseTime}</div>
            <div className="text-xs text-gray-600">Avg. Response</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-gray-900">{donor.donations}</div>
            <div className="text-xs text-gray-600">Donations</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-gray-900">{donor.rating}</div>
            <div className="text-xs text-gray-600">Rating</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-gray-900">{donor.completionRate}</div>
            <div className="text-xs text-gray-600">Completion</div>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <div className={`w-3 h-3 rounded-full mr-2 ${donor.isEligible ? 'bg-green-500' : 'bg-gray-400'}`}></div>
            <span className="text-sm font-medium">
              {donor.isEligible ? 'Available now' : `Donated ${donor.lastDonation}`}
            </span>
          </div>
          <span className="text-xs text-gray-500">Last active: {donor.lastActive}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!donor.isEligible}
            className={`flex-1 py-3 rounded-xl font-medium transition-all ${
              donor.isEligible
                ? 'bg-red-600 text-white hover:bg-red-700'
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
            }`}
          >
            {donor.isEligible ? 'Request Blood' : 'Not Available'}
          </motion.button>
          
          {donor.isEligible && (
            <>
              <button className="px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl hover:border-gray-400 transition-colors">
                <FiMessageSquare className="w-5 h-5" />
              </button>
              <button className="px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-xl hover:border-gray-400 transition-colors">
                <FiPhone className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default FindDonorPage;