import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Shield, Cpu, Activity, ArrowLeft, Power } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MissionControl() {
  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-purple flex items-center justify-center">
            <Terminal className="w-5 h-5 text-[#44337A]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Mission Control</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Global Overview</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col gap-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="clay-card p-6 flex flex-col items-center justify-center text-center group cursor-pointer">
            <div className="w-16 h-16 rounded-full clay-green flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
              <Shield className="w-8 h-8 text-[#22543D]" />
            </div>
            <h3 className="text-xl font-display font-black text-[#2D3748]">System Secure</h3>
            <p className="text-xs font-bold text-[#718096] uppercase mt-2">All Firewalls Active</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="clay-card p-6 flex flex-col items-center justify-center text-center group cursor-pointer">
            <div className="w-16 h-16 rounded-full clay-blue flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
              <Cpu className="w-8 h-8 text-[#2A4365]" />
            </div>
            <h3 className="text-xl font-display font-black text-[#2D3748]">Core Stable</h3>
            <p className="text-xs font-bold text-[#718096] uppercase mt-2">Load at 24%</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="clay-card p-6 flex flex-col items-center justify-center text-center group cursor-pointer">
            <div className="w-16 h-16 rounded-full clay-yellow flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
              <Activity className="w-8 h-8 text-[#744210]" />
            </div>
            <h3 className="text-xl font-display font-black text-[#2D3748]">Subsystems Sync</h3>
            <p className="text-xs font-bold text-[#718096] uppercase mt-2">12/12 Online</p>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex-1 clay-card p-8 flex flex-col items-center justify-center min-h-[300px]">
           <button className="w-48 h-48 rounded-full clay-pink flex flex-col items-center justify-center gap-2 shadow-[10px_10px_20px_#D59BAF,-10px_-10px_20px_#FFD1ED] hover:scale-95 transition-all">
             <Power className="w-12 h-12 text-[#702459]" />
             <span className="font-display font-black text-[#702459] tracking-widest uppercase">Override</span>
           </button>
           <p className="mt-8 text-sm font-bold text-[#718096] text-center max-w-sm">
             Emergency override requires dual-factor authentication and executive clearance.
           </p>
        </motion.div>

      </div>
    </div>
  );
}
