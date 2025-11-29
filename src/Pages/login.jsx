import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiEye, 
  FiEyeOff, 
  FiArrowRight, 
  FiSmartphone, 
  FiLock,
  FiUser,
  FiMessageSquare,
  FiShield,
  FiHeart,
  FiMail,
  FiKey,
  FiUserCheck,
  FiDroplet
} from 'react-icons/fi';

function DonorLoginPage() {
  const [loginMethod, setLoginMethod] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('donor');
  
  const socialProofMessages = [
    "Javed (Donor) from Islamabad just logged in",
    "Ayesha (Recipient) found a match in 15 minutes",
    "Over 500 active donors online across Pakistan",
    "More than 200 lives saved this week",
    "Dr. Ali from Lahore General Hospital just joined"
  ];
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % socialProofMessages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  const handleSmsLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert(`Password reset link sent to your registered phone number!`);
    }, 1500);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (!identifier) {
      alert("Please enter your phone number or email to reset password");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert(`Password reset instructions sent to your registered contact!`);
    }, 1500);
  };

  // Enhanced Blood drop animation component
  const BloodDrop = ({ style, delay, size = 12 }) => (
    <motion.div
      className="absolute text-red-500 opacity-15"
      style={style}
      initial={{ y: -100, opacity: 0, scale: 0 }}
      animate={{ 
        y: ["-10%", "110%"],
        opacity: [0, 0.4, 0],
        scale: [0.8, 1.2, 0.9],
        rotate: [0, 15, 0]
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
    >
      <FiDroplet className={`w-${size} h-${size}`} />
    </motion.div>
  );

  // Floating pulse elements
  const FloatingPulse = ({ style, delay, color = "red" }) => (
    <motion.div
      className={`absolute rounded-full bg-${color}-500 opacity-10`}
      style={style}
      animate={{
        scale: [1, 2, 1],
        opacity: [0.1, 0.2, 0.1],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
    />
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-red-50/30 flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8 relative overflow-hidden mt-20">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large background pulses */}
        <FloatingPulse style={{ top: '10%', left: '5%', width: '300px', height: '300px' }} delay={0} color="red" />
        <FloatingPulse style={{ top: '60%', right: '10%', width: '400px', height: '400px' }} delay={2} color="blue" />
        <FloatingPulse style={{ bottom: '20%', left: '15%', width: '250px', height: '250px' }} delay={4} color="purple" />
        
        {/* Blood drops with varying sizes and paths */}
        <BloodDrop style={{ top: '5%', left: '8%' }} delay={0} size={16} />
        <BloodDrop style={{ top: '15%', left: '85%' }} delay={1} size={20} />
        <BloodDrop style={{ top: '70%', left: '10%' }} delay={2} size={14} />
        <BloodDrop style={{ top: '40%', left: '92%' }} delay={3} size={18} />
        <BloodDrop style={{ top: '85%', left: '75%' }} delay={4} size={12} />
        <BloodDrop style={{ top: '25%', left: '5%' }} delay={5} size={16} />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-slate-50/30"></div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-md w-full space-y-8 z-10 relative">
        {/* Decorative top elements */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="absolute -top-4 -left-4 w-24 h-24 bg-red-100 rounded-full blur-xl opacity-30"
        ></motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="absolute -top-6 -right-6 w-32 h-32 bg-blue-100 rounded-full blur-xl opacity-30"
        ></motion.div>

        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="text-center relative"
        >
          {/* Animated Logo Container */}
          <motion.div 
            className="mx-auto mb-6 relative"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="relative">
              <motion.div 
                className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-3xl flex items-center justify-center text-white shadow-2xl mx-auto"
                animate={{ 
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <FiUserCheck className="w-12 h-12" />
              </motion.div>
              
              {/* Floating particles around logo */}
              <motion.div 
                className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div 
                className="absolute -bottom-2 -left-2 w-4 h-4 bg-green-400 rounded-full"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  delay: 1,
                  ease: "easeInOut"
                }}
              />
            </div>
          </motion.div>

          <h2 className="text-4xl font-bold text-gray-900 mb-3 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Welcome Back
          </h2>
          <p className="text-lg text-gray-600 mb-2">
            Continue your <span className="text-red-600 font-semibold">life-saving</span> journey
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-red-600 rounded-full mx-auto mt-4"></div>
        </motion.div>

        {/* User Type Selector */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-1 shadow-2xl border border-white/20 flex">
            <button
              onClick={() => setUserType('donor')}
              className={`flex-1 py-4 px-4 rounded-xl text-sm font-semibold transition-all duration-300 relative overflow-hidden ${
                userType === 'donor'
                  ? 'text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {userType === 'donor' && (
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600"
                  layoutId="userTypeBackground"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="flex items-center justify-center relative z-10">
                <FiHeart className="mr-2" />
                I'm a Donor
              </span>
            </button>
            <button
              onClick={() => setUserType('recipient')}
              className={`flex-1 py-4 px-4 rounded-xl text-sm font-semibold transition-all duration-300 relative overflow-hidden ${
                userType === 'recipient'
                  ? 'text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {userType === 'recipient' && (
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600"
                  layoutId="userTypeBackground"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="flex items-center justify-center relative z-10">
                <FiUser className="mr-2" />
                I Need Blood
              </span>
            </button>
          </div>
        </motion.div>

        {/* Login Method Toggle */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-1 shadow-lg border border-white/20 flex">
            <button
              onClick={() => setLoginMethod('password')}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300 ${
                loginMethod === 'password'
                  ? 'bg-gradient-to-r from-orange-50 to-amber-50 text-orange-700 shadow-sm border border-orange-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="flex items-center justify-center">
                <FiKey className="mr-2" />
                Password Login
              </span>
            </button>
            <button
              onClick={() => setLoginMethod('sms')}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300 ${
                loginMethod === 'sms'
                  ? 'bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 shadow-sm border border-green-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span className="flex items-center justify-center">
                <FiMessageSquare className="mr-2" />
                SMS Recovery
              </span>
            </button>
          </div>
        </motion.div>

        {/* Login Form Container */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative"
        >
          <div className="bg-white/90 backdrop-blur-lg py-8 px-6 shadow-2xl rounded-3xl border border-white/20 relative overflow-hidden">
            {/* Form background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-red-50/20 opacity-60"></div>
            <div className="relative z-10">
              
              <AnimatePresence mode="wait">
                {loginMethod === 'password' ? (
                  <motion.form
                    key="password-form"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                    onSubmit={handleLogin}
                  >
                    <div>
                      <label htmlFor="identifier" className="block text-sm font-semibold text-gray-700 mb-3">
                        <span className="bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
                          {userType === 'donor' ? 'Donor ' : 'Recipient '} 
                          Credentials
                        </span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                          <FiUser className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          id="identifier"
                          name="identifier"
                          type="text"
                          required
                          className="block w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white/50 backdrop-blur-sm text-gray-700 placeholder-gray-500 transition-all duration-300"
                          placeholder="Phone number or email address"
                          value={identifier}
                          onChange={(e) => setIdentifier(e.target.value)}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-3">
                        <span className="bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
                          Password
                        </span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                          <FiLock className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          id="password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          required
                          className="block w-full pl-12 pr-12 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white/50 backdrop-blur-sm text-gray-700 placeholder-gray-500 transition-all duration-300"
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                        <button
                          type="button"
                          className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-300"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <FiEyeOff className="h-5 w-5" /> : <FiEye className="h-5 w-5" />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <input
                          id="remember-me"
                          name="remember-me"
                          type="checkbox"
                          className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                        />
                        <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                          Remember me
                        </label>
                      </div>

                      <motion.button
                        type="button"
                        onClick={handleForgotPassword}
                        className="text-sm font-semibold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent hover:from-red-700 hover:to-red-800 transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Forgot password?
                      </motion.button>
                    </div>

                    <motion.button
                      type="submit"
                      className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={isLoading}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      {isLoading ? (
                        <div className="w-5 h-5 border-t-2 border-r-2 border-white rounded-full animate-spin"></div>
                      ) : (
                        <span className="flex items-center relative z-10">
                          Sign In as {userType === 'donor' ? 'Donor' : 'Recipient'}
                          <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                        </span>
                      )}
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="sms-form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                    onSubmit={handleSmsLogin}
                  >
                    <div>
                      <label htmlFor="recovery-identifier" className="block text-sm font-semibold text-gray-700 mb-3">
                        <span className="bg-gradient-to-r from-gray-700 to-gray-900 bg-clip-text text-transparent">
                          Phone Number for Recovery
                        </span>
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                          <FiSmartphone className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          id="recovery-identifier"
                          name="recovery-identifier"
                          type="tel"
                          required
                          className="block w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white/50 backdrop-blur-sm text-gray-700 placeholder-gray-500 transition-all duration-300"
                          placeholder="+92 300 1234567"
                          value={identifier}
                          onChange={(e) => setIdentifier(e.target.value)}
                        />
                      </div>
                      <p className="mt-3 text-sm text-gray-600 bg-green-50/50 p-3 rounded-lg border border-green-100">
                        We'll send a password reset link to your registered phone number via SMS
                      </p>
                    </div>

                    <motion.button
                      type="submit"
                      className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={isLoading}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      {isLoading ? (
                        <div className="w-5 h-5 border-t-2 border-r-2 border-white rounded-full animate-spin"></div>
                      ) : (
                        <span className="flex items-center relative z-10">
                          Send Password Reset SMS
                          <FiMessageSquare className="ml-2 group-hover:scale-110 transition-transform duration-300" />
                        </span>
                      )}
                    </motion.button>

                    <motion.div 
                      className="rounded-xl bg-gradient-to-r from-green-50/80 to-emerald-50/80 p-4 border border-green-200/50 backdrop-blur-sm"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mt-0.5">
                          <FiMessageSquare className="h-5 w-5 text-green-500" />
                        </div>
                        <div className="ml-3">
                          <h3 className="text-sm font-semibold text-green-800">Instant Recovery</h3>
                          <p className="mt-1 text-sm text-green-700">
                            Click the link in your SMS to instantly reset your password - no hassle!
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Social Login Section */}
              <div className="mt-8 pt-6 border-t border-gray-200/50">
                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300/50" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-3 bg-white/80 text-gray-500 backdrop-blur-sm">Or continue with</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <motion.button
                    type="button"
                    className="group relative w-full inline-flex justify-center py-3 px-4 border border-gray-300 rounded-xl shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-300 overflow-hidden"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-white transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    <span className="flex items-center justify-center relative z-10">
                      <div className="w-5 h-5 bg-gradient-to-r from-red-400 to-yellow-400 rounded-full mr-2"></div>
                      Google
                    </span>
                  </motion.button>

                  <motion.button
                    type="button"
                    className="group relative w-full inline-flex justify-center py-3 px-4 border border-gray-300 rounded-xl shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-300 overflow-hidden"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-white transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    <span className="flex items-center justify-center relative z-10">
                      <div className="w-5 h-5 bg-blue-600 rounded-full mr-2"></div>
                      Facebook
                    </span>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Enhanced Social Proof Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="relative"
        >
          <div className="bg-gradient-to-r from-red-600/90 to-red-700/90 p-4 rounded-2xl shadow-2xl text-white backdrop-blur-sm border border-red-500/20">
            <div className="flex items-center justify-center">
              <div className="flex-shrink-0">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <FiHeart className="h-5 w-5" />
                </motion.div>
              </div>
              <div className="ml-3 overflow-hidden flex-1 min-h-[24px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentMessageIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-sm font-semibold text-center w-full"
                  >
                    {socialProofMessages[currentMessageIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Enhanced Sign Up Prompt */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-white/20"
        >
          <p className="text-sm text-gray-600 mb-2">
            New to Hemo-Grid? Join our life-saving community
          </p>
          <motion.a 
            href="#" 
            className="inline-flex items-center font-semibold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent hover:from-red-700 hover:to-red-800 transition-all duration-300 group"
            whileHover={{ scale: 1.05 }}
          >
            Join as {userType === 'donor' ? 'Donor' : 'Recipient'}
            <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.a>
        </motion.div>

        {/* Enhanced Security Assurance */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex items-center justify-center text-gray-600 text-sm bg-white/90 backdrop-blur-lg p-4 rounded-xl shadow-lg border border-white/20"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FiShield className="mr-2 text-green-500" />
          </motion.div>
          <span className="font-medium">Bank-level security & privacy protection</span>
        </motion.div>
      </div>
    </div>
  );
}

export default DonorLoginPage;