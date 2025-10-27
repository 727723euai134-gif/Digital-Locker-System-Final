import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  CloudUpload,
  LockKeyhole,
  Mail,
  Phone,
  Menu,
  X,
  DatabaseZap,
  Fingerprint,
  FileLock2,
  ScanSearch,
  Users,
  User,
  Briefcase,
  ArrowRight,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Clock,
  Globe,
  Shield as ShieldIcon,
  CheckCircle,
  Send,
  Play,
  Pause,
  Volume2,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import Navbar from "./Navbar";

// Dropbox-style Professional Theme
const COLORS = {
  primary: '#0061FF',      // Primary Blue
  darkBg: '#1E1E2F',       // Dark Blue/Navy
  white: '#FFFFFF',        // White
  lightGray: '#F5F5F5',    // Light Gray
  lightBlue: '#E3F2FD',    // Light Blue Background
  mediumGray: '#A0A0A0',   // Medium Gray
  black: '#000000',        // Black
  deepBlue: '#1A4A9C',     // Deep Blue for headings
  electricViolet: '#6A0DAD', // Electric Violet for icons
  darkGray: '#444444',     // Dark Gray for text
};

// Unified Features Section Component
const UnifiedFeaturesSection = ({ isDarkMode }) => {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Unbreakable Security',
      subtitle: 'Military-Grade Protection',
      description: 'Your data is secured with AES-256 encryption, ensuring your digital identity is locked and protected at all times.',
      gradient: 'linear-gradient(135deg, #0052D4, #4364F7, #6FB1FC)',
      highlight: 'AES-256'
    },
    {
      icon: ScanSearch,
      title: 'Effortless Functionality',
      subtitle: 'Simple 4-Step Process',
      description: 'Quickly upload, organize, and retrieve documents using our intuitive, AI-enhanced categorization system.',
      gradient: 'linear-gradient(135deg, #4fd1c5, #81e6d9)',
      highlight: 'AI-enhanced'
    },
    {
      icon: CloudUpload,
      title: 'Universal Accessibility',
      subtitle: 'Access Your Vault Anywhere',
      description: 'Retrieve your files instantly from any device, anytime you need them, without compromising on security or speed.',
      gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
      highlight: 'instantly'
    }
  ];

  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="py-24 relative overflow-hidden"
      style={{
        background: isDarkMode ? 'linear-gradient(180deg, #1f2937, #374151)' : 'linear-gradient(180deg, #f3f4f6, #e0e7ff)',
        padding: '100px 0'
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Enhanced Section Title */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 
            className="text-6xl font-extrabold mb-8"
            style={{ 
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 800,
              color: '#1a1a1a',
              textAlign: 'center',
              textShadow: '0 4px 8px rgba(0,0,0,0.1)',
              lineHeight: 1.2
            }}
          >
            Why Choose SecureVault?
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg leading-relaxed max-w-4xl mx-auto mb-16"
            style={{ 
              fontFamily: 'Inter, sans-serif',
              color: '#334155',
              fontSize: '1.1rem',
              textAlign: 'center',
              maxWidth: '900px',
              margin: '0 auto 60px',
              lineHeight: 1.7
            }}
          >
            SecureVault delivers the essential trifecta: Protection, Simplicity, and Access. Our comprehensive platform offers enterprise-grade protection with a consumer-friendly design, ensuring your documents are safe and always instantly accessible.
          </motion.p>
        </motion.div>

        {/* Enhanced 3-Column Layout with Visual Hierarchy */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isSecurityCard = index === 0;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  ease: [0.175, 0.885, 0.32, 1.275]
                }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: '0 0 30px rgba(114, 9, 183, 0.4)'
                }}
                className="relative rounded-2xl transition-all duration-500 ease-out group cursor-pointer overflow-hidden"
                style={{
                  padding: '25px 20px',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)'
                }}
              >
                {/* Dynamic Animated Background */}
                <motion.div 
                  className="absolute inset-0"
                  animate={{
                    background: [
                      'linear-gradient(135deg, #3a0ca3, #7209b7, #8b5cf6)',
                      'linear-gradient(135deg, #7209b7, #8b5cf6, #a855f7)',
                      'linear-gradient(135deg, #8b5cf6, #a855f7, #3a0ca3)'
                    ]
                  }}
                  transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
                />
                {/* Floating Particles */}
                <div className="absolute inset-0">
                  {[...Array(10)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-white/20 rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -15, 0],
                        opacity: [0.2, 0.6, 0.2],
                        scale: [1, 1.3, 1]
                      }}
                      transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 2
                      }}
                    />
                  ))}
                </div>
                {/* Animated Gradient Overlay */}
                <motion.div 
                  className="absolute inset-0"
                  animate={{
                    background: [
                      'radial-gradient(circle at 20% 80%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)',
                      'radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)',
                      'radial-gradient(circle at 40% 40%, rgba(114, 9, 183, 0.3) 0%, transparent 50%)'
                    ]
                  }}
                  transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
                />
                {/* Glowing background effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{
                    background: 'radial-gradient(circle at center, rgba(255,255,255,0.3) 0%, transparent 70%)'
                  }}
                />
                
                <motion.div 
                  className="relative z-10 text-center"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div 
                    className="mb-6 flex justify-center"
                    whileHover={{ 
                      rotate: [0, -10, 10, 0],
                      scale: 1.1
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon 
                      className="w-20 h-20 transition-all duration-300"
                      style={{ 
                        color: '#E0E7FF',
                        filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))'
                      }}
                    />
                  </motion.div>
                  
                  <motion.h3 
                    className="font-bold mb-4 text-3xl"
                    style={{
                      fontSize: '2.5rem',
                      fontWeight: 800,
                      textShadow: '2px 3px 8px rgba(0, 0, 0, 0.3)',
                      color: 'white',
                      fontFamily: 'Poppins, sans-serif'
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {feature.title}
                  </motion.h3>
                  
                  <p 
                    className="font-medium mb-4 text-base"
                    style={{
                      color: '#E0E7FF',
                      fontFamily: 'Inter, sans-serif'
                    }}
                  >
                    {feature.subtitle}
                  </p>
                  
                  <motion.div
                    className="relative"
                    whileHover={{ y: -2 }}
                  >
                    <p 
                      className="leading-relaxed text-lg"
                      style={{
                        color: '#E0E7FF',
                        fontSize: '1.1rem',
                        fontFamily: 'Inter, sans-serif'
                      }}
                    >
                      {feature.description.replace(feature.highlight, '')}
                      <span 
                        className="font-bold"
                        style={{ color: '#E0E7FF' }}
                      >
                        {feature.highlight}
                      </span>
                      {feature.description.split(feature.highlight)[1]}
                    </p>
                    
                    {/* Animated underline */}
                    <motion.div
                      className="absolute bottom-0 left-0 h-0.5 bg-white/30"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.4 }}
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

