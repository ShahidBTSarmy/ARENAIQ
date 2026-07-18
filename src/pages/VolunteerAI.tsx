import React from 'react';
import { motion } from 'motion/react';
import { Users, UserCheck, UserPlus, Map, ArrowLeft, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function VolunteerAI() {
  const volunteers = [
    { name: 'Sarah J.', role: 'Crowd Control', sector: 'North Gate', rating: 4.9 },
    { name: 'Mike T.', role: 'Medical Assist', sector: 'Sector 4', rating: 5.0 },
    { name: 'Elena R.', role: 'Wayfinding', sector: 'East Plaza', rating: 4.8 },
  ];

  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-green flex items-center justify-center">
            <Users className="w-5 h-5 text-[#22543D]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Volunteer AI</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Workforce Optimization</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col gap-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="clay-card p-6 flex flex-col gap-2 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-2 clay-blue">
              <UserCheck className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-display font-black tracking-tighter">450</h3>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Active Shift</p>
          </div>
          <div className="clay-card p-6 flex flex-col gap-2 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-2 clay-yellow">
              <UserPlus className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-display font-black tracking-tighter">120</h3>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">On Standby</p>
          </div>
          <div className="clay-card p-6 flex flex-col gap-2 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-2 clay-pink">
              <Map className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-display font-black tracking-tighter">15</h3>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Understaffed Zones</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="clay-card p-6 md:p-8">
             <h3 className="font-display font-black text-xl text-[#2D3748] mb-6">Top Performers</h3>
             <div className="space-y-4">
               {volunteers.map((vol, i) => (
                 <div key={i} className="flex items-center justify-between bg-white/30 p-4 rounded-3xl shadow-sm">
                   <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-full clay-card flex items-center justify-center font-black text-[#2A4365]">
                       {vol.name.charAt(0)}
                     </div>
                     <div>
                       <p className="font-bold">{vol.name}</p>
                       <p className="text-xs text-[#718096] font-bold uppercase">{vol.role}</p>
                     </div>
                   </div>
                   <div className="flex items-center gap-1 text-[#D69E2E] font-bold text-sm bg-[#FAF089] px-3 py-1 rounded-full">
                     <Star className="w-3 h-3 fill-current" />
                     {vol.rating}
                   </div>
                 </div>
               ))}
             </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="clay-card p-6 md:p-8 flex flex-col items-center justify-center min-h-[300px] text-center">
            <div className="w-20 h-20 rounded-full clay-green flex items-center justify-center mb-4">
               <Users className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-display font-black text-[#22543D]">AI Reallocation</h2>
            <p className="text-[#718096] font-bold max-w-sm mt-2">The system is currently balancing staff across zones based on crowd density prediction models.</p>
            <button className="clay-btn mt-8 text-sm px-6 py-3">View Matrix</button>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
