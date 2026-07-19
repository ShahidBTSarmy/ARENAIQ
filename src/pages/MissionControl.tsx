import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Shield, Cpu, Activity, ArrowLeft, Power, Lock, Unlock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MissionControl() {
  const [switches, setSwitches] = useState([false, false, false]);

  const toggleSwitch = (index: number) => {
    const newSwitches = [...switches];
    newSwitches[index] = !newSwitches[index];
    setSwitches(newSwitches);
  };

  const allReady = switches.every(s => s === true);

  return (
    <div className={`h-full font-sans flex flex-col overflow-hidden relative transition-colors duration-1000 ${allReady ? 'bg-[#310A14] text-[#FC8181]' : 'bg-[#E0E5EC] text-[#2D3748]'}`}>
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568] bg-white/20">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${allReady ? 'bg-[#E53E3E] text-white shadow-[0_0_15px_red]' : 'clay-purple'}`}>
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight">Mission Control</h1>
            <p className={`text-xs font-bold uppercase tracking-widest ${allReady ? 'text-[#E53E3E]' : 'text-[#718096]'}`}>Override Sequence</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col items-center justify-center gap-12">
        
        <div className="flex gap-6 md:gap-12">
          {['Auth Link', 'Firewall Bypass', 'Target Lock'].map((label, i) => (
            <div key={i} className="flex flex-col items-center gap-4">
              <button 
                onClick={() => toggleSwitch(i)}
                className={`w-16 h-32 rounded-full p-2 transition-all flex flex-col ${switches[i] ? (allReady ? 'bg-[#E53E3E] justify-start shadow-[0_0_20px_red]' : 'clay-green justify-start') : (allReady ? 'bg-[#4A0000] justify-end' : 'clay-card justify-end')}`}
              >
                <motion.div layout className={`w-12 h-12 rounded-full flex items-center justify-center ${switches[i] ? 'bg-white text-[#22543D]' : 'bg-[#A0AEC0] text-white'}`}>
                  {switches[i] ? <Unlock className={`w-5 h-5 ${allReady ? 'text-[#E53E3E]' : ''}`} /> : <Lock className="w-5 h-5" />}
                </motion.div>
              </button>
              <span className={`text-xs font-bold uppercase tracking-widest text-center ${allReady ? 'text-[#FC8181]' : 'text-[#718096]'}`}>{label}</span>
            </div>
          ))}
        </div>

        <motion.div animate={{ scale: allReady ? [1, 1.05, 1] : 1 }} transition={{ repeat: Infinity, duration: 1 }} className="mt-8">
           <button 
             disabled={!allReady}
             className={`w-48 h-48 rounded-full flex flex-col items-center justify-center gap-2 transition-all ${
               allReady 
                 ? 'bg-gradient-to-br from-[#FC8181] to-[#C53030] shadow-[0_0_40px_#E53E3E,inset_0_0_20px_#FFF5F5] cursor-pointer' 
                 : 'clay-card opacity-50 cursor-not-allowed'
             }`}
           >
             <Power className={`w-16 h-16 ${allReady ? 'text-white' : 'text-[#A0AEC0]'}`} />
             <span className={`font-display font-black tracking-widest uppercase ${allReady ? 'text-white' : 'text-[#A0AEC0]'}`}>Execute</span>
           </button>
        </motion.div>

      </div>
    </div>
  );
}
