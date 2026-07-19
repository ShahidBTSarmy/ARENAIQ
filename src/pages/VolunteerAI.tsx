import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Map, ArrowLeft, ArrowRightLeft, CheckCircle2, Shield, HeartPulse, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const ROLE_CONFIGS = [
  { role: 'Security', icon: Shield, color: 'text-blue-600', bg: 'bg-blue-100', border: 'border-blue-200' },
  { role: 'Medic', icon: HeartPulse, color: 'text-red-600', bg: 'bg-red-100', border: 'border-red-200' },
  { role: 'Guide', icon: MapPin, color: 'text-emerald-600', bg: 'bg-emerald-100', border: 'border-emerald-200' }
];

const generateVolunteers = () => {
  const vols = [];
  let idCounter = 0;
  // North Gate (14 staff, 8 req) -> +6 Surplus
  for(let i=0; i<14; i++) vols.push({ id: `v-${idCounter++}`, zone: 'z1', ...ROLE_CONFIGS[i % 3] });
  // Sector 4 (4 staff, 10 req) -> -6 Deficit
  for(let i=0; i<4; i++) vols.push({ id: `v-${idCounter++}`, zone: 'z2', ...ROLE_CONFIGS[i % 3] });
  // East Plaza (8 staff, 8 req) -> Balanced
  for(let i=0; i<8; i++) vols.push({ id: `v-${idCounter++}`, zone: 'z3', ...ROLE_CONFIGS[i % 3] });
  return vols;
};

const ZONES_CONFIG = [
  { id: 'z1', name: 'North Gate', required: 8 },
  { id: 'z2', name: 'Sector 4', required: 10 },
  { id: 'z3', name: 'East Plaza', required: 8 },
];

