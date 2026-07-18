import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Sun, Wind, Droplets, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SustainabilityDashboard() {
  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-green flex items-center justify-center">
            <Leaf className="w-5 h-5 text-[#22543D]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Sustainability</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Eco-Metrics</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col gap-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Solar Output', value: '450 kW', icon: Sun, color: 'clay-yellow', highlight: '#744210' },
            { label: 'Wind Yield', value: '120 kW', icon: Wind, color: 'clay-blue', highlight: '#2A4365' },
            { label: 'Water Recycled', value: '85%', icon: Droplets, color: 'clay-green', highlight: '#22543D' },
          ].map((metric, i) => (
             <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="clay-card p-6 flex items-center gap-6">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center ${metric.color}`}>
                  <metric.icon className="w-8 h-8" style={{ color: metric.highlight }} />
                </div>
                <div>
                  <h3 className="text-3xl font-display font-black tracking-tighter text-[#2D3748]">{metric.value}</h3>
                  <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">{metric.label}</p>
                </div>
             </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex-1 clay-card p-6 md:p-8 flex flex-col items-center justify-center min-h-[400px]">
           <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
             <div className="absolute inset-0 rounded-full border-[20px] border-[#CBD5E0] shadow-inner"></div>
             <motion.div 
               initial={{ rotate: -90, strokeDasharray: "0, 1000" }} 
               animate={{ rotate: -90, strokeDasharray: "750, 1000" }} 
               transition={{ duration: 2, ease: "easeOut" }}
               className="absolute inset-0 rounded-full border-[20px] border-[#9AE6B4]" 
             ></motion.div>
             <div className="text-center z-10 bg-white/60 backdrop-blur-sm p-8 rounded-full shadow-sm">
               <h2 className="text-6xl font-display font-black text-[#22543D]">98</h2>
               <p className="text-sm font-bold text-[#4A5568] uppercase tracking-widest mt-2">Carbon Score</p>
             </div>
           </div>
        </motion.div>
      </div>
    </div>
  );
}
