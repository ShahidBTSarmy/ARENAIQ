import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Car, Train, Navigation, Bus, ArrowLeft, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TransportHub() {
  const [vehicles, setVehicles] = useState([
    { id: 1, type: 'bus', progress: 10 },
    { id: 2, type: 'train', progress: 50 },
    { id: 3, type: 'car', progress: 80 },
  ]);

  const spawnVehicle = () => {
    const types = ['bus', 'train', 'car'];
    const randomType = types[Math.floor(Math.random() * types.length)];
    const newVehicle = { id: Date.now(), type: randomType, progress: 0 };
    setVehicles(prev => [...prev, newVehicle]);

    // Animate the vehicle over time
    let p = 0;
    const interval = setInterval(() => {
      p += 2;
      setVehicles(prev => prev.map(v => v.id === newVehicle.id ? { ...v, progress: p } : v));
      if (p >= 100) {
        clearInterval(interval);
        setVehicles(prev => prev.filter(v => v.id !== newVehicle.id)); // remove when done
      }
    }, 100);
  };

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
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Live Fleet Dispatcher</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col gap-8">
        
        <div className="flex-1 clay-card p-6 md:p-8 flex flex-col min-h-[500px]">
           <div className="flex justify-between items-center mb-6">
             <h3 className="font-display font-black text-xl text-[#2D3748] flex items-center gap-2">
               <Navigation className="w-6 h-6 text-[#7F9CF5]" /> Live Network Map
             </h3>
             <button onClick={spawnVehicle} className="clay-btn px-4 py-2 flex items-center gap-2 text-sm">
               <Plus className="w-4 h-4" /> Spawn Vehicle
             </button>
           </div>
           
           <div className="flex-1 bg-white/30 rounded-3xl border-4 border-white/50 relative overflow-hidden flex items-center justify-center shadow-inner">
              
              <svg viewBox="0 0 800 400" className="w-full h-full opacity-60 absolute">
                {/* Main Track */}
                <path id="transportPath" d="M 50 200 Q 200 50 400 200 T 750 200" fill="none" stroke="#CBD5E0" strokeWidth="20" strokeLinecap="round" />
                <path d="M 50 200 Q 200 50 400 200 T 750 200" fill="none" stroke="#A0AEC0" strokeWidth="4" strokeDasharray="10 10" />
                
                {/* Stations */}
                <circle cx="50" cy="200" r="15" fill="#E0E5EC" stroke="#4A5568" strokeWidth="4" />
                <circle cx="400" cy="200" r="15" fill="#E0E5EC" stroke="#4A5568" strokeWidth="4" />
                <circle cx="750" cy="200" r="15" fill="#E0E5EC" stroke="#4A5568" strokeWidth="4" />
              </svg>

              {/* Moving Vehicles */}
              {vehicles.map(v => {
                 const x = 50 + (v.progress / 100) * 700; // Linear interpolation for simplicity
                 const y = 200 + Math.sin((v.progress / 100) * Math.PI * 2) * -50; // Fake curve

                 let Icon = Bus;
                 let color = 'bg-[#9F7AEA]';
                 if (v.type === 'train') { Icon = Train; color = 'bg-[#48BB78]'; }
                 if (v.type === 'car') { Icon = Car; color = 'bg-[#4299E1]'; }

                 return (
                   <motion.div 
                     key={v.id}
                     animate={{ x, y }}
                     transition={{ type: "tween", duration: 0.1 }}
                     className={`absolute left-0 top-0 w-10 h-10 -ml-5 -mt-5 rounded-full ${color} text-white shadow-lg flex items-center justify-center z-10`}
                   >
                     <Icon className="w-5 h-5" />
                   </motion.div>
                 );
              })}

           </div>
        </div>
      </div>
    </div>
  );
}
