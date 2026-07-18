import React from 'react';
import { motion } from 'motion/react';
import { Activity, Ear, Eye, ArrowLeft, Users, Volume2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AccessibilityCenter() {
  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-yellow flex items-center justify-center">
            <Activity className="w-5 h-5 text-[#744210]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Accessibility</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Inclusive Operations</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col gap-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           <motion.div className="clay-card p-6 flex flex-col items-center justify-center text-center">
             <div className="w-12 h-12 rounded-full clay-blue flex items-center justify-center mb-4">
               <Eye className="w-6 h-6" />
             </div>
             <div className="text-3xl font-black text-[#2D3748] mb-1">24</div>
             <div className="text-xs font-bold uppercase tracking-widest text-[#718096]">Visually Impaired</div>
           </motion.div>
           <motion.div className="clay-card p-6 flex flex-col items-center justify-center text-center">
             <div className="w-12 h-12 rounded-full clay-pink flex items-center justify-center mb-4">
               <Ear className="w-6 h-6" />
             </div>
             <div className="text-3xl font-black text-[#2D3748] mb-1">15</div>
             <div className="text-xs font-bold uppercase tracking-widest text-[#718096]">Hearing Impaired</div>
           </motion.div>
           <motion.div className="clay-card p-6 flex flex-col items-center justify-center text-center">
             <div className="w-12 h-12 rounded-full clay-green flex items-center justify-center mb-4">
               <Users className="w-6 h-6" />
             </div>
             <div className="text-3xl font-black text-[#2D3748] mb-1">45</div>
             <div className="text-xs font-bold uppercase tracking-widest text-[#718096]">Mobility Needs</div>
           </motion.div>
           <motion.div className="clay-card p-6 flex flex-col items-center justify-center text-center">
             <div className="w-12 h-12 rounded-full clay-yellow flex items-center justify-center mb-4">
               <Volume2 className="w-6 h-6" />
             </div>
             <div className="text-3xl font-black text-[#2D3748] mb-1">Active</div>
             <div className="text-xs font-bold uppercase tracking-widest text-[#718096]">Sensory Rooms</div>
           </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex-1 clay-card p-6 md:p-8 flex items-center justify-center min-h-[300px]">
           <div className="text-center max-w-lg">
             <h2 className="text-3xl font-display font-black text-[#2D3748] mb-4">Accessibility Dispatch</h2>
             <p className="text-[#718096] font-bold mb-8">Live monitoring of all accessible routes and active assistance requests. The system is automatically routing 3 wheelchairs to Gate A.</p>
             <button className="clay-btn mx-auto text-sm">View Dispatch Map</button>
           </div>
        </motion.div>
      </div>
    </div>
  );
}
