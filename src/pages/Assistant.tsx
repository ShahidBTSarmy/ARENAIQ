import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, ArrowLeft, ArrowRight, BrainCircuit } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Assistant() {
  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-blue flex items-center justify-center">
            <BrainCircuit className="w-5 h-5 text-[#2A4365]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Intelligence Assistant</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Natural Language Query</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-hidden p-6 lg:p-10 flex flex-col max-w-4xl mx-auto w-full">
        
        <div className="flex-1 clay-card p-6 flex flex-col mb-6 overflow-hidden">
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 space-y-6 flex flex-col">
            
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-4 self-start max-w-[80%]">
               <div className="w-10 h-10 rounded-full clay-blue shrink-0 flex items-center justify-center mt-1">
                 <BrainCircuit className="w-5 h-5 text-[#2A4365]" />
               </div>
               <div className="clay-card px-5 py-4 rounded-tl-sm text-sm font-bold shadow-sm">
                 Welcome to the Arena OS Command Assistant. How can I help you optimize the venue today?
               </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex gap-4 self-end max-w-[80%] flex-row-reverse">
               <div className="w-10 h-10 rounded-full clay-purple shrink-0 flex items-center justify-center mt-1">
                 <span className="font-black text-xs text-[#44337A]">EA</span>
               </div>
               <div className="clay-card px-5 py-4 rounded-tr-sm text-sm font-bold shadow-sm bg-white/20">
                 Show me the crowd density projection for Sector 4 in the next hour.
               </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex gap-4 self-start max-w-[80%]">
               <div className="w-10 h-10 rounded-full clay-blue shrink-0 flex items-center justify-center mt-1">
                 <BrainCircuit className="w-5 h-5 text-[#2A4365]" />
               </div>
               <div className="clay-card px-5 py-4 rounded-tl-sm text-sm font-bold shadow-sm space-y-3">
                 <p>Sector 4 is projected to reach <strong>92% capacity (Critical)</strong> by 14:00.</p>
                 <div className="bg-white/40 p-3 rounded-2xl border border-white/50">
                    <p className="text-xs text-[#718096] uppercase tracking-widest mb-1">Recommended Action</p>
                    <p>Deploy 5 additional Volunteer Wayfinders and open Gate C overflow paths.</p>
                 </div>
                 <button className="clay-btn py-2 px-4 text-xs">Execute Action</button>
               </div>
            </motion.div>

          </div>
        </div>

        <div className="clay-card p-2 flex items-center">
          <input 
            type="text" 
            placeholder="Type your command..." 
            className="flex-1 bg-transparent border-none focus:outline-none px-6 py-4 font-bold text-[#2D3748] placeholder:text-[#A0AEC0]"
          />
          <button className="w-12 h-12 rounded-full clay-blue flex items-center justify-center shrink-0 hover:scale-95 transition-transform mr-1">
            <ArrowRight className="w-5 h-5 text-[#2A4365]" />
          </button>
        </div>

      </div>
    </div>
  );
}
