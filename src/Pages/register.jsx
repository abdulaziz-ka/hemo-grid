import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiUser, 
  FiLock, 
  FiSmartphone, 
  FiDroplet, 
  FiMapPin, 
  FiCheck, 
  FiX,
  FiArrowRight,
  FiArrowLeft,
  FiHeart,
  FiShield,
  FiMail,
  FiCalendar,
  FiScale,
  FiChevronDown,
  FiUserCheck,
  FiAward
} from 'react-icons/fi';

// Renamed Register to App to ensure it renders correctly in the environment
function Register() {
  const [currentStep, setCurrentStep] = useState(1);
  const [userType, setUserType] = useState('donor');
  const [formData, setFormData] = useState({
    phone: '+92 ',
    password: '',
    confirmPassword: '',
    fullName: '',
    bloodType: '',
    location: '',
    city: '',
    email: '',
    age: '',
    weight: '',
    hasDonatedRecently: null,
    weightOver50kg: null,
    isHealthy: null,
    termsAccepted: false,
    privacyAccepted: false
  });
  const [showVerification, setShowVerification] = useState(false);
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);

  const totalSteps = 3;

  const BloodDrop = ({ top, left, delay, size = 24 }) => (
    <motion.div
      className="absolute text-red-500 opacity-20"
      style={{ top: `${top}%`, left: `${left}%` }}
      initial={{ y: -100, opacity: 0, scale: 0 }}
      animate={{ 
        y: [0, 1200],
        opacity: [0, 0.4, 0],
        scale: [0.8, 1.2, 0.9],
        rotate: [0, 15, 0]
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
    >
      <FiDroplet size={size} />
    </motion.div>
  );

  const FloatingParticle = ({ top, left, delay, size = 4 }) => (
    <motion.div
      className="absolute bg-red-400 rounded-full opacity-20"
      style={{ top: `${top}%`, left: `${left}%`, width: size, height: size }}
      animate={{
        y: [0, -30, 0],
        opacity: [0.2, 0.5, 0.2],
        scale: [1, 1.5, 1]
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
    />
  );

  const pakistaniCities = [
    'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 
    'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala',
    'Hyderabad', 'Sukkur', 'Abbottabad', 'Bahawalpur', 'Sargodha'
  ];

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    // Basic validation before moving to next step
    let isValid = true;
    
    if (currentStep === 1) {
      if (!formData.phone || formData.password.length < 8 || formData.password !== formData.confirmPassword) {
        isValid = false;
        // In a real app, show a proper error message here instead of alert
        console.error("Step 1 validation failed: Check phone, password length (min 8), and confirmation.");
      }
    } else if (currentStep === 2) {
      if (!formData.fullName || (userType === 'donor' && !formData.bloodType) || !formData.age || !formData.city || (userType === 'donor' && formData.weight < 50)) {
        isValid = false;
        console.error("Step 2 validation failed: Check required profile fields.");
      }
    } else if (currentStep === 3) {
      if (!formData.termsAccepted || !formData.privacyAccepted) {
        isValid = false;
        console.error("Step 3 validation failed: Terms and Privacy must be accepted.");
      }
    }

    if (!isValid) return;


    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowVerification(true);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculatePasswordStrength = (password) => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++; // Special character
    
    if (score <= 1) return 0; // Very Weak
    if (score === 2) return 1; // Weak
    if (score === 3) return 2; // Fair
    if (score === 4) return 3; // Strong
    if (score >= 5) return 4; // Very Strong

    return 0; // Fallback
  };

  const passwordStrengthLabels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
  const passwordStrengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500', 'bg-emerald-500'];

  // MultiStepFormProgress Component
  const MultiStepFormProgress = () => (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        {[1, 2, 3].map((step) => (
          <React.Fragment key={step}>
            <div className="flex flex-col items-center">
              <motion.div 
                className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold shadow-lg ${
                  step === currentStep 
                    ? 'bg-gradient-to-r from-red-600 to-red-700 scale-110' 
                    : step < currentStep 
                      ? 'bg-gradient-to-r from-green-500 to-green-600' 
                      : 'bg-gray-300'
                } transition-all duration-300`}
                whileHover={{ scale: 1.1 }}
              >
                {step < currentStep ? <FiCheck className="w-6 h-6" /> : step}
              </motion.div>
              <span className={`text-sm mt-2 font-medium ${
                step === currentStep ? 'text-red-600' : step < currentStep ? 'text-green-600' : 'text-gray-400'
              }`}>
                {step === 1 ? 'Account' : step === 2 ? 'Profile' : 'Consent'}
              </span>
            </div>
            {step < 3 && (
              <div className={`flex-1 h-1 mx-4 transition-all duration-300 ${
                step < currentStep ? 'bg-gradient-to-r from-green-500 to-green-600' : 'bg-gray-200'
              }`} />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  // Step 1: Account Details
  const AccountDetailsStep = () => {
    const strength = calculatePasswordStrength(formData.password);
    
    return (
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <span className="text-gray-500 font-medium">+92</span>
            </div>
            <input
              type="tel"
              required
              className="block w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300 bg-white/50 backdrop-blur-sm"
              placeholder="300 1234567"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Password <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FiLock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="password"
              required
              minLength="8"
              className="block w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300 bg-white/50 backdrop-blur-sm"
              placeholder="Minimum 8 characters"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
            />
          </div>
          {formData.password && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-3"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-600">Password strength</span>
                <span className={`text-xs font-medium ${
                  ['text-red-500', 'text-orange-500', 'text-yellow-500', 'text-green-500', 'text-emerald-500'][strength]
                }`}>
                  {passwordStrengthLabels[strength]}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div 
                  className={`h-2 rounded-full ${passwordStrengthColors[strength]}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${(strength / 4) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Confirm Password <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FiLock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="password"
              required
              className={`block w-full pl-10 pr-4 py-4 border-2 rounded-xl focus:ring-2 focus:ring-red-500 transition-all duration-300 bg-white/50 backdrop-blur-sm ${
                formData.confirmPassword && formData.password !== formData.confirmPassword 
                  ? 'border-red-300 bg-red-50' 
                  : 'border-gray-200'
              }`}
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            />
          </div>
          {formData.confirmPassword && formData.password !== formData.confirmPassword && (
            <motion.p 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-xs text-red-600 flex items-center"
            >
              <FiX className="mr-1" /> Passwords do not match
            </motion.p>
          )}
        </div>
      </motion.div>
    );
  };

  // Step 2: Profile Information
  const ProfileStep = () => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Full Name <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <FiUser className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            required
            className="block w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300 bg-white/50 backdrop-blur-sm"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={(e) => handleInputChange('fullName', e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Blood Type {userType === 'donor' && <span className="text-red-500">*</span>}
          </label>
          <div className="relative">
            <select
              className="block w-full pl-10 pr-10 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 appearance-none transition-all duration-300 bg-white/50 backdrop-blur-sm"
              value={formData.bloodType}
              required={userType === 'donor'}
              onChange={(e) => handleInputChange('bloodType', e.target.value)}
            >
              <option value="">Select blood type</option>
              {bloodTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FiDroplet className="h-5 w-5 text-gray-400" />
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <FiChevronDown className="h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Age <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FiCalendar className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="number"
              required
              min="18"
              max="65"
              className="block w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300 bg-white/50 backdrop-blur-sm"
              placeholder="Your age"
              value={formData.age}
              onChange={(e) => handleInputChange('age', e.target.value)}
            />
          </div>
        </div>
      </div>

      {userType === 'donor' && (
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Weight (kg) <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FiScale className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="number"
              required
              min="50"
              className="block w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300 bg-white/50 backdrop-blur-sm"
              placeholder="Weight in kilograms"
              value={formData.weight}
              onChange={(e) => handleInputChange('weight', e.target.value)}
            />
          </div>
          <p className="mt-2 text-xs text-gray-500">Minimum 50kg required for blood donation</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            City <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              className="block w-full pl-10 pr-10 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 appearance-none transition-all duration-300 bg-white/50 backdrop-blur-sm"
              value={formData.city}
              required
              onChange={(e) => handleInputChange('city', e.target.value)}
            >
              <option value="">Select your city</option>
              {pakistaniCities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FiMapPin className="h-5 w-5 text-gray-400" />
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <FiChevronDown className="h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Specific Location
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <FiMapPin className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300 bg-white/50 backdrop-blur-sm"
              placeholder="Near hospital or landmark"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Email Address (Optional)
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <FiMail className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="email"
            className="block w-full pl-10 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300 bg-white/50 backdrop-blur-sm"
            placeholder="your.email@example.com"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
          />
        </div>
      </div>
    </motion.div>
  );

  // Step 3: Eligibility & Consent
  const EligibilityConsentStep = () => (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {userType === 'donor' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200"
        >
          <h3 className="font-semibold text-blue-900 mb-4 flex items-center">
            <FiAward className="mr-2" /> Eligibility Verification
          </h3>
          <div className="space-y-4">
            {[
              { question: "Weigh more than 50kg?", field: "weightOver50kg", critical: true },
              { question: "Donated blood in last 8 weeks?", field: "hasDonatedRecently", critical: true },
              { question: "In good general health?", field: "isHealthy", critical: false }
            ].map((item, index) => (
              <motion.div 
                key={item.field}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between"
              >
                <span className="text-sm text-blue-800">{item.question}</span>
                <div className="flex space-x-2">
                  {[true, false].map((value) => (
                    <motion.button
                      key={value}
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                        formData[item.field] === value 
                          ? value 
                            ? item.critical ? 'bg-green-500 text-white shadow-md' : 'bg-blue-500 text-white shadow-md'
                            : 'bg-red-500 text-white shadow-md'
                          : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
                      }`}
                      onClick={() => handleInputChange(item.field, value)}
                    >
                      {value ? 'Yes' : 'No'}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-4"
      >
        {[
          {
            label: "I agree to the Terms of Service and Privacy Policy",
            field: "termsAccepted",
            required: true
          },
          {
            label: "I understand that my phone number will be kept private and only used for receiving urgent blood request notifications via SMS",
            field: "privacyAccepted",
            required: true
          }
        ].map((item, index) => (
          <div key={item.field} className="flex items-start space-x-3">
            <motion.input
              type="checkbox"
              required={item.required}
              className="mt-1 w-5 h-5 text-red-600 focus:ring-red-500 border-gray-300 rounded transition-all duration-300"
              checked={formData[item.field]}
              onChange={(e) => handleInputChange(item.field, e.target.checked)}
              whileHover={{ scale: 1.1 }}
            />
            <label className="text-sm text-gray-700 leading-relaxed">
              {item.label}
            </label>
          </div>
        ))}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-4 border border-green-200"
      >
        <div className="flex items-center">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FiShield className="h-5 w-5 text-green-600 mr-3" />
          </motion.div>
          <div>
            <span className="text-sm text-green-800 font-medium">Advanced Privacy Protection</span>
            <p className="text-xs text-green-700 mt-1">
              Double-blind communication ensures your contact remains confidential
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );

  // SMS Verification Modal
  const SMSVerificationModal = () => {
    const handleCodeChange = (value, index) => {
      const newCode = [...verificationCode];
      newCode[index] = value.slice(-1); // Only take the last character typed
      setVerificationCode(newCode);
      
      // Auto-focus next input
      if (value.length > 0 && index < 5) {
        document.getElementById(`code-${index + 1}`)?.focus();
      }
    };

    const handleVerify = () => {
      // Simulate verification
      // Replaced alert() with console.log and UI reset
      console.log('Registration Successful! Welcome to HemoGrid.');
      setShowVerification(false);
      setCurrentStep(1);
      setFormData({
        phone: '+92 ',
        password: '',
        confirmPassword: '',
        fullName: '',
        bloodType: '',
        location: '',
        city: '',
        email: '',
        age: '',
        weight: '',
        hasDonatedRecently: null,
        weightOver50kg: null,
        isHealthy: null,
        termsAccepted: false,
        privacyAccepted: false
      });
      setVerificationCode(['', '', '', '', '', '']);
    };

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
        >
          <div className="text-center mb-6">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <FiSmartphone className="text-white text-2xl" />
            </motion.div>
            <h3 className="text-2xl font-bold text-gray-900">Verify Your Account</h3>
            <p className="text-gray-600 mt-2">Enter the 6-digit code sent to your phone</p>
          </div>

          <div className="flex justify-between space-x-2 mb-6">
            {verificationCode.map((digit, index) => (
              <input
                key={index}
                id={`code-${index}`}
                type="text"
                maxLength="1"
                inputMode="numeric"
                pattern="[0-9]"
                value={digit}
                onChange={(e) => handleCodeChange(e.target.value, index)}
                className="w-12 h-12 text-center text-2xl font-bold border-2 border-gray-300 rounded-xl focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all duration-300"
              />
            ))}
          </div>

          <button
            onClick={handleVerify}
            disabled={verificationCode.some(digit => !digit) || verificationCode.length !== 6}
            className="w-full py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:from-red-700 hover:to-red-800"
          >
            Verify & Complete Registration
          </button>
        </motion.div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-red-50/30 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Blood Drops */}
        <BloodDrop top={5} left={5} delay={0} size={24} />
        <BloodDrop top={15} left={20} delay={2} size={30} />
        <BloodDrop top={25} left={85} delay={4} size={20} />
        <BloodDrop top={35} left={70} delay={6} size={28} />
        <BloodDrop top={45} left={10} delay={8} size={18} />
        <BloodDrop top={55} left={90} delay={10} size={24} />
        <BloodDrop top={65} left={15} delay={12} size={32} />
        <BloodDrop top={75} left={80} delay={14} size={20} />
        <BloodDrop top={85} left={5} delay={16} size={28} />
        <BloodDrop top={95} left={95} delay={18} size={18} />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <FloatingParticle
            key={i}
            top={Math.random() * 100}
            left={Math.random() * 100}
            delay={Math.random() * 2}
            size={Math.random() * 4 + 2}
          />
        ))}
      </div>

      <div className="max-w-2xl w-full mx-auto relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="text-center mb-8"
        >
          <motion.div 
            className="w-20 h-20 bg-gradient-to-br from-red-600 to-red-700 rounded-2xl flex items-center justify-center text-white shadow-2xl mx-auto mb-6"
            whileHover={{ scale: 1.05, rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.5 }}
          >
            <FiUserCheck className="w-10 h-10" />
          </motion.div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Join <span className="text-red-600">HemoGrid</span> Network
          </h1>
          <p className="text-gray-600 text-lg">Become a life-saver in 3 simple steps</p>
        </motion.div>

        {/* User Type Selector */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-1 shadow-xl border border-white/20 flex">
            {['donor', 'recipient'].map((type) => (
              <motion.button
                key={type}
                onClick={() => setUserType(type)}
                className={`flex-1 py-4 px-6 rounded-xl text-sm font-semibold transition-all duration-300 relative overflow-hidden ${
                  userType === type ? 'text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {userType === type && (
                  <motion.div 
                    className={`absolute inset-0 bg-gradient-to-r ${
                      type === 'donor' ? 'from-red-500 to-red-600' : 'from-blue-500 to-blue-600'
                    }`}
                    layoutId="userTypeBackground"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="flex items-center justify-center relative z-10">
                  {type === 'donor' ? <FiHeart className="mr-2" /> : <FiUser className="mr-2" />}
                  {type === 'donor' ? 'I Want to Donate Blood' : 'I Need Blood Assistance'}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Main Form Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/20 overflow-hidden mt-8"
        >
          {/* Progress Bar */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-6 border-b border-gray-200">
            <MultiStepFormProgress />
          </div>

          {/* Form Content */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              {currentStep === 1 && <AccountDetailsStep key="step1" />}
              {currentStep === 2 && <ProfileStep key="step2" />}
              {currentStep === 3 && <EligibilityConsentStep key="step3" />}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex justify-between mt-8 pt-6 border-t border-gray-200"
            >
              <motion.button
                onClick={prevStep}
                className={`flex items-center px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  currentStep === 1 
                    ? 'invisible' 
                    : 'text-gray-600 hover:text-gray-900 border border-gray-300 hover:border-gray-400 hover:shadow-md'
                }`}
                whileHover={{ scale: currentStep === 1 ? 1 : 1.05, x: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiArrowLeft className="mr-2" />
                Back
              </motion.button>

              <motion.button
                onClick={nextStep}
                className="flex items-center px-8 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                {currentStep === totalSteps ? 'Complete Registration' : 'Next Step'}
                <FiArrowRight className="ml-2" />
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Security Assurance */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-center mt-6 text-gray-600 text-sm bg-white/80 backdrop-blur-sm p-3 rounded-xl shadow border border-white/20"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FiShield className="mr-2 text-green-500" />
          </motion.div>
          <span className="font-medium">Enterprise-grade security & privacy protection</span>
        </motion.div>
      </div>

      {/* SMS Verification Modal */}
      <AnimatePresence>
        {showVerification && <SMSVerificationModal />}
      </AnimatePresence>
    </div>
  );
}

export default Register;
