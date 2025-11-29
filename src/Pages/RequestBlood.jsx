import React, { useState, useEffect } from 'react';

// Icons
import { FaHeart, FaClock, FaCheckCircle, FaTimesCircle, FaSms, FaUserCheck, FaComments, FaSearch, FaArrowRight, FaHandHoldingHeart, FaTint, FaAmbulance } from 'react-icons/fa';
import { IoIosNotifications, IoIosCheckmarkCircle } from 'react-icons/io';
import { BiMessageCheck, BiSolidDonateHeart } from 'react-icons/bi';

const RequestBloodPage = ({ donorId = "DNR-5A2B8C" }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes in seconds
  const [requestAccepted, setRequestAccepted] = useState(false);
  const [requestFailed, setRequestFailed] = useState(false);
  const [pulse, setPulse] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);

  // Simulate donor acceptance after 10 seconds
  useEffect(() => {
    if (currentStep === 2) {
      const timer = setTimeout(() => {
        setRequestAccepted(true);
        setCurrentStep(3);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  // Countdown timer effect
  useEffect(() => {
    if (timeLeft > 0 && !requestAccepted && !requestFailed) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !requestAccepted) {
      setRequestFailed(true);
    }
  }, [timeLeft, requestAccepted, requestFailed]);

  // Simulate request progress
  useEffect(() => {
    const stepTimer = setTimeout(() => {
      if (currentStep < 2 && !requestFailed) {
        setCurrentStep(currentStep + 1);
      }
    }, 3000);
    
    return () => clearTimeout(stepTimer);
  }, [currentStep, requestFailed]);

  // Pulse animation for the heart
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setPulse(prev => !prev);
    }, 1500);
    
    return () => clearInterval(pulseInterval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const steps = [
    { 
      title: 'Request Sent', 
      icon: <FaTint className="text-lg" />, 
      description: 'Your blood request has been securely sent',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      title: 'Donor Notified', 
      icon: <IoIosNotifications className="text-lg" />, 
      description: 'Donor has been notified via encrypted SMS',
      color: 'from-amber-500 to-orange-500'
    },
    { 
      title: 'Donor Accepted', 
      icon: <BiSolidDonateHeart className="text-lg" />, 
      description: 'Waiting for donor acceptance',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      title: 'LifeLink Established', 
      icon: <FaHandHoldingHeart className="text-lg" />, 
      description: 'Secure connection established with donor',
      color: 'from-red-500 to-rose-500'
    }
  ];

  const handleRetry = () => {
    setCurrentStep(0);
    setTimeLeft(15 * 60);
    setRequestAccepted(false);
    setRequestFailed(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-rose-50 py-12 px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div 
            key={i} 
            className="absolute rounded-full opacity-10 animate-float"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              background: `conic-gradient(from ${Math.random() * 360}deg, #ef4444, #3b82f6, #ec4899)`,
              animationDuration: `${Math.random() * 10 + 15}s`,
              animationDelay: `${Math.random() * 5}s`
            }}
          ></div>
        ))}
      </div>

      {/* Confetti animation */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-2 h-2 opacity-70 animate-confetti"
              style={{
                background: [`#ef4444`, "#3b82f6", "#ec4899", "#84cc16", "#f59e0b"][i % 5],
                top: '-10px',
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 2 + 1}s`,
                animationDelay: `${Math.random() * 0.5}s`
              }}
            ></div>
          ))}
        </div>
      )}

      <div className="max-w-4xl mx-auto mt-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl shadow-lg mb-6">
            <FaHandHoldingHeart className="text-white text-4xl" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent mb-4">
            LifeLink Connection
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            You're establishing a LifeLink with <span className="font-semibold text-red-600">Donor #{donorId}</span>. 
            This secure connection helps ensure a safe blood donation process.
          </p>
        </div>
        
        {/* Animated Process Visualization */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 mb-12 border border-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-pink-500/5 -z-10"></div>
          
          <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">LifeLink Establishment Process</h2>
          
          <div className="flex justify-between items-start mb-4 relative">
            {/* Connection line */}
            <div className="absolute top-7 left-10 right-10 h-1.5 bg-gradient-to-r from-gray-200 via-gray-200 to-gray-200 -z-0">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-1000 ease-in-out rounded-full" 
                style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
              ></div>
            </div>
            
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center z-10 w-1/4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-500 ease-in-out
                  ${index < currentStep ? `bg-gradient-to-br ${step.color} text-white shadow-lg` : 
                    index === currentStep ? 'bg-white text-gray-800 shadow-xl border-2 border-red-500 transform scale-110 animate-pulse' : 
                    'bg-gray-100 text-gray-400'}`}>
                  {step.icon}
                </div>
                <p className={`text-sm font-semibold text-center mb-1 ${index <= currentStep ? 'text-gray-800' : 'text-gray-500'}`}>
                  {step.title}
                </p>
                <p className="text-xs text-gray-500 text-center mt-1 leading-tight">{step.description}</p>
                
                {/* Animated checkmark for completed steps */}
                {index < currentStep && (
                  <div className="absolute top-12 right-4 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white animate-bounce">
                    <IoIosCheckmarkCircle />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {!requestAccepted && !requestFailed && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-10 mb-12 text-center border border-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-blue-500/5 -z-10"></div>
            
            {/* Waiting Room */}
            <div className="mb-10">
              <div className="relative mx-auto mb-8 w-40 h-40 flex items-center justify-center">
                <div className={`absolute inset-0 rounded-full bg-red-200 animate-ping ${pulse ? 'opacity-75' : 'opacity-40'} transition-opacity duration-1500`}></div>
                <div className="absolute inset-0 rounded-full bg-red-100 animate-pulse"></div>
                <div className="absolute inset-8 bg-gradient-to-br from-red-500 to-pink-500 rounded-full opacity-20 animate-pulse"></div>
                <FaHeart className="text-red-600 text-6xl z-10 relative animate-heartbeat" />
              </div>
              <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                LifeLink Request Sent
              </h2>
              <p className="text-gray-600 mb-8 max-w-xl mx-auto text-lg">
                We've securely notified the donor about your blood request. The donor will respond shortly. 
                Your patience could save a life today.
              </p>
            </div>

            {/* Countdown Timer */}
            <div className="inline-flex flex-col items-center bg-gradient-to-br from-red-50 to-blue-50 rounded-2xl p-6 mb-8 border border-red-200 shadow-lg">
              <div className="flex items-center text-red-700 mb-2">
                <FaClock className="mr-3 text-xl" />
                <span className="font-mono font-bold text-3xl tracking-wide">
                  {formatTime(timeLeft)}
                </span>
              </div>
              <p className="text-sm text-gray-500">
                This LifeLink request will expire in {formatTime(timeLeft)}
              </p>
            </div>
            
            {/* Stats panel */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 max-w-xl mx-auto">
              <h3 className="font-semibold text-gray-700 mb-4">Did You Know?</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                  <div className="text-red-500 font-bold text-lg">1 donation</div>
                  <div className="text-gray-600">can save up to 3 lives</div>
                </div>
                <div className="text-center p-3 bg-white rounded-xl shadow-sm">
                  <div className="text-red-500 font-bold text-lg">Every 2 seconds</div>
                  <div className="text-gray-600">someone needs blood</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {requestAccepted && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-10 mb-12 border border-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-emerald-500/5 -z-10"></div>
            
            <div className="flex items-center justify-center text-green-600 mb-8">
              <div className="mr-4 bg-green-100 p-3 rounded-full">
                <FaCheckCircle className="text-3xl" />
              </div>
              <h2 className="text-3xl font-semibold text-center">
                LifeLink Established!
              </h2>
            </div>
            
            <p className="text-center text-gray-600 mb-10 max-w-xl mx-auto">
              Donor #{donorId} has accepted your request. You can now coordinate the donation process through our secure chat.
            </p>
            
            {/* ChatInterfaceContainer */}
            <div className="border-2 border-gray-200 rounded-2xl p-6 bg-white shadow-inner overflow-hidden">
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center mr-4 text-white">
                  <FaHandHoldingHeart className="text-2xl" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Donor #{donorId}</h3>
                  <p className="text-sm text-gray-500">Blood Type: O+ • Ready to help</p>
                </div>
                <div className="ml-auto flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                  Online
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-4 h-72 mb-4 flex flex-col justify-end overflow-y-auto">
                <div className="flex justify-start mb-4">
                  <div className="bg-white rounded-xl rounded-tl-none px-4 py-3 shadow-sm max-w-xs">
                    <p className="text-gray-700">Hello, I'm available to donate blood. When and where do you need it?</p>
                    <span className="text-xs text-gray-400">2:45 PM</span>
                  </div>
                </div>
                
                <div className="flex justify-end mb-4">
                  <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl rounded-tr-none px-4 py-3 shadow-sm max-w-xs">
                    <p>Thank you so much! Would tomorrow at City Hospital work?</p>
                    <span className="text-xs text-white/70">2:46 PM</span>
                  </div>
                </div>
                
                <div className="flex justify-start">
                  <div className="bg-white rounded-xl rounded-tl-none px-4 py-3 shadow-sm max-w-xs">
                    <p className="text-gray-700">Yes, that works. I'll be there at 10 AM. Please remember to bring ID.</p>
                    <span className="text-xs text-gray-400">2:47 PM</span>
                  </div>
                </div>
              </div>
              
              <div className="flex">
                <input 
                  type="text" 
                  placeholder="Type your message..." 
                  className="flex-1 border border-gray-300 rounded-l-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                <button className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white px-6 rounded-r-xl transition-all duration-300 flex items-center shadow-lg">
                  Send <FaArrowRight className="ml-2" />
                </button>
              </div>
            </div>
          </div>
        )}

        {requestFailed && (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-12 text-center border border-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-orange-500/5 -z-10"></div>
            
            <div className="mb-10">
              <div className="w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                <FaTimesCircle className="text-5xl" />
              </div>
              <h2 className="text-3xl font-semibold text-gray-800 mb-4">
                LifeLink Expired
              </h2>
              <p className="text-gray-600 mb-8 max-w-xl mx-auto text-lg">
                The donor didn't respond in time. Don't worry, you can try another donor. 
                Your effort to find a donor is still appreciated!
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button 
                onClick={handleRetry}
                className="bg-white border-2 border-red-500 text-red-600 hover:bg-red-50 font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl"
              >
                Try Again
              </button>
              <button className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl">
                <FaSearch className="mr-3" /> Search for Another Donor
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        
        @keyframes confetti {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        
        @keyframes heartbeat {
          0% { transform: scale(1); }
          25% { transform: scale(1.1); }
          50% { transform: scale(1); }
          75% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        
        .animate-float {
          animation: float 20s ease-in-out infinite;
        }
        
        .animate-confetti {
          animation: confetti 3s ease-out forwards;
        }
        
        .animate-heartbeat {
          animation: heartbeat 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default RequestBloodPage;