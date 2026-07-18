import React from 'react';
import { motion } from 'motion/react';
import { Users, Activity, Crosshair, ArrowLeft, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CrowdIntelligence() {
  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-pink flex items-center justify-center">
            <Users className="w-5 h-5 text-[#702459]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Crowd Intelligence</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Density & Flow Analytics</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col gap-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Total Attendance', value: '142,850', color: 'clay-blue', icon: Users },
            { label: 'Avg Density', value: '78%', color: 'clay-purple', icon: Activity },
            { label: 'High Risk Zones', value: '2', color: 'clay-pink', icon: AlertTriangle }
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="clay-card p-6 flex flex-col justify-between relative overflow-hidden group">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-4xl font-display font-black tracking-tighter mb-1">{stat.value}</h3>
                <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="clay-card p-6 md:p-8 flex flex-col min-h-[400px]">
            <h3 className="font-display font-black text-xl text-[#2D3748] mb-6 flex items-center gap-2">
              <Crosshair className="w-6 h-6 text-[#7F9CF5]" /> Live Heatmap
            </h3>
            <div className="flex-1 bg-white/30 rounded-3xl border-4 border-white/50 relative overflow-hidden flex items-center justify-center shadow-inner">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
               {Array.from({ length: 5 }).map((_, i) => (
                 <motion.div 
                   key={i}
                   animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                   transition={{ duration: 2 + i, repeat: Infinity }}
                   className="absolute w-32 h-32 rounded-full blur-2xl"
                   style={{
                     backgroundColor: i % 2 === 0 ? '#FBB6CE' : '#FAF089',
                     left: `${Math.random() * 80}%`,
                     top: `${Math.random() * 80}%`
                   }}
                 />
               ))}
               <div className="z-10 bg-white/60 backdrop-blur-md px-6 py-3 rounded-full text-[#4A5568] font-bold text-sm shadow-sm">
                 Tracking Active
               </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="clay-card p-6 md:p-8">
            <h3 className="font-display font-black text-xl text-[#2D3748] mb-6">Sector Capacity</h3>
            <div className="space-y-6">
              {[
                { name: 'North Fan Zone', current: 8500, max: 10000, color: 'bg-[#90CDF4]' },
                { name: 'South Concourse', current: 14200, max: 15000, color: 'bg-[#FBB6CE]' },
                { name: 'East Plaza', current: 4000, max: 12000, color: 'bg-[#9AE6B4]' },
                { name: 'West Food Court', current: 7800, max: 8000, color: 'bg-[#FAF089]' },
              ].map((sector, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-[#4A5568]">{sector.name}</span>
                    <span className="text-[#718096]">{sector.current} / {sector.max}</span>
                  </div>
                  <div className="h-4 bg-white/50 rounded-full overflow-hidden shadow-inner">
                    <motion.div 
                      initial={{ width: 0 }} 
                      animate={{ width: `${(sector.current / sector.max) * 100}%` }} 
                      transition={{ duration: 1, delay: i * 0.2 }}
                      className={`h-full ${sector.color}`} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
