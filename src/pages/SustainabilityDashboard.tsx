import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, Sun, Wind, Droplets, ArrowLeft, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SustainabilityDashboard() {
  const [solar, setSolar] = useState(50);
  const [wind, setWind] = useState(30);
  const [grid, setGrid] = useState(20);

  // Calculate carbon score (higher renewables = higher score)
  const renewableRatio = (solar + wind) / (solar + wind + grid);
  const score = Math.round(renewableRatio * 100);

  const getScoreColor = () => {
    if (score > 80) return '#38A169';
    if (score > 50) return '#D69E2E';
    return '#E53E3E';
  };

  const getScoreBg = () => {
    if (score > 80) return 'rgba(56, 161, 105, 0.1)';
    if (score > 50) return 'rgba(214, 158, 46, 0.1)';
    return 'rgba(229, 62, 62, 0.1)';
  };

  return (
    <div className="h-full text-[#2D3748] font-sans flex flex-col overflow-hidden relative transition-colors duration-1000" style={{ backgroundColor: getScoreBg() }}>
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-green flex items-center justify-center bg-white/50">
            <Leaf className="w-5 h-5 text-[#22543D]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Sustainability</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Energy Grid Balancer</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col md:flex-row gap-8">
        
        {/* Circular Gauge */}
        <div className="w-full md:w-1/2 flex items-center justify-center min-h-[400px]">
           <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
             <div className="absolute inset-0 rounded-full border-[30px] border-white/40 shadow-inner"></div>
             <motion.div 
               animate={{ strokeDasharray: `${(score / 100) * 1100}, 1500` }} 
               transition={{ type: "spring", stiffness: 30 }}
               className="absolute inset-0 rounded-full border-[30px]" 
               style={{ borderColor: getScoreColor(), rotate: '-90deg', transition: 'border-color 0.5s' }}
             ></motion.div>
             <div className="text-center z-10 clay-card p-10 rounded-full">
               <motion.h2 
                 key={score}
                 initial={{ scale: 1.2 }} animate={{ scale: 1 }}
                 className="text-7xl font-display font-black"
                 style={{ color: getScoreColor() }}
               >{score}</motion.h2>
               <p className="text-sm font-bold text-[#4A5568] uppercase tracking-widest mt-2">Carbon Score</p>
             </div>
           </div>
        </div>

        {/* Sliders */}
        <div className="flex-1 flex flex-col justify-center gap-8">
          <div className="clay-card p-6 bg-white/40">
            <h3 className="font-display font-black text-xl text-[#2D3748] mb-6">Power Source Balancing</h3>
            
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="flex items-center gap-2 font-bold text-[#D69E2E]"><Sun className="w-5 h-5" /> Solar Arrays</span>
                  <span className="font-black text-lg">{solar}MW</span>
                </div>
                <input type="range" min="0" max="100" value={solar} onChange={e => setSolar(Number(e.target.value))} className="w-full h-4 bg-white/50 rounded-full appearance-none cursor-pointer accent-[#D69E2E]" />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="flex items-center gap-2 font-bold text-[#3182CE]"><Wind className="w-5 h-5" /> Wind Turbines</span>
                  <span className="font-black text-lg">{wind}MW</span>
                </div>
                <input type="range" min="0" max="100" value={wind} onChange={e => setWind(Number(e.target.value))} className="w-full h-4 bg-white/50 rounded-full appearance-none cursor-pointer accent-[#3182CE]" />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="flex items-center gap-2 font-bold text-[#718096]"><Zap className="w-5 h-5" /> Municipal Grid (Fossil)</span>
                  <span className="font-black text-lg">{grid}MW</span>
                </div>
                <input type="range" min="0" max="100" value={grid} onChange={e => setGrid(Number(e.target.value))} className="w-full h-4 bg-white/50 rounded-full appearance-none cursor-pointer accent-[#A0AEC0]" />
              </div>
            </div>
            
            <p className="text-xs font-bold text-[#718096] mt-8 pt-4 border-t border-white/40">Adjust the mix to simulate power requirements for peak event times.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