export default function VolunteerAI() {
  const [volunteers, setVolunteers] = useState(generateVolunteers());
  const [isBalancing, setIsBalancing] = useState(false);
  const [balanced, setBalanced] = useState(false);

  const handleAutoBalance = () => {
    setIsBalancing(true);
    
    // Simulate algorithmic delay then balance
    setTimeout(() => {
      setVolunteers(prev => {
        const next = [...prev];
        const surplus = [];
        const deficit = [];
        
        // Find surpluses and deficits
        ZONES_CONFIG.forEach(z => {
          const staffInZone = next.filter(v => v.zone === z.id);
          if (staffInZone.length > z.required) {
            surplus.push(...staffInZone.slice(z.required));
          } else if (staffInZone.length < z.required) {
            for(let i=0; i < (z.required - staffInZone.length); i++) {
              deficit.push(z.id);
            }
          }
        });

        // Reassign
        surplus.forEach((v, idx) => {
          if (deficit[idx]) {
            v.zone = deficit[idx];
          }
        });

        return next;
      });
      
      setIsBalancing(false);
      setBalanced(true);
    }, 1500);
  };

  const reset = () => {
    setVolunteers(generateVolunteers());
    setBalanced(false);
  };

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
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Workforce Auto-Balancer</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col gap-8">
        
        <div className="clay-card p-6 md:p-10 flex flex-col min-h-[600px] relative">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h3 className="font-display font-black text-2xl text-[#2D3748]">Live Zone Allocation</h3>
              <p className="text-sm font-bold text-[#718096]">Autonomous routing of personnel to critical demand nodes.</p>
            </div>
            
            <div className="flex items-center gap-3">
              {balanced && (
                <button onClick={reset} className="px-4 py-2 text-sm font-bold text-[#718096] hover:text-[#2D3748] transition-colors">
                  Reset Scenario
                </button>
              )}
              {!balanced ? (
                <button 
                  onClick={handleAutoBalance} 
                  disabled={isBalancing}
                  className={`clay-btn px-6 py-3 flex items-center gap-3 ${isBalancing ? 'opacity-70 pointer-events-none' : ''}`}
                >
                  <ArrowRightLeft className={`w-5 h-5 ${isBalancing ? 'animate-spin' : ''}`} />
                  <span className="font-black tracking-wide uppercase text-sm">
                    {isBalancing ? 'Computing Routes...' : 'Execute Auto-Balance'}
                  </span>
                </button>
              ) : (
                <div className="clay-card px-6 py-3 rounded-xl flex items-center gap-3 text-[#22543D] bg-[#C6F6D5]">
                  <CheckCircle2 className="w-5 h-5" /> 
                  <span className="font-black tracking-wide uppercase text-sm">All Zones Optimal</span>
                </div>
              )}
            </div>
          </div>

          {/* Network Map Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1 relative bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-white/20 rounded-3xl p-6 md:p-8 border-4 border-white/40 shadow-inner">
             
             {ZONES_CONFIG.map((zoneConfig) => {
               const staffInZone = volunteers.filter(v => v.zone === zoneConfig.id);
               const isOver = staffInZone.length > zoneConfig.required;
               const isUnder = staffInZone.length < zoneConfig.required;
               const isOptimal = staffInZone.length === zoneConfig.required;

               return (
                 <div key={zoneConfig.id} className="bg-[#F7FAFC]/80 backdrop-blur-md rounded-[32px] p-6 border-2 border-white shadow-sm flex flex-col relative overflow-hidden transition-colors duration-500">
                   
                   {/* Status Indicator Background */}
                   <div className={`absolute inset-0 opacity-10 transition-colors duration-1000 ${
                     isOver ? 'bg-blue-400' : isUnder ? 'bg-pink-500' : 'bg-emerald-400'
                   }`}></div>

                   <div className="relative z-10 flex flex-col h-full">
                     <div className="flex justify-between items-start mb-6">
                       <div>
                         <h4 className="font-black text-xl text-[#2D3748] tracking-tight">{zoneConfig.name}</h4>
                         <div className="flex items-end gap-2 mt-1">
                           <span className={`text-4xl font-display font-black leading-none ${isUnder ? 'text-[#D53F8C]' : 'text-[#2D3748]'}`}>
                             {staffInZone.length}
                           </span>
                           <span className="text-sm font-bold text-[#A0AEC0] mb-1">/ {zoneConfig.required} req</span>
                         </div>
                       </div>
                       
                       <div className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm
                         ${isOver ? 'bg-blue-100 text-blue-800 border border-blue-200' : 
                           isUnder ? 'bg-pink-100 text-pink-800 border border-pink-200 animate-pulse' : 
                           'bg-emerald-100 text-emerald-800 border border-emerald-200'}`}
                       >
                         {isOver && <ArrowRightLeft className="w-3 h-3" />}
                         {isUnder && <ArrowRightLeft className="w-3 h-3" />}
                         {isOptimal && <CheckCircle2 className="w-3 h-3" />}
                         {isOver ? 'Surplus' : isUnder ? 'Critical Need' : 'Optimal'}
                       </div>
                     </div>
                     
                     <div className="flex-1 bg-white/50 rounded-2xl p-4 flex flex-wrap gap-3 content-start shadow-inner border border-[#E2E8F0] min-h-[200px]">
                       <AnimatePresence>
                         {staffInZone.map((vol) => {
                           const Icon = vol.icon;
                           return (
                             <motion.div 
                               layoutId={vol.id}
                               initial={{ scale: 0, opacity: 0 }} 
                               animate={{ scale: 1, opacity: 1 }} 
                               exit={{ scale: 0, opacity: 0 }}
                               transition={{ 
                                 type: "spring", 
                                 stiffness: 120, 
                                 damping: 14, 
                                 mass: 0.8
                               }}
                               key={vol.id}
                               className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm border ${vol.bg} ${vol.border} ${vol.color} relative group cursor-pointer hover:scale-110 transition-transform`}
                             >
                               <Icon className="w-5 h-5" />
                               
                               {/* Tooltip */}
                               <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-[#2D3748] text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap pointer-events-none z-50">
                                 {vol.id.toUpperCase()} - {vol.role}
                               </div>
                             </motion.div>
                           )
                         })}
                       </AnimatePresence>
                     </div>
                   </div>
                 </div>
               )
             })}
          </div>
          
          {isBalancing && (
             <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px] z-20 rounded-[32px] pointer-events-none"></div>
          )}
          
        </div>

      </div>
    </div>
  );
}
