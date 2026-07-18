import React from 'react';
import { motion } from 'motion/react';
import { BarChart2, TrendingUp, DollarSign, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EnterpriseAnalytics() {
  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-yellow flex items-center justify-center">
            <BarChart2 className="w-5 h-5 text-[#744210]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Enterprise Analytics</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Revenue & Growth</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col gap-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="clay-card p-6 flex items-center justify-between">
             <div>
               <p className="text-xs font-bold text-[#718096] uppercase tracking-widest mb-1">Daily Revenue</p>
               <h3 className="text-4xl font-display font-black tracking-tighter text-[#2D3748]">$1.2M</h3>
             </div>
             <div className="w-16 h-16 rounded-full clay-green flex items-center justify-center">
               <DollarSign className="w-8 h-8 text-[#22543D]" />
             </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="clay-card p-6 flex items-center justify-between">
             <div>
               <p className="text-xs font-bold text-[#718096] uppercase tracking-widest mb-1">Growth Forecast</p>
               <h3 className="text-4xl font-display font-black tracking-tighter text-[#2D3748]">+14.5%</h3>
             </div>
             <div className="w-16 h-16 rounded-full clay-blue flex items-center justify-center">
               <TrendingUp className="w-8 h-8 text-[#2A4365]" />
             </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex-1 clay-card p-6 md:p-8 flex flex-col min-h-[400px]">
           <h3 className="font-display font-black text-xl text-[#2D3748] mb-6">Concession Performance</h3>
           <div className="flex-1 flex items-end justify-between gap-4 pt-10 px-4">
              {[60, 80, 45, 90, 75, 100, 85].map((height, i) => (
                <div key={i} className="w-full flex flex-col items-center gap-4">
                  <motion.div 
                    initial={{ height: 0 }} 
                    animate={{ height: `${height}%` }} 
                    transition={{ duration: 1, delay: i * 0.1, type: 'spring' }}
                    className={`w-full rounded-t-2xl ${i % 2 === 0 ? 'clay-blue' : 'clay-pink'} shadow-inner border-t border-white/50`}
                  ></motion.div>
                  <span className="text-xs font-bold text-[#718096]">Z-{i+1}</span>
                </div>
              ))}
           </div>
        </motion.div>
      </div>
    </div>
  );
}
