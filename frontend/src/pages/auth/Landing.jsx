import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Building2, FileText, Bell, Home, LogIn, UserPlus, Shield, Clock, 
  CheckCircle, ArrowRight, Users, Zap, Wifi, Smartphone, CreditCard, Cloud 
} from 'lucide-react';

const Landing = () => {
  // Replace this with the local path to the image you saved
  const heroImageUrl = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000"; 

  const features = [
    {
      icon: Bell,
      title: 'Announcements',
      description: 'Stay updated with society news and important updates',
      color: 'from-emerald-400 to-teal-500',
    },
    {
      icon: FileText,
      title: 'Digital Bills',
      description: 'View and download your monthly maintenance bills',
      color: 'from-green-400 to-emerald-500',
    },
    {
      icon: Home,
      title: 'Property Details',
      description: 'Access your property information anytime',
      color: 'from-teal-400 to-cyan-500',
    },
  ];

  const stats = [
    { number: '500+', label: 'Active Residents' },
    { number: '99.9%', label: 'Uptime' },
    { number: '24/7', label: 'Support' },
    { number: '100%', label: 'Secure' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-gradient-to-r from-gray-900 via-black to-gray-900 border-b border-emerald-500/30 sticky top-0 z-50 shadow-2xl"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative p-3 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-xl">
                <Building2 className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight text-white">Housing Society Portal</h1>
                <p className="text-sm text-emerald-400 font-semibold">Resident Management System</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login">
                <motion.button whileHover={{ scale: 1.05 }} className="px-6 py-2 text-white font-bold hover:text-emerald-400">
                  Sign In
                </motion.button>
              </Link>
              <Link to="/register">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  className="px-6 py-3 bg-emerald-500 text-white rounded-xl font-bold shadow-lg shadow-emerald-500/30"
                >
                  Register Now
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section - Redesigned per your prompt */}
      <section className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 py-24 lg:py-32 overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98110_1px,transparent_1px),linear-gradient(to_bottom,#10b98110_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h1 className="text-5xl md:text-7xl font-black leading-tight text-white">
                Your Home, <br />
                <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-green-400 bg-clip-text text-transparent">
                  Managed Better.
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
                Experience seamless society management with our all-in-one platform. Access bills, announcements, and smart services from anywhere, anytime.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <Link to="/register">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(16, 185, 129, 0.4)" }}
                    className="w-full sm:w-auto px-10 py-5 bg-emerald-500 text-white text-xl font-black rounded-2xl flex items-center justify-center gap-3"
                  >
                    Get Started Free <ArrowRight className="h-6 w-6" />
                  </motion.button>
                </Link>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-4 gap-6 pt-8 border-t border-white/10">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-black text-emerald-400">{stat.number}</div>
                    <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: The Illustration Element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative lg:block hidden"
            >
              {/* Semi-Circle Container */}
              <div className="relative w-full aspect-square bg-gradient-to-br from-emerald-500/10 to-transparent rounded-l-[500px] border-l border-white/10 flex items-center justify-end overflow-visible">
                
                {/* Floating Tech Icons Layer */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }} 
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-10 left-20 z-20 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl"
                >
                  <Wifi className="text-emerald-400 h-8 w-8" />
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 20, 0] }} 
                  transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-20 left-10 z-20 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl"
                >
                  <CreditCard className="text-teal-400 h-8 w-8" />
                </motion.div>

                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }} 
                  transition={{ duration: 6, repeat: Infinity }}
                  className="absolute top-1/2 -left-10 z-20 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
                >
                  <Smartphone className="text-cyan-400 h-10 w-10" />
                </motion.div>

                {/* The Illustration Image */}
                <div className="w-[110%] h-auto translate-x-10">
                  <img 
                    src={heroImageUrl} 
                    alt="Society Management Illustration" 
                    className="w-full h-auto drop-shadow-[0_35px_35px_rgba(16,185,129,0.2)] rounded-3xl"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
{/* Features Section - Pure Professional 3D Look */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            
            {/* Header Block */}
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-1.5 bg-emerald-950 rounded-full mb-6 border border-emerald-800/20 shadow-sm">
                <span className="text-emerald-400 font-bold text-xs uppercase tracking-[0.2em]">Platform Capabilities</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 tracking-tighter">
                Everything You Need
              </h2>
              <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">
                A specialized suite of tools designed for the modern resident.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-10" style={{ perspective: '1200px' }}>
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ 
                      y: -15,
                      rotateY: -10,
                      rotateX: 5,
                      scale: 1.03 
                    }}
                    className="group relative p-[1px] bg-emerald-900/20 rounded-[2.5rem] transition-all duration-500 hover:shadow-[0_40px_80px_-15px_rgba(6,78,59,0.35)]"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Main Content Card (Deep Emerald Night) */}
                    <div className="relative h-full bg-gradient-to-br from-[#064e3b] via-[#022c22] to-[#011a14] rounded-[2.4rem] p-10 z-10 flex flex-col items-start overflow-hidden border border-white/10">
                      
                      {/* Subtle Internal Glow - Interactive on hover */}
                      <div className="absolute -top-20 -left-20 w-64 h-64 bg-emerald-400/5 blur-[80px] group-hover:bg-emerald-400/15 transition-all duration-500" />

                      {/* Icon Container */}
                      <div className={`relative p-5 rounded-2xl bg-gradient-to-br ${feature.color} mb-8 shadow-2xl group-hover:scale-110 group-hover:shadow-emerald-500/20 transition-all duration-500`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>

                      {/* Text Content */}
                      <h3 className="text-2xl font-black text-white mb-4 tracking-tight group-hover:text-emerald-400 transition-colors duration-300">
                        {feature.title}
                      </h3>
                      
                      <p className="text-emerald-100/60 text-lg leading-relaxed font-medium mb-10">
                        {feature.description}
                      </p>

                      {/* Hover Point Indicator */}
                      <div className="mt-auto flex items-center justify-between w-full">
                        <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-4 transition-all duration-500">
                           <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                           <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Authorized</span>
                        </div>
                        <div className="p-2 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-all duration-500">
                          <ArrowRight className="h-5 w-5 text-emerald-400" />
                        </div>
                      </div>
                    </div>

                    {/* Subtle Material Texture (Barely visible for premium feel) */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gray-950 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="max-w-4xl mx-auto space-y-10">
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Ready to Transform Your <br /> Society Management?
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/register">
                <button className="px-12 py-5 bg-emerald-500 text-white text-xl font-black rounded-2xl shadow-2xl shadow-emerald-500/40 hover:scale-105 transition-transform">
                  Start Free Today
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-emerald-500/30 py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 rounded-xl bg-emerald-500">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-lg font-black text-white uppercase tracking-tight">SocietyPortal</p>
              <p className="text-xs text-emerald-400 font-bold">Resident Management System</p>
            </div>
          </div>
          <p className="text-sm text-gray-500 font-medium">© 2025 Housing Society Portal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;