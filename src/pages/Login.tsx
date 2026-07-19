import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Users, Radio, UserCog, User, Briefcase, Mail, Key, ArrowRight, Loader2, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const roles = [
  { id: 'fan', name: 'Fan', icon: <User className="w-5 h-5" />, color: 'clay-blue' },
  { id: 'volunteer', name: 'Volunteer', icon: <Users className="w-5 h-5" />, color: 'clay-green' },
  { id: 'security', name: 'Security', icon: <Shield className="w-5 h-5" />, color: 'clay-pink' },
  { id: 'operator', name: 'Operator', icon: <Radio className="w-5 h-5" />, color: 'clay-yellow' },
  { id: 'manager', name: 'Manager', icon: <Briefcase className="w-5 h-5" />, color: 'clay-purple' },
  { id: 'admin', name: 'Admin', icon: <UserCog className="w-5 h-5" />, color: 'clay-blue' },
];

export default function Login() {
  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const [isLoading, setIsLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#E0E5EC] flex items-center justify-center p-6">
      {/* Animated Glowing Particles Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
         {Array.from({ length: 40 }).map((_, i) => (
           <motion.div
             key={i}
             className="absolute w-2 h-2 rounded-full bg-clay-accent shadow-[0_0_10px_rgba(127,156,245,0.8),0_0_20px_rgba(127,156,245,0.8)]"
             initial={{
               x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
               y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
               opacity: Math.random() * 0.5 + 0.3,
               scale: Math.random() * 0.5 + 0.5,
             }}
             animate={{
               x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
               y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
               opacity: [0.3, 1, 0.3],
               scale: [1, 1.5, 1],
             }}
             transition={{
               duration: Math.random() * 20 + 10,
               repeat: Infinity,
               ease: 'linear',
             }}
           />
         ))}
         {/* Large glowing orbs */}
         <motion.div
           animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
           transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
           className="absolute top-[20%] left-[10%] w-96 h-96 bg-[#7F9CF5] rounded-full mix-blend-multiply filter blur-[128px] opacity-40"
         />
         <motion.div
           animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
           transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
           className="absolute bottom-[10%] right-[10%] w-[30rem] h-[30rem] bg-[#FBB6CE] rounded-full mix-blend-multiply filter blur-[128px] opacity-30"
         />
      </div>

      <Link to="/" className="absolute top-8 left-8 z-20 text-[#4A5568] hover:text-clay-accent transition-colors flex items-center gap-2 font-bold tracking-widest uppercase text-sm">
        <ArrowLeft className="w-4 h-4" /> Back to OS
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-5xl relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
      >
        {/* Left Side: Role Selector */}
        <div className="flex flex-col justify-center">
           <motion.div
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.2 }}
           >
             <h1 className="text-4xl md:text-5xl font-display font-black text-[#2D3748] uppercase tracking-tighter mb-4">
               Access <span className="text-clay-accent">Portal</span>
             </h1>
             <p className="text-[#4A5568] font-bold mb-8">Select your clearance level to authenticate.</p>
           </motion.div>

           <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
             {roles.map((role, i) => (
               <motion.button
                 key={role.id}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.3 + (i * 0.05) }}
                 onClick={() => setSelectedRole(role)}
                 className={`p-4 flex flex-col items-center justify-center gap-3 transition-all duration-300 ${
                   selectedRole.id === role.id 
                    ? `clay-card !bg-white scale-105 shadow-[15px_15px_25px_#BEC3C9,-15px_-15px_25px_#FFFFFF,inset_2px_2px_5px_rgba(255,255,255,0.7),inset_-3px_-3px_7px_rgba(0,0,0,0.05)] text-clay-accent` 
                    : 'clay-card opacity-70 hover:opacity-100 hover:scale-105 text-[#4A5568]'
                 }`}
               >
                 <div className={`p-3 rounded-full ${selectedRole.id === role.id ? role.color : 'bg-transparent text-current'}`}>
                    {role.icon}
                 </div>
                 <span className="font-bold text-sm uppercase tracking-widest">{role.name}</span>
               </motion.button>
             ))}
           </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="flex flex-col justify-center">
           <AnimatePresence mode="wait">
             <motion.div
               key={showForgot ? 'forgot' : 'login'}
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               exit={{ opacity: 0, x: -20 }}
               transition={{ duration: 0.4 }}
               className="clay-card p-8 md:p-12 relative overflow-hidden"
             >
                {/* Form Header indicator */}
                <div className={`absolute top-0 left-0 w-full h-2 ${selectedRole.color}`}></div>

                {showForgot ? (
                  <div>
                    <h2 className="text-2xl font-display font-black text-[#2D3748] uppercase mb-2">Reset Password</h2>
                    <p className="text-[#4A5568] font-medium text-sm mb-8">Enter your email to receive recovery instructions.</p>
                    
                    <form onSubmit={handleLogin} className="space-y-6">
                      <div className="space-y-2">
                        <label htmlFor="reset-email" className="text-xs font-bold uppercase tracking-widest text-[#4A5568] pl-4">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A0AEC0]" />
                          <input 
                            id="reset-email"
                            type="email" 
                            required
                            className="w-full bg-[#E0E5EC] rounded-full py-4 pl-12 pr-4 text-[#2D3748] font-medium shadow-[inset_6px_6px_12px_#BEC3C9,inset_-6px_-6px_12px_#FFFFFF] focus:outline-none focus:ring-2 focus:ring-clay-accent transition-shadow"
                            placeholder="agent@arenaiq.com"
                          />
                        </div>
                      </div>

                      <button type="submit" disabled={isLoading} className="clay-btn w-full !bg-white text-clay-accent hover:!text-[#2D3748] mt-4">
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send Instructions'}
                      </button>
                    </form>

                    <button onClick={() => setShowForgot(false)} className="mt-8 text-sm font-bold text-[#4A5568] hover:text-clay-accent transition-colors w-full text-center uppercase tracking-widest">
                      Return to Login
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-4 mb-8">
                       <div className={`p-3 rounded-full ${selectedRole.color}`}>
                          {selectedRole.icon}
                       </div>
                       <div>
                         <h2 className="text-2xl font-display font-black text-[#2D3748] uppercase leading-none">{selectedRole.name} Login</h2>
                         <p className="text-[#4A5568] font-medium text-sm mt-1">Authentication required</p>
                       </div>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                      <div className="space-y-2">
                        <label htmlFor="login-email" className="text-xs font-bold uppercase tracking-widest text-[#4A5568] pl-4">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A0AEC0]" />
                          <input 
                            id="login-email"
                            type="email" 
                            required
                            className="w-full bg-[#E0E5EC] rounded-full py-4 pl-12 pr-4 text-[#2D3748] font-medium shadow-[inset_6px_6px_12px_#BEC3C9,inset_-6px_-6px_12px_#FFFFFF] focus:outline-none focus:ring-2 focus:ring-clay-accent transition-shadow"
                            placeholder="agent@arenaiq.com"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between px-4">
                          <label className="text-xs font-bold uppercase tracking-widest text-[#4A5568]">Password</label>
                          <button type="button" onClick={() => setShowForgot(true)} className="text-xs font-bold uppercase tracking-widest text-clay-accent hover:text-[#2D3748] transition-colors">
                            Forgot?
                          </button>
                        </div>
                        <div className="relative">
                          <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A0AEC0]" />
                          <input 
                            type="password" 
                            required
                            className="w-full bg-[#E0E5EC] rounded-full py-4 pl-12 pr-4 text-[#2D3748] font-medium shadow-[inset_6px_6px_12px_#BEC3C9,inset_-6px_-6px_12px_#FFFFFF] focus:outline-none focus:ring-2 focus:ring-clay-accent transition-shadow"
                            placeholder="••••••••"
                          />
                        </div>
                      </div>

                      <button type="submit" disabled={isLoading} className="clay-btn w-full !bg-white text-clay-accent hover:!text-[#2D3748] mt-4">
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                          <>Authenticate <ArrowRight className="w-5 h-5" /></>
                        )}
                      </button>
                    </form>

                    <div className="my-8 flex items-center gap-4">
                      <div className="flex-1 h-px bg-[#BEC3C9]/50"></div>
                      <span className="text-xs font-bold uppercase tracking-widest text-[#A0AEC0]">Or connect with</span>
                      <div className="flex-1 h-px bg-[#BEC3C9]/50"></div>
                    </div>

                    <button type="button" className="clay-btn w-full gap-3">
                      <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                      Google Workspace
                    </button>
                  </div>
                )}
             </motion.div>
           </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