// Enhanced Feature Cards Section
const EnhancedFeatureCards = ({ isDarkMode }) => {
  return (
    <section className={`py-24 ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="space-y-24">
          {/* How It Works Section */}
          <motion.div 
            id="functionality"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden shadow-2xl relative"
          >
            {/* Dynamic Animated Background */}
            <motion.div 
              className="absolute inset-0"
              animate={{
                background: [
                  'linear-gradient(135deg, #3b82f6, #60a5fa, #93c5fd)',
                  'linear-gradient(135deg, #60a5fa, #93c5fd, #bfdbfe)',
                  'linear-gradient(135deg, #93c5fd, #bfdbfe, #3b82f6)'
                ]
              }}
              transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
            />
            {/* Floating Particles */}
            <div className="absolute inset-0">
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white/20 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.2, 0.6, 0.2],
                    scale: [1, 1.3, 1]
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                />
              ))}
            </div>
            {/* Animated Gradient Overlay */}
            <motion.div 
              className="absolute inset-0"
              animate={{
                background: [
                  'radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 80% 20%, rgba(37, 99, 235, 0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 40% 40%, rgba(30, 58, 138, 0.3) 0%, transparent 50%)'
                ]
              }}
              transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] relative z-10">
              <div className="p-12 flex flex-col justify-center">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-4xl font-bold mb-4" style={{ color: COLORS.black, fontFamily: 'Inter, sans-serif' }}>
                      How It Works
                    </h2>
                    <p className="text-lg leading-relaxed" style={{ color: COLORS.black, fontFamily: 'Lato, sans-serif' }}>
                      Transform your document security with our revolutionary 4-step process. Experience military-grade protection with consumer-friendly simplicity.
                    </p>
                  </div>
                  <button className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-colors w-fit" style={{ backgroundColor: COLORS.primary, color: COLORS.white }}>
                    More about secure storage
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="relative p-8">
                <div className="relative h-full rounded-2xl overflow-hidden">
                  <img src="https://media.istockphoto.com/id/1552881556/photo/tablet-designer-and-serious-woman-research-in-business-startup-office-at-night-on-deadline.webp?a=1&b=1&s=612x612&w=0&k=20&c=BcvnTOdxmot9qj2oF8meLUOVuBh7HBnrSQ93NqFzAFA=" alt="Professional working on tablet in office" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/10" />
                  <AutoAnimatedHowItWorksCards />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Security Section */}
          <motion.div 
            id="security"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden shadow-2xl relative"
          >
            {/* Dynamic Animated Background */}
            <motion.div 
              className="absolute inset-0"
              animate={{
                background: [
                  'linear-gradient(135deg, #f97316, #fb923c, #fdba74)',
                  'linear-gradient(135deg, #fb923c, #fdba74, #fed7aa)',
                  'linear-gradient(135deg, #fdba74, #fed7aa, #f97316)'
                ]
              }}
              transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
            />
            {/* Floating Particles */}
            <div className="absolute inset-0">
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white/20 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.2, 0.6, 0.2],
                    scale: [1, 1.3, 1]
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                />
              ))}
            </div>
            {/* Animated Gradient Overlay */}
            <motion.div 
              className="absolute inset-0"
              animate={{
                background: [
                  'radial-gradient(circle at 20% 80%, rgba(249, 115, 22, 0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 80% 20%, rgba(234, 88, 12, 0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 40% 40%, rgba(194, 65, 12, 0.3) 0%, transparent 50%)'
                ]
              }}
              transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] relative z-10">
              <div className="relative p-8">
                <div className="relative h-full rounded-2xl overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop&crop=center" alt="Security and encryption" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                  <AutoAnimatedSecurityCards />
                </div>
              </div>
              <div className="p-12 flex flex-col justify-center">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-4xl font-bold mb-4" style={{ color: COLORS.black, fontFamily: 'Inter, sans-serif' }}>
                      Your Security is Our Priority
                    </h2>
                    <p className="text-lg leading-relaxed" style={{ color: COLORS.black, fontFamily: 'Lato, sans-serif' }}>
                      Military-grade protection meets user-friendly design. Experience uncompromising security without sacrificing convenience.
                    </p>
                  </div>
                  <button className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-colors w-fit" style={{ backgroundColor: COLORS.primary, color: COLORS.white }}>
                    Learn about our security
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Accessibility Section */}
          <motion.div 
            id="accessibility"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl overflow-hidden shadow-2xl relative"
          >
            {/* Dynamic Animated Background */}
            <motion.div 
              className="absolute inset-0"
              animate={{
                background: [
                  'linear-gradient(135deg, #a855f7, #c084fc, #ddd6fe)',
                  'linear-gradient(135deg, #c084fc, #ddd6fe, #ede9fe)',
                  'linear-gradient(135deg, #ddd6fe, #ede9fe, #a855f7)'
                ]
              }}
              transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
            />
            {/* Floating Particles */}
            <div className="absolute inset-0">
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white/20 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.2, 0.6, 0.2],
                    scale: [1, 1.3, 1]
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                />
              ))}
            </div>
            {/* Animated Gradient Overlay */}
            <motion.div 
              className="absolute inset-0"
              animate={{
                background: [
                  'radial-gradient(circle at 20% 80%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 80% 20%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 40% 40%, rgba(124, 45, 146, 0.3) 0%, transparent 50%)'
                ]
              }}
              transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] relative z-10">
              <div className="p-12 flex flex-col justify-center">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-4xl font-bold mb-4" style={{ color: COLORS.black, fontFamily: 'Inter, sans-serif' }}>
                      A Secure Vault for Everyone
                    </h2>
                    <p className="text-lg leading-relaxed" style={{ color: COLORS.black, fontFamily: 'Lato, sans-serif' }}>
                      Whether you're an individual, freelancer, or part of an admin team, our secure vault adapts to your needs with enterprise-grade protection.
                    </p>
                  </div>
                  <button className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-colors w-fit" style={{ backgroundColor: COLORS.primary, color: COLORS.white }}>
                    Choose your plan
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="relative p-8">
                <div className="relative h-full rounded-2xl overflow-hidden">
                  <img src="https://media.istockphoto.com/id/1291751221/photo/the-sales-department-scores-again.webp?a=1&b=1&s=612x612&w=0&k=20&c=eLEEzx6Bt0-Y3Cj2QKudklHo9sBd4vzXO4Fvt9eLzjk=" alt="Digital Security Lock" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/10" />
                  <AutoAnimatedVaultCards />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Card-only components for unified section
const AutoAnimatedHowItWorksCards = () => {
  const [visibleSteps, setVisibleSteps] = useState([]);
  const [animationPhase, setAnimationPhase] = useState('clumpy');

  const steps = [
    { icon: User, title: "Create Account", description: "Sign up with secure credentials and verification", color: "#0061FF" },
    { icon: CloudUpload, title: "Upload & Encrypt", description: "Drag and drop files into secure portal with AES-256", color: "#0061FF" },
    { icon: ScanSearch, title: "Organize & Find", description: "AI-powered categorization with lightning-fast search", color: "#0061FF" },
    { icon: FileLock2, title: "Access & Control", description: "Access from any device with biometric authentication", color: "#0061FF" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (animationPhase === 'clumpy') {
        setVisibleSteps([0, 1, 2, 3]);
        setTimeout(() => setAnimationPhase('expanding'), 1000);
      } else if (animationPhase === 'expanding') {
        setVisibleSteps(prev => {
          if (prev.length === steps.length) {
            setTimeout(() => setAnimationPhase('shrinking'), 3000);
            return prev;
          }
          return prev;
        });
      } else {
        setAnimationPhase('clumpy');
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [animationPhase, steps.length]);

  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" style={{ marginTop: '120px' }}>
      <div className="relative">
        {visibleSteps.map((stepIndex, displayIndex) => {
          const step = steps[stepIndex];
          const Icon = step.icon;
          const isClumpy = animationPhase === 'clumpy' || animationPhase === 'shrinking';
          
          return (
            <motion.div
              key={`${stepIndex}-${displayIndex}`}
              initial={{ opacity: 0.8 }}
              animate={{ 
                opacity: isClumpy ? (displayIndex === 0 ? 1 : 0.85 - (displayIndex * 0.15)) : 1,
                y: isClumpy ? displayIndex * 8 : displayIndex * -120,
                x: 0, rotate: 0,
                scale: isClumpy ? 1 - (displayIndex * 0.04) : 1,
                zIndex: isClumpy ? steps.length - displayIndex : displayIndex
              }}
              transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
              className="absolute bg-white rounded-xl p-4 shadow-lg"
              style={{ 
                backgroundColor: COLORS.white, border: `1px solid #E5E7EB`,
                width: '320px', left: '-160px',
                pointerEvents: isClumpy && displayIndex > 0 ? 'none' : 'auto'
              }}
            >
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-lg flex-shrink-0" style={{ backgroundColor: `${step.color}15` }}>
                  <Icon className="w-5 h-5" style={{ color: step.color }} />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-base mb-1" style={{ color: COLORS.black, fontFamily: 'Inter, sans-serif' }}>
                    {step.title}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: COLORS.darkGray, fontFamily: 'Lato, sans-serif' }}>
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

