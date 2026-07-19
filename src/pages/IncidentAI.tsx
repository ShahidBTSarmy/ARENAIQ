import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, AlertCircle, CheckCircle, Clock, ArrowLeft, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function IncidentAI() {
  const [incidents, setIncidents] = useState([
    { id: 'INC-001', type: 'Medical', location: 'Sector 4', status: 'Active', time: '2m ago', color: 'clay-pink', icon: AlertCircle, x: 70, y: 30 },
    { id: 'INC-002', type: 'Security', location: 'Gate B', status: 'Investigating', time: '12m ago', color: 'clay-yellow', icon: AlertCircle, x: 20, y: 60 },
    { id: 'INC-003', type: 'Facility', location: 'Restroom E', status: 'Resolved', time: '45m ago', color: 'clay-green', icon: CheckCircle, x: 80, y: 80 },
  ]);

  const [selectedIncident, setSelectedIncident] = useState<string | null>(null);

  const handleDeploy = (id: string) => {
    setIncidents(prev => prev.map(inc => 
      inc.id === id ? { ...inc, status: 'Drone Dispatched', color: 'clay-blue' } : inc
    ));
    setSelectedIncident(null);
  };

  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-pink flex items-center justify-center">
            <ShieldAlert className="w-5 h-5 text-[#702459]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Incident AI</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Triangulation & Response</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col lg:flex-row gap-8">
        
        {/* Radar View */}
        <div className="flex-1 clay-card p-0 md:p-0 flex flex-col items-center justify-center relative min-h-[500px] overflow-hidden bg-[#1A202C]">
           {/* Radar Background & Grid */}
           <div className="absolute inset-0 bg-[#0F1419] opacity-80 mix-blend-multiply"></div>
           <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
             <defs>
               <pattern id="radarGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                 <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#718096" strokeWidth="1"/>
               </pattern>
             </defs>
             <rect width="100%" height="100%" fill="url(#radarGrid)" />
             <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#4A5568" strokeWidth="2" strokeDasharray="4 4" />
             <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#4A5568" strokeWidth="2" strokeDasharray="4 4" />
           </svg>

           {/* Header Overlay */}
           <div className="absolute top-6 left-8 z-10">
             <h3 className="font-display font-black text-2xl text-white tracking-wide drop-shadow-md">Live Sonar Array</h3>
             <div className="flex items-center gap-2 mt-1">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_#48BB78]"></span>
                <span className="text-xs font-bold text-green-400 uppercase tracking-widest drop-shadow">Active Scan</span>
             </div>
           </div>
           
           <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full border-4 border-[#2D3748] bg-[#1A202C]/60 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex items-center justify-center backdrop-blur-sm">
             {/* Concentric Circles */}
             <div className="absolute w-full h-full rounded-full border-2 border-[#4A5568]/30"></div>
             <div className="absolute w-3/4 h-3/4 rounded-full border border-[#4A5568]/40"></div>
             <div className="absolute w-2/4 h-2/4 rounded-full border border-[#4A5568]/50"></div>
             <div className="absolute w-1/4 h-1/4 rounded-full border border-[#4A5568]/60"></div>
             
             {/* Crosshairs inside circle */}
             <div className="absolute w-full h-[1px] bg-[#4A5568]/50"></div>
             <div className="absolute h-full w-[1px] bg-[#4A5568]/50"></div>

             {/* Radar Sweep */}
             <motion.div 
               className="absolute w-1/2 h-1/2 origin-bottom-right right-1/2 bottom-1/2 pointer-events-none"
               animate={{ rotate: 360 }}
               transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
               style={{ 
                 background: 'conic-gradient(from 180deg at 100% 100%, transparent 0deg, rgba(66, 153, 225, 0.05) 60deg, rgba(66, 153, 225, 0.3) 85deg, rgba(66, 153, 225, 0.8) 90deg)',
                 borderRight: '2px solid #63B3ED'
               }}
             />

             {/* Center Ping */}
             <div className="absolute w-3 h-3 rounded-full bg-[#63B3ED] shadow-[0_0_15px_#63B3ED] z-10"></div>

             {/* Incident Blips */}
             {incidents.map((inc) => (
               <motion.button
                 key={inc.id}
                 whileHover={{ scale: 1.3 }}
                 onClick={() => setSelectedIncident(inc.id)}
                 className={`absolute flex items-center justify-center cursor-pointer z-20 group`}
                 style={{ left: `${inc.x}%`, top: `${inc.y}%`, transform: 'translate(-50%, -50%)' }}
               >
                 <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                    inc.status === 'Resolved' ? 'bg-[#38A169]/30' : inc.status === 'Active' ? 'bg-[#D53F8C]/30 animate-pulse' : 'bg-[#D69E2E]/30'
                 }`}>
                   <span className={`w-2.5 h-2.5 rounded-full shadow-[0_0_8px_currentColor] ${
                      inc.status === 'Resolved' ? 'bg-[#48BB78] text-[#48BB78]' : inc.status === 'Active' ? 'bg-[#ED64A6] text-[#ED64A6]' : 'bg-[#ECC94B] text-[#ECC94B]'
                   }`}></span>
                 </div>
                 
                 {/* Blip Label on Hover */}
                 <div className="absolute left-full ml-3 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-[#1A202C]/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1.5 rounded-md border border-[#4A5568] pointer-events-none shadow-xl z-50">
                    <div className="text-[#A0AEC0] text-[8px] uppercase tracking-wider mb-0.5">{inc.id}</div>
                    {inc.type} - {inc.status}
                 </div>
               </motion.button>
             ))}
           </div>
           
           {/* Scan Data Readout */}
           <div className="absolute bottom-6 right-8 text-right pointer-events-none">
              <div className="text-[10px] font-mono text-[#718096] uppercase tracking-widest">Sweep Rate <span className="text-[#A0AEC0] font-bold ml-1">15 RPM</span></div>
              <div className="text-[10px] font-mono text-[#718096] uppercase tracking-widest mt-1">Range <span className="text-[#A0AEC0] font-bold ml-1">500M</span></div>
              <div className="text-[10px] font-mono text-[#718096] uppercase tracking-widest mt-1">Targets <span className="text-[#ED64A6] font-bold ml-1 drop-shadow-[0_0_4px_#ED64A6]">{incidents.filter(i => i.status === 'Active').length} ACTIVE</span></div>
           </div>
        </div>

        {/* Action Panel */}
        <div className="w-full lg:w-96 flex flex-col gap-6 shrink-0">
          
          <AnimatePresence mode="wait">
            {selectedIncident ? (
              <motion.div 
                key="action-panel"
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                className="clay-card p-6 flex flex-col gap-4"
              >
                {(() => {
                  const inc = incidents.find(i => i.id === selectedIncident)!;
                  return (
                    <>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-display font-black text-xl text-[#2D3748]">{inc.type} Incident</h3>
                          <p className="text-sm font-bold text-[#718096]">{inc.id} • {inc.location}</p>
                        </div>
                        <button onClick={() => setSelectedIncident(null)} className="clay-card p-2 rounded-full">
                          <ArrowLeft className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className={`p-4 rounded-2xl ${inc.color} mb-2`}>
                         <div className="text-xs font-bold uppercase tracking-widest opacity-70 mb-1">Current Status</div>
                         <div className="font-black text-lg">{inc.status}</div>
                      </div>

                      {inc.status !== 'Resolved' && inc.status !== 'Drone Dispatched' && (
                        <button 
                          onClick={() => handleDeploy(inc.id)}
                          className="clay-btn py-4 flex items-center justify-center gap-2 mt-2"
                        >
                          <Send className="w-4 h-4" /> Deploy Drone Response
                        </button>
                      )}
                    </>
                  );
                })()}
              </motion.div>
            ) : (
              <motion.div 
                key="log-panel"
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
                className="clay-card p-6 flex-1 flex flex-col"
              >
                <h3 className="font-display font-black text-xl text-[#2D3748] mb-6 flex items-center gap-2">
                  <Clock className="w-6 h-6 text-[#7F9CF5]" /> Incident Log
                </h3>
                
                <div className="space-y-4 overflow-y-auto custom-scrollbar flex-1 pr-2">
                  {incidents.map((incident) => (
                    <div 
                      key={incident.id}
                      onClick={() => setSelectedIncident(incident.id)}
                      className={`p-4 rounded-3xl ${incident.color} flex flex-col gap-2 cursor-pointer hover:scale-[1.02] transition-transform`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="bg-white/40 p-2 rounded-full">
                            <incident.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-black">{incident.type}</h4>
                            <p className="text-xs font-bold opacity-80">{incident.location}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center text-xs font-bold mt-2 pt-2 border-t border-white/20">
                        <span>{incident.status}</span>
                        <span className="opacity-70">{incident.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </div>
  );
}
