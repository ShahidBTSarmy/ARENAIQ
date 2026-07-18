import React from 'react';
import { motion } from 'motion/react';
import { Car, Train, Navigation, Bus, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TransportHub() {
  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-blue flex items-center justify-center">
            <Car className="w-5 h-5 text-[#2A4365]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Transport Hub</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Mobility Network</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col gap-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="clay-card p-6 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-full clay-purple flex items-center justify-center mb-4">
              <Bus className="w-6 h-6 text-[#44337A]" />
            </div>
            <div className="text-4xl font-black text-[#2D3748] mb-1">12 Min</div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#718096]">Shuttle Loop Time</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="clay-card p-6 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-full clay-blue flex items-center justify-center mb-4">
              <Car className="w-6 h-6 text-[#2A4365]" />
            </div>
            <div className="text-4xl font-black text-[#2D3748] mb-1">85%</div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#718096]">Parking Capacity</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="clay-card p-6 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-full clay-green flex items-center justify-center mb-4">
              <Train className="w-6 h-6 text-[#22543D]" />
            </div>
            <div className="text-4xl font-black text-[#2D3748] mb-1">On Time</div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#718096]">Metro Status</div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="flex-1 clay-card p-6 md:p-8 flex flex-col">
           <h3 className="font-display font-black text-xl text-[#2D3748] mb-6 flex items-center gap-2">
             <Navigation className="w-6 h-6 text-[#7F9CF5]" /> Live Network Map
           </h3>
           <div className="flex-1 bg-white/30 rounded-3xl border-4 border-white/50 relative overflow-hidden flex items-center justify-center shadow-inner min-h-[300px]">
              <div className="text-center p-6 max-w-sm bg-white/50 backdrop-blur-md rounded-3xl shadow-sm">
                <p className="font-bold text-[#4A5568]">All automated transport units are currently operating at peak efficiency.</p>
                <div className="mt-4 flex justify-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#38A169] animate-pulse"></span>
                  <span className="w-3 h-3 rounded-full bg-[#38A169] animate-pulse delay-75"></span>
                  <span className="w-3 h-3 rounded-full bg-[#38A169] animate-pulse delay-150"></span>
                </div>
              </div>
           </div>
        </motion.div>
      </div>
    </div>
  );
}