const AutoAnimatedSecurityCards = () => {
  const [currentCard, setCurrentCard] = useState(0);
  const steps = [
    { icon: ShieldCheck, title: "End-to-End Encryption", description: "AES-256 military-grade encryption ensures only you can access your files. Zero-knowledge architecture means even we can't see your data.", details: "• Advanced encryption algorithms\n• Client-side encryption keys\n• Secure key management\n• No backdoors or master keys", color: "#0061FF" },
    { icon: Fingerprint, title: "Multi-Factor Authentication", description: "Biometric authentication, SMS codes, and authenticator apps provide multiple layers of security for your account.", details: "• Fingerprint & Face ID support\n• SMS & Email verification\n• TOTP authenticator apps\n• Hardware security keys", color: "#0061FF" },
    { icon: DatabaseZap, title: "Real-time Monitoring", description: "24/7 threat detection and anomaly monitoring protect your data from unauthorized access attempts and breaches.", details: "• AI-powered threat detection\n• Suspicious activity alerts\n• Login attempt monitoring\n• Automated security responses", color: "#0061FF" },
    { icon: LockKeyhole, title: "Compliance & Auditing", description: "SOC 2, GDPR, and HIPAA compliant infrastructure with regular third-party security audits and certifications.", details: "• SOC 2 Type II certified\n• GDPR & HIPAA compliant\n• Regular security audits\n• Penetration testing", color: "#0061FF" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCard(prev => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative" style={{ perspective: '1000px' }}>
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentCard;
          
          return (
            <motion.div
              key={index}
              initial={{ rotateY: 0, opacity: 0 }}
              animate={{ 
                rotateY: isActive ? 0 : index < currentCard ? -180 : 180,
                opacity: isActive ? 1 : 0.3, scale: isActive ? 1 : 0.8,
                zIndex: isActive ? 10 : index
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute bg-white rounded-xl p-6 shadow-xl"
              style={{ 
                backgroundColor: COLORS.white, border: `1px solid #E5E7EB`,
                width: '420px', height: '320px', left: '-210px', top: '-160px',
                transformStyle: 'preserve-3d'
              }}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-start space-x-3 mb-4">
                  <div className="p-3 rounded-lg flex-shrink-0" style={{ backgroundColor: `${step.color}15` }}>
                    <Icon className="w-6 h-6" style={{ color: step.color }} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-xl mb-3" style={{ color: COLORS.black, fontFamily: 'Inter, sans-serif', fontWeight: 700 }}>
                      {step.title}
                    </h4>
                    <p className="text-base leading-relaxed mb-4 font-medium" style={{ color: COLORS.black, fontFamily: 'Lato, sans-serif', fontWeight: 500 }}>
                      {step.description}
                    </p>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="text-sm leading-relaxed whitespace-pre-line font-medium" style={{ color: COLORS.black, fontFamily: 'Lato, sans-serif', fontWeight: 500 }}>
                    {step.details}
                  </div>
                </div>
                <div className="flex justify-center mt-3">
                  <div className="flex space-x-1">
                    {steps.map((_, i) => (
                      <div key={i} className="w-2 h-2 rounded-full" style={{ backgroundColor: i === currentCard ? step.color : '#E5E7EB' }} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

const AutoAnimatedVaultCards = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const steps = [
    { icon: User, title: "For Individuals", description: "Secure personal documents with biometric vault protection", color: "#0061FF" },
    { icon: Briefcase, title: "For Freelancers", description: "Store client contracts and invoices in organized workspace", color: "#0061FF" },
    { icon: Users, title: "For Admin Teams", description: "Manage company documents with robust admin controls", color: "#0061FF" }
  ];

  useEffect(() => {
    const showCards = () => {
      setVisibleCards([]);
      steps.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards(prev => [...prev, index]);
        }, index * 600);
      });
      
      setTimeout(() => {
        steps.forEach((_, index) => {
          setTimeout(() => {
            setVisibleCards(prev => prev.filter(i => i !== index));
          }, index * 400);
        });
        setTimeout(() => showCards(), steps.length * 400 + 1000);
      }, steps.length * 600 + 2000);
    };
    showCards();
  }, [steps.length]);

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isVisible = visibleCards.includes(index);
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ 
                opacity: isVisible ? 1 : 0,
                y: isVisible ? index * -110 : 20,
                scale: isVisible ? 1 : 0.95
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute bg-white rounded-xl p-4 shadow-lg"
              style={{ 
                backgroundColor: COLORS.white, border: `1px solid #E5E7EB`,
                width: '320px', left: '-160px', top: '100px',
                display: isVisible ? 'block' : 'none'
              }}
            >
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-lg flex-shrink-0" style={{ backgroundColor: `${step.color}15` }}>
                  <Icon className="w-5 h-5" style={{ color: step.color }} />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-base mb-1" style={{ color: COLORS.black, fontFamily: 'Inter, sans-serif' }}>
                    {step.title}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: COLORS.darkGray, fontFamily: 'Lato, sans-serif' }}>
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

// Auto-Animated Security Features Component
const AutoAnimatedSecurityFeatures = () => {
  const [currentCard, setCurrentCard] = useState(0);

  const steps = [
    {
      icon: ShieldCheck,
      title: "End-to-End Encryption",
      description: "AES-256 military-grade encryption ensures only you can access your files. Zero-knowledge architecture means even we can't see your data.",
      details: "• Advanced encryption algorithms\n• Client-side encryption keys\n• Secure key management\n• No backdoors or master keys",
      color: "#0061FF"
    },
    {
      icon: Fingerprint,
      title: "Multi-Factor Authentication",
      description: "Biometric authentication, SMS codes, and authenticator apps provide multiple layers of security for your account.",
      details: "• Fingerprint & Face ID support\n• SMS & Email verification\n• TOTP authenticator apps\n• Hardware security keys",
      color: "#0061FF"
    },
    {
      icon: DatabaseZap,
      title: "Real-time Monitoring",
      description: "24/7 threat detection and anomaly monitoring protect your data from unauthorized access attempts and breaches.",
      details: "• AI-powered threat detection\n• Suspicious activity alerts\n• Login attempt monitoring\n• Automated security responses",
      color: "#0061FF"
    },
    {
      icon: LockKeyhole,
      title: "Compliance & Auditing",
      description: "SOC 2, GDPR, and HIPAA compliant infrastructure with regular third-party security audits and certifications.",
      details: "• SOC 2 Type II certified\n• GDPR & HIPAA compliant\n• Regular security audits\n• Penetration testing",
      color: "#0061FF"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCard(prev => (prev + 1) % steps.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl overflow-hidden shadow-2xl"
          style={{ backgroundColor: '#FFE5CC' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
            {/* Left Column - Image with Cards */}
            <div className="relative p-8">
              <div className="relative h-full rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop&crop=center"
                  alt="Security and encryption"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10" />
                
                {/* Flip Card Animation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative" style={{ perspective: '1000px' }}>
                    {steps.map((step, index) => {
                      const Icon = step.icon;
                      const isActive = index === currentCard;
                      
                      return (
                        <motion.div
                          key={index}
                          initial={{ rotateY: 0, opacity: 0 }}
                          animate={{ 
                            rotateY: isActive ? 0 : index < currentCard ? -180 : 180,
                            opacity: isActive ? 1 : 0.3,
                            scale: isActive ? 1 : 0.8,
                            zIndex: isActive ? 10 : index
                          }}
                          transition={{ 
                            duration: 0.8,
                            ease: "easeInOut"
                          }}
                          className="absolute bg-white rounded-xl p-6 shadow-xl"
                          style={{ 
                            backgroundColor: COLORS.white,
                            border: `1px solid #E5E7EB`,
                            width: '420px',
                            height: '320px',
                            left: '-210px',
                            top: '-160px',
                            transformStyle: 'preserve-3d'
                          }}
                        >
                          <div className="flex flex-col h-full">
                            <div className="flex items-start space-x-3 mb-4">
                              <div 
                                className="p-3 rounded-lg flex-shrink-0"
                                style={{ backgroundColor: `${step.color}15` }}
                              >
                                <Icon 
                                  className="w-6 h-6" 
                                  style={{ color: step.color }} 
                                />
                              </div>
                              <div className="flex-1">
                                <h4 
                                  className="font-bold text-xl mb-3"
                                  style={{ color: COLORS.black, fontFamily: 'Inter, sans-serif', fontWeight: 700 }}
                                >
                                  {step.title}
                                </h4>
                                <p 
                                  className="text-base leading-relaxed mb-4 font-medium"
                                  style={{ color: COLORS.black, fontFamily: 'Lato, sans-serif', fontWeight: 500 }}
                                >
                                  {step.description}
                                </p>
                              </div>
                            </div>
                            
                            <div className="flex-1">
                              <div 
                                className="text-sm leading-relaxed whitespace-pre-line font-medium"
                                style={{ color: COLORS.black, fontFamily: 'Lato, sans-serif', fontWeight: 500 }}
                              >
                                {step.details}
                              </div>
                            </div>
                            
                            {/* Card indicator */}
                            <div className="flex justify-center mt-3">
                              <div className="flex space-x-1">
                                {steps.map((_, i) => (
                                  <div
                                    key={i}
                                    className="w-2 h-2 rounded-full"
                                    style={{ 
                                      backgroundColor: i === currentCard ? step.color : '#E5E7EB'
                                    }}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Column - Content */}
            <div className="p-12 flex flex-col justify-center">
              <div className="space-y-8">
                <div>
                  <h2 
                    className="text-4xl font-bold mb-4"
                    style={{ color: COLORS.black, fontFamily: 'Inter, sans-serif' }}
                  >
                    Your Security is Our Priority
                  </h2>
                  <p 
                    className="text-lg leading-relaxed"
                    style={{ color: COLORS.black, fontFamily: 'Lato, sans-serif' }}
                  >
                    Military-grade protection meets user-friendly design. Experience uncompromising security without sacrificing convenience.
                  </p>
                </div>
                
                <button 
                  className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-colors w-fit"
                  style={{ backgroundColor: COLORS.primary, color: COLORS.white }}
                >
                  Learn about our security
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Auto-Animated Secure Vault Component
const AutoAnimatedSecureVault = () => {
  const [visibleCards, setVisibleCards] = useState([]);

  const steps = [
    {
      icon: User,
      title: "For Individuals",
      description: "Secure personal documents with biometric vault protection",
      color: "#0061FF"
    },
    {
      icon: Briefcase,
      title: "For Freelancers",
      description: "Store client contracts and invoices in organized workspace",
      color: "#0061FF"
    },
    {
      icon: Users,
      title: "For Admin Teams",
      description: "Manage company documents with robust admin controls",
      color: "#0061FF"
    }
  ];

  useEffect(() => {
    const showCards = () => {
      setVisibleCards([]);
      steps.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards(prev => [...prev, index]);
        }, index * 600);
      });
      
      setTimeout(() => {
        steps.forEach((_, index) => {
          setTimeout(() => {
            setVisibleCards(prev => prev.filter(i => i !== index));
          }, index * 400);
        });
        
        setTimeout(() => showCards(), steps.length * 400 + 1000);
      }, steps.length * 600 + 2000);
    };

    showCards();
  }, [steps.length]);

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl overflow-hidden shadow-2xl"
          style={{ backgroundColor: '#E9D5FF' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
            {/* Left Column - Content */}
            <div className="p-12 flex flex-col justify-center">
              <div className="space-y-8">
                <div>
                  <h2 
                    className="text-4xl font-bold mb-4"
                    style={{ color: COLORS.black, fontFamily: 'Inter, sans-serif' }}
                  >
                    A Secure Vault for Everyone
                  </h2>
                  <p 
                    className="text-lg leading-relaxed"
                    style={{ color: COLORS.black, fontFamily: 'Lato, sans-serif' }}
                  >
                    Whether you're an individual, freelancer, or part of an admin team, our secure vault adapts to your needs with enterprise-grade protection.
                  </p>
                </div>
                
                <button 
                  className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-colors w-fit"
                  style={{ backgroundColor: COLORS.primary, color: COLORS.white }}
                >
                  Choose your plan
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>
            
            {/* Right Column - Image with Cards */}
            <div className="relative p-8">
              <div className="relative h-full rounded-2xl overflow-hidden">
                <img
                  src="https://media.istockphoto.com/id/1291751221/photo/the-sales-department-scores-again.webp?a=1&b=1&s=612x612&w=0&k=20&c=eLEEzx6Bt0-Y3Cj2QKudklHo9sBd4vzXO4Fvt9eLzjk="
                  alt="Digital Security Lock"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/10" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {steps.map((step, index) => {
                      const Icon = step.icon;
                      const isVisible = visibleCards.includes(index);
                      
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20, scale: 0.95 }}
                          animate={{ 
                            opacity: isVisible ? 1 : 0,
                            y: isVisible ? index * -110 : 20,
                            scale: isVisible ? 1 : 0.95
                          }}
                          transition={{ 
                            duration: 0.4,
                            ease: "easeOut"
                          }}
                          className="absolute bg-white rounded-xl p-4 shadow-lg"
                          style={{ 
                            backgroundColor: COLORS.white,
                            border: `1px solid #E5E7EB`,
                            width: '320px',
                            left: '-160px',
                            top: '100px',
                            display: isVisible ? 'block' : 'none'
                          }}
                        >
                          <div className="flex items-start space-x-3">
                            <div 
                              className="p-2 rounded-lg flex-shrink-0"
                              style={{ backgroundColor: `${step.color}15` }}
                            >
                              <Icon 
                                className="w-5 h-5" 
                                style={{ color: step.color }} 
                              />
                            </div>
                            <div className="flex-1">
                              <h4 
                                className="font-bold text-base mb-1"
                                style={{ color: COLORS.black, fontFamily: 'Inter, sans-serif' }}
                              >
                                {step.title}
                              </h4>
                              <p 
                                className="text-sm leading-relaxed"
                                style={{ color: COLORS.darkGray, fontFamily: 'Lato, sans-serif' }}
                              >
                                {step.description}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Auto-Animated How It Works Component
const AutoAnimatedHowItWorks = () => {
  const [visibleSteps, setVisibleSteps] = useState([]);
  const [animationPhase, setAnimationPhase] = useState('clumpy'); // 'clumpy', 'expanding', 'shrinking'

  const steps = [
    {
      icon: User,
      title: "Create Account",
      description: "Sign up with secure\ncredentials and verification",
      color: "#0061FF"
    },
    {
      icon: CloudUpload,
      title: "Upload & Encrypt",
      description: "Drag and drop files into\nsecure portal with AES-256",
      color: "#0061FF"
    },
    {
      icon: ScanSearch,
      title: "Organize & Find",
      description: "AI-powered categorization\nwith lightning-fast search",
      color: "#0061FF"
    },
    {
      icon: FileLock2,
      title: "Access & Control",
      description: "Access from any device with\nbiometric authentication",
      color: "#0061FF"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (animationPhase === 'clumpy') {
        setVisibleSteps([0, 1, 2, 3]);
        setTimeout(() => setAnimationPhase('expanding'), 1000);
      } else if (animationPhase === 'expanding') {
        setVisibleSteps(prev => {
          if (prev.length === steps.length) {
            setTimeout(() => setAnimationPhase('shrinking'), 3000);
            return prev;
          }
          return prev;
        });
      } else {
        setAnimationPhase('clumpy');
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, [animationPhase, steps.length]);

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Container */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl overflow-hidden shadow-2xl"
          style={{ backgroundColor: '#E3F2FD' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
            
            {/* Left Column - Content */}
            <div className="p-12 flex flex-col justify-center">
              <div className="space-y-8">
                {/* Section Title */}
                <div>
                  <h2 
                    className="text-4xl font-bold mb-4"
                    style={{ color: COLORS.black, fontFamily: 'Inter, sans-serif' }}
                  >
                    How It Works
                  </h2>
                  <p 
                    className="text-lg leading-relaxed"
                    style={{ color: COLORS.black, fontFamily: 'Lato, sans-serif' }}
                  >
                    Transform your document security with our revolutionary 4-step process. Experience military-grade protection with consumer-friendly simplicity.
                  </p>
                </div>
                
                {/* Action Button */}
                <button 
                  className="inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-colors w-fit"
                  style={{ backgroundColor: COLORS.primary, color: COLORS.white }}
                >
                  More about secure storage
                  <ArrowRight className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>
            
            {/* Right Column - Image with Centered Stacking Steps */}
            <div className="relative p-8">
              <div className="relative h-full rounded-2xl overflow-hidden">
                <img
                  src="https://media.istockphoto.com/id/1552881556/photo/tablet-designer-and-serious-woman-research-in-business-startup-office-at-night-on-deadline.webp?a=1&b=1&s=612x612&w=0&k=20&c=BcvnTOdxmot9qj2oF8meLUOVuBh7HBnrSQ93NqFzAFA="
                  alt="Professional working on tablet in office"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/10" />
                
                {/* Centered Stacking Step Cards */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" style={{ marginTop: '120px' }}>
                  <div className="relative">
                    {visibleSteps.map((stepIndex, displayIndex) => {
                      const step = steps[stepIndex];
                      const Icon = step.icon;
                      const isClumpy = animationPhase === 'clumpy' || animationPhase === 'shrinking';
                      
                      return (
                        <motion.div
                          key={`${stepIndex}-${displayIndex}`}
                          initial={{ opacity: 0.8 }}
                          animate={{ 
                            opacity: isClumpy ? (displayIndex === 0 ? 1 : 0.85 - (displayIndex * 0.15)) : 1,
                            y: isClumpy ? displayIndex * 8 : displayIndex * -120,
                            x: 0,
                            rotate: 0,
                            scale: isClumpy ? 1 - (displayIndex * 0.04) : 1,
                            zIndex: isClumpy ? steps.length - displayIndex : displayIndex
                          }}
                          transition={{ 
                            duration: 0.8,
                            type: "spring",
                            stiffness: 80
                          }}
                          className="absolute bg-white rounded-xl p-4 shadow-lg"
                          style={{ 
                            backgroundColor: COLORS.white,
                            border: `1px solid #E5E7EB`,
                            width: '320px',
                            left: '-160px',
                            pointerEvents: isClumpy && displayIndex > 0 ? 'none' : 'auto'
                          }}
                        >
                          <div className="flex items-start space-x-3">
                            <div 
                              className="p-2 rounded-lg flex-shrink-0"
                              style={{ backgroundColor: `${step.color}15` }}
                            >
                              <Icon 
                                className="w-5 h-5" 
                                style={{ color: step.color }} 
                              />
                            </div>
                            <div className="flex-1">
                              <h4 
                                className="font-bold text-base mb-1"
                                style={{ color: COLORS.black, fontFamily: 'Inter, sans-serif' }}
                              >
                                {step.title}
                              </h4>
                              <p 
                                className="text-sm leading-relaxed"
                                style={{ color: COLORS.darkGray, fontFamily: 'Lato, sans-serif' }}
                              >
                                {step.description.replace('\n', ' ')}
                              </p>
                            </div>
                          </div>

                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Flip Card Stack Component
const FlipCardStack = () => {
  const cards = [
    {
      icon: User,
      title: "For Individuals",
      description: "• Secure personal documents\n• Biometric vault protection\n• Prevent unauthorized access"
    },
    {
      icon: Briefcase,
      title: "For Freelancers",
      description: "• Store client contracts & invoices\n• Organized workspace\n• Secure client portals"
    },
    {
      icon: Users,
      title: "For Admin Teams",
      description: "• Manage company documents\n• Robust admin controls\n• Team permission management"
    }
  ];

  return (
    <div className="w-full px-6">
      <div className="grid grid-cols-1 gap-6 max-w-md mx-auto">
        {cards.map((card, index) => {
          const Icon = card.icon;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-lg border flex flex-col items-center text-center"
              style={{backgroundColor: COLORS.white, borderColor: COLORS.mediumGray + '40', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}
            >
              <Icon className="w-12 h-12 mb-4" style={{color: COLORS.primary}} />
              <h3 className="text-lg font-bold mb-3" style={{color: COLORS.black, fontFamily: 'Inter, sans-serif', fontWeight: 700}}>{card.title}</h3>
              <div className="leading-relaxed text-sm whitespace-pre-line" style={{color: COLORS.mediumGray, fontFamily: 'Lato, sans-serif'}}>
                {card.description}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

// HERO SLIDE COMPONENT (Enhanced with Innovative Animations)
const HeroCarousel = ({ isAuthenticated, handleDashboardNavigation, navigate, scrollToSection }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const slides = [
    {
      title: "Your Digital",
      highlight: "Fortress",
      description:
        "SecureVault protects your most important files with next-generation encryption, powered by AI and cloud security.",
      image: "/videos/Image1.png",
      alt: "Cyber fortress and digital protection",
      gradient: "from-gray-50 via-gray-100 to-blue-50",
      accentColor: "from-indigo-800 via-purple-800 to-gray-900"
    },
    {
      title: "Bank-Grade",
      highlight: "Encryption",
      description:
        "We use cutting-edge AES-256 encryption to keep your digital identity locked and protected at all times.",
      image: "/videos/Image2.png",
      alt: "Encryption and cyber lock",
      gradient: "from-gray-50 via-gray-100 to-gray-200",
      accentColor: "from-indigo-800 via-purple-800 to-gray-900"
    },
    {
      title: "Access",
      highlight: "Anywhere",
      description:
        "Access your documents securely from any device. Sync instantly with cloud backups and smart categorization.",
      image: "/videos/Image3.png",
      alt: "Access documents globally",
      gradient: "from-blue-50 via-indigo-50 to-purple-50",
      accentColor: "from-indigo-800 via-purple-800 to-gray-900"
    },
    { 
      title: "Smart",
      highlight: "Organization",
      description: "Effortless organization, instant access. AI-powered search puts every document at your fingertips.", 
      image: "/videos/Image4.png",
      alt: "Document organization and filing",
      gradient: "from-slate-50 via-slate-100 to-gray-100",
      accentColor: "from-indigo-800 via-purple-800 to-gray-900"
    }
  ];

  // Auto-play
  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isAutoPlay, slides.length]);

  // Mouse tracking for parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ marginTop: 0, paddingTop: 0 }}>
      {/* Enhanced Dynamic Background */}
      <motion.div 
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at top left, #3b82f6 10%, #1e3a8a 90%)',
            'linear-gradient(135deg, #1E3C72 0%, #2A5298 100%)',
            'radial-gradient(circle at bottom right, #2563eb 10%, #1e40af 90%)'
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
      >
        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.5, 1]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>
        
        {/* Parallax Background Elements */}
        <motion.div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(255,255,255,0.1) 0%, transparent 50%)`
          }}
        />
        
        {/* Animated Gradient Overlay */}
        <motion.div 
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 40% 40%, rgba(119, 255, 198, 0.3) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        />
      </motion.div>

      {/* Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center min-h-screen">
          
          {/* Text Content - Better Centered */}
          <motion.div
            key={`text-${currentSlide}`}
            initial={{ opacity: 0, x: -80, rotateY: -15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            exit={{ opacity: 0, x: -80, rotateY: -15 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-6 text-left lg:pl-8"
          >
            {/* Animated Title */}
            <motion.div className="mb-8">
              <motion.h1 
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                className="text-4xl lg:text-6xl xl:text-7xl font-black leading-tight mb-4" 
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                <motion.span 
                  className="drop-shadow-lg"
                  style={{ 
                    fontWeight: 800,
                    fontSize: '3rem',
                    color: 'white',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
                  }}
                >
                  {currentSlideData.title} {currentSlideData.highlight}
                </motion.span>
              </motion.h1>
            </motion.div>
            
            {/* Enhanced Description */}
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-xl lg:text-2xl leading-relaxed mb-10 font-medium max-w-2xl"
              style={{ 
                color: '#E0E7FF', 
                fontFamily: 'Inter, sans-serif', 
                fontWeight: 600, 
                lineHeight: 1.6, 
                fontSize: '1.2rem',
                maxWidth: '550px',
                textShadow: '1px 1px 3px rgba(0,0,0,0.6)'
              }}
            >
              {currentSlideData.description}
            </motion.p>

            {/* Enhanced Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 lg:gap-6"
            >
              {isAuthenticated ? (
                <motion.button
                  onClick={handleDashboardNavigation}
                  className="group relative bg-white text-gray-900 font-bold py-4 px-8 lg:py-5 lg:px-10 rounded-2xl transition-all duration-300 shadow-2xl overflow-hidden"
                  style={{fontFamily: 'Inter, sans-serif', fontSize: '1.1rem'}}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10 flex items-center justify-center">
                    Go to Dashboard <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              ) : (
                <>
                  <motion.button
                    onClick={() => navigate("/register")}
                    className="group relative bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 lg:py-5 lg:px-10 rounded-2xl transition-all duration-300 shadow-2xl overflow-hidden"
                    style={{fontFamily: 'Inter, sans-serif', fontSize: '1.1rem'}}
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      Start Protecting My Files <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-100"
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                  <motion.button
                    onClick={() => scrollToSection("features")}
                    className="font-bold py-4 px-8 lg:py-5 lg:px-10 rounded-2xl border-2 border-blue-600 backdrop-blur-sm transition-all duration-300 text-blue-600 hover:bg-blue-50 hover:border-blue-700 hover:shadow-xl"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.1rem' }}
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Learn More
                  </motion.button>
                </>
              )}
            </motion.div>
          </motion.div>

          {/* Enhanced Image Cards - Larger and More Attractive */}
          <motion.div 
            initial={{ opacity: 0, x: 80, rotateY: 15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="lg:col-span-6 relative flex justify-center items-start pt-4 px-8 pl-16"
          >
            <div className="relative w-full max-w-lg mx-auto" style={{ marginBottom: '120px' }}>
              {/* Background Cards for Depth */}
              {slides.map((slide, index) => {
                const offset = index - currentSlide;
                const isActive = index === currentSlide;
                
                return (
                  <motion.div
                    key={index}
                    className="absolute inset-0"
                    animate={{
                      x: offset * 30 + 20,
                      y: offset * 20 - 80,
                      scale: isActive ? 1 : 0.85 - Math.abs(offset) * 0.1,
                      opacity: isActive ? 1 : 0.3 - Math.abs(offset) * 0.1,
                      zIndex: isActive ? 10 : 10 - Math.abs(offset),
                      rotateY: offset * 5,
                      rotateX: offset * 2
                    }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <motion.div
                      className="relative overflow-hidden rounded-3xl border-0"
                      style={{ 
                        boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                        borderRadius: '20px'
                      }}
                      whileHover={isActive ? { 
                        y: -10, 
                        rotateX: 5, 
                        rotateY: 5,
                        boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                      } : {}}
                      transition={{ duration: 0.3 }}
                      animate={{
                        y: [0, -10, 0]
                      }}
                    >
                      {/* Glowing Border Effect */}
                      <motion.div
                        className="absolute inset-0 rounded-3xl"
                        animate={isActive ? {
                          boxShadow: [
                            '0 0 20px rgba(59, 130, 246, 0.3)',
                            '0 0 40px rgba(59, 130, 246, 0.5)',
                            '0 0 20px rgba(59, 130, 246, 0.3)'
                          ]
                        } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      
                      {/* Direct Image as Card */}
                      <motion.img
                        src={slide.image}
                        alt={slide.alt}
                        className="w-full h-80 lg:h-96 object-cover rounded-3xl"
                        animate={isActive ? {
                          scale: [1, 1.05, 1]
                        } : {}}
                        transition={{ duration: 6, repeat: Infinity }}
                      />
                      
                      {/* Image Overlay with Title */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-3xl flex items-end justify-center p-6"
                        animate={isActive ? {
                          opacity: [0.8, 1, 0.8]
                        } : {}}
                        transition={{ duration: 4, repeat: Infinity }}
                      >
                        <motion.h3 
                          className="text-lg lg:text-xl font-bold text-white text-center"
                          animate={isActive ? {
                            scale: [1, 1.02, 1]
                          } : {}}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          {slide.title} <span className="text-cyan-300">{slide.highlight}</span>
                        </motion.h3>
                      </motion.div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="flex space-x-4">
          {slides.map((slide, index) => (
            <motion.button
              key={index}
              onClick={() => handleSlideChange(index)}
              className={`relative w-4 h-4 rounded-full transition-all duration-300 overflow-hidden ${
                currentSlide === index 
                  ? 'bg-gray-800 shadow-lg' 
                  : 'bg-gray-800/30 hover:bg-gray-800/50'
              }`}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
            >
              {currentSlide === index && (
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r ${slide.accentColor} rounded-full`}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Slide Counter */}
      <motion.div 
        className="absolute top-8 right-8 z-30 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <span className="text-gray-900 font-bold">
          {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </span>
      </motion.div>
    </section>
  );
};

// MAIN HOME PAGE COMPONENT
export default function Home() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const { isDarkMode } = useTheme();
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDashboardNavigation = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (user?.role === "ADMIN") navigate("/admin-dashboard");
    else navigate("/dashboard");
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const toggleVideoPlay = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setContactForm({ name: '', email: '', message: '' });
      alert('Message sent successfully!');
    }, 1000);
  };

  const handleContactChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  return (
    <div className={`min-h-screen flex flex-col font-inter transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`} style={{ margin: 0, padding: 0, width: '100vw', overflowX: 'hidden' }}>
      <Navbar />

      {/* HERO SLIDE SECTION */}
      <div className="hero" style={{ minHeight: '100vh' }}>
        <HeroCarousel
          isAuthenticated={isAuthenticated}
          handleDashboardNavigation={handleDashboardNavigation}
          navigate={navigate}
          scrollToSection={scrollToSection}
        />
      </div>
      
      {/* UNIFIED FEATURES SECTION */}
      <div id="features">
        <UnifiedFeaturesSection isDarkMode={isDarkMode} />
      </div>
      
      {/* VIDEO SHOWCASE SECTION - Side by Side Layout */}
      <section className={`relative py-24 overflow-hidden`} style={{ background: isDarkMode ? 'linear-gradient(135deg, #1f2937, #374151)' : 'linear-gradient(135deg, #f8fafc, #e0e7ff)' }}>
        {/* Blurred Background Glow */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400 rounded-full" style={{ filter: 'blur(60px)' }} />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400 rounded-full" style={{ filter: 'blur(60px)' }} />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            
            {/* Left Side - Video */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 relative"
            >
              <motion.div 
                className="relative rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{ 
                  transform: 'perspective(1000px) rotateY(5deg)',
                  scale: 1.02
                }}
                transition={{ duration: 0.6 }}
              >
                {/* Video Background Glow */}
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl opacity-20" style={{ filter: 'blur(20px)' }} />
                
                <video
                  ref={videoRef}
                  autoPlay
                  loop
                  playsInline
                  className="w-full rounded-3xl transition-all duration-600"
                  style={{ 
                    filter: 'brightness(0.95) saturate(1.1)',
                    aspectRatio: '16/9'
                  }}
                  poster="/videos/DemoImage.png"
                >
                  <source src="/videos/DemoVideo.mp4" type="video/mp4" />
                </video>
                
                {/* Video Controls */}
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <motion.button
                    onClick={toggleVideoPlay}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-black/50 backdrop-blur-sm text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  >
                    {isVideoPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </motion.button>
                  <motion.button
                    onClick={toggleMute}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-black/50 backdrop-blur-sm text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  >
                    <Volume2 className={`w-5 h-5 ${isMuted ? 'opacity-50' : ''}`} />
                  </motion.button>
                </div>
                
                {/* Video Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
              </motion.div>
            </motion.div>
            
            {/* Right Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex-1 text-left lg:pl-8"
            >
              <motion.h2 
                className="text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 800,
                  background: 'linear-gradient(90deg, #indigo-800, #purple-800, #gray-900)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Experience <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">SecureVault</span> Live
              </motion.h2>
              
              <motion.p 
                className="text-lg leading-relaxed mb-8 text-slate-700"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Experience how our platform transforms document security with
                <strong className="text-blue-600"> military-grade encryption</strong> and seamless user experience.
              </motion.p>
              

              
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-slate-600">
                  <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm font-medium">Bank-grade AES-256 encryption</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm font-medium">Multi-device synchronization</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm font-medium">24/7 customer support</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Animated Wave Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <motion.svg
            className="relative block w-full h-20"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            animate={{
              transform: ['translateX(0px)', 'translateX(-100px)', 'translateX(0px)']
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              fill="#ffffff"
              opacity="0.25"
            />
            <path
              d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
              fill="#ffffff"
              opacity="0.5"
            />
            <path
              d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
              fill="#ffffff"
            />
          </motion.svg>
        </div>
      </section>
      
      {/* FEATURE CARDS SECTION */}
      <EnhancedFeatureCards isDarkMode={isDarkMode} />

      {/* Wave Animation Above Contact */}
      <div className="relative overflow-hidden">
        <motion.svg
          className="relative block w-full h-20"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          style={{ transform: 'rotate(180deg)' }}
          animate={{
            transform: ['rotate(180deg) translateX(0px)', 'rotate(180deg) translateX(-100px)', 'rotate(180deg) translateX(0px)']
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="#f8fafc"
            opacity="0.25"
          />
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            fill="#e0e7ff"
            opacity="0.5"
          />
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            fill="#dbeafe"
          />
        </motion.svg>
      </div>
      
      <section id="contact" className="py-24 px-0 relative overflow-hidden" style={{background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)'}}>
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-4 text-white">
              Get in Touch
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Ready to secure your digital life? We're here to help you get started.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Side - Headquarters & Social Media */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* Headquarters */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-blue-400" />
                  Headquarters
                </h3>
                <div className="space-y-3 text-gray-300">
                  <p className="text-lg">Digital City, 40001</p>
                  <p className="text-lg">Tamil Nadu, India</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Globe className="w-4 h-4" />
                    View on Map
                  </motion.button>
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
                <h3 className="text-2xl font-bold text-white mb-6">Follow Us</h3>
                <div className="flex gap-4">
                  {[
                    { icon: Linkedin, color: 'hover:text-blue-500', bg: 'hover:bg-blue-500/10' },
                    { icon: Twitter, color: 'hover:text-sky-400', bg: 'hover:bg-sky-400/10' },
                    { icon: Instagram, color: 'hover:text-pink-500', bg: 'hover:bg-pink-500/10' },
                    { icon: Facebook, color: 'hover:text-blue-600', bg: 'hover:bg-blue-600/10' }
                  ].map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(59,130,246,0.6)' }}
                        whileTap={{ scale: 0.95 }}
                        className={`p-3 rounded-full bg-slate-700 text-gray-300 transition-all duration-300 ${social.color} ${social.bg}`}
                      >
                        <Icon className="w-6 h-6" />
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Right Side - Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Contact Details</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-blue-400" />
                  <div>
                    <p className="text-white font-semibold text-lg">Customer Support</p>
                    <p className="text-gray-300 text-lg">+91 63821 89645</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-green-400" />
                  <div>
                    <p className="text-white font-semibold text-lg">Toll Free</p>
                    <p className="text-gray-300 text-lg">1800-123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-6 h-6 text-purple-400" />
                  <div>
                    <p className="text-white font-semibold text-lg">Email Support</p>
                    <p className="text-gray-300 text-lg">support@securevault.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Clock className="w-6 h-6 text-orange-400" />
                  <div>
                    <p className="text-white font-semibold text-lg">Business Hours</p>
                    <p className="text-gray-300 text-lg">Mon–Sat, 9 AM – 8 PM IST</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Trust Elements */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 flex justify-center items-center gap-8 text-gray-500"
          >
            <div className="flex items-center gap-2">
              <ShieldIcon className="w-5 h-5" />
              <span className="text-sm">SSL Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm">ISO Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              <span className="text-sm">GDPR Compliant</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 px-0" style={{backgroundColor: COLORS.darkBg}}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Logo & Copyright */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <LockKeyhole className="w-7 h-7" style={{color: COLORS.primary}} />
                <span className="text-xl font-bold text-white">
                  SecureVault
                </span>
              </div>
              <p className="text-sm text-gray-400 mb-6">
                Your Digital Fortress for Personal Documents.
              </p>
              <p className="text-sm text-gray-400">
                © {new Date().getFullYear()} SecureVault. All rights reserved.
              </p>
            </div>

            {/* Product Links */}
            <div>
              <motion.h4 
                className="font-semibold text-white mb-4 relative group cursor-pointer"
                whileHover={{ color: '#3b82f6' }}
              >
                Product
                <motion.div 
                  className="absolute bottom-0 left-0 h-0.5 bg-blue-500 w-0 group-hover:w-full transition-all duration-300"
                />
              </motion.h4>
              <ul className="space-y-2">
                {[
                  { label: 'Features', action: () => scrollToSection('features') },
                  { label: 'How It Works', action: () => scrollToSection('functionality') },
                  { label: 'Security', action: () => scrollToSection('security') },
                  { label: 'Pricing', action: () => {} },
                  { label: 'API Docs', action: () => {} }
                ].map((item, index) => (
                  <li key={index}>
                    <motion.button
                      onClick={item.action}
                      whileHover={{ color: '#3b82f6', x: 5 }}
                      className="text-gray-400 hover:text-blue-400 transition-all duration-300 text-left"
                    >
                      {item.label}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <motion.h4 
                className="font-semibold text-white mb-4 relative group cursor-pointer"
                whileHover={{ color: '#3b82f6' }}
              >
                Company
                <motion.div 
                  className="absolute bottom-0 left-0 h-0.5 bg-blue-500 w-0 group-hover:w-full transition-all duration-300"
                />
              </motion.h4>
              <ul className="space-y-2">
                {[
                  { label: 'About Us', action: () => scrollToSection('hero') },
                  { label: 'Careers', action: () => {} },
                  { label: 'Blog', action: () => {} },
                  { label: 'Contact', action: () => scrollToSection('contact') }
                ].map((item, index) => (
                  <li key={index}>
                    <motion.button
                      onClick={item.action}
                      whileHover={{ color: '#3b82f6', x: 5 }}
                      className="text-gray-400 hover:text-blue-400 transition-all duration-300 text-left"
                    >
                      {item.label}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <motion.h4 
                className="font-semibold text-white mb-4 relative group cursor-pointer"
                whileHover={{ color: '#3b82f6' }}
              >
                Legal
                <motion.div 
                  className="absolute bottom-0 left-0 h-0.5 bg-blue-500 w-0 group-hover:w-full transition-all duration-300"
                />
              </motion.h4>
              <ul className="space-y-2">
                {[
                  { label: 'Privacy Policy', action: () => {} },
                  { label: 'Terms of Service', action: () => {} },
                  { label: 'Cookie Policy', action: () => {} }
                ].map((item, index) => (
                  <li key={index}>
                    <motion.button
                      onClick={item.action}
                      whileHover={{ color: '#3b82f6', x: 5 }}
                      className="text-gray-400 hover:text-blue-400 transition-all duration-300 text-left"
                    >
                      {item.label}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <motion.h4 
                className="font-semibold text-white mb-4 relative group cursor-pointer"
                whileHover={{ color: '#3b82f6' }}
              >
                Resources
                <motion.div 
                  className="absolute bottom-0 left-0 h-0.5 bg-blue-500 w-0 group-hover:w-full transition-all duration-300"
                />
              </motion.h4>
              <ul className="space-y-2">
                {[
                  { label: 'FAQs', action: () => {} },
                  { label: 'Developer Portal', action: () => {} },
                  { label: 'Help Center', action: () => {} }
                ].map((item, index) => (
                  <li key={index}>
                    <motion.button
                      onClick={item.action}
                      whileHover={{ color: '#3b82f6', x: 5 }}
                      className="text-gray-400 hover:text-blue-400 transition-all duration-300 text-left"
                    >
                      {item.label}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}