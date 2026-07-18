import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, AlertCircle, CheckCircle, Clock, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function IncidentAI() {
  const incidents = [
    { id: 'INC-001', type: 'Medical', location: 'Sector 4', status: 'Active', time: '2m ago', color: 'clay-pink', icon: AlertCircle },
    { id: 'INC-002', type: 'Security', location: 'Gate B', status: 'Investigating', time: '12m ago', color: 'clay-yellow', icon: AlertCircle },
    { id: 'INC-003', type: 'Facility', location: 'Restroom E', status: 'Resolved', time: '45m ago', color: 'clay-green', icon: CheckCircle },
  ];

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
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Automated Response</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col gap-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div className="clay-card p-6 flex flex-col items-center justify-center text-center">
            <div className="text-5xl font-black text-[#702459] mb-2">1</div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#718096]">Active Critical</div>
          </motion.div>
          <motion.div className="clay-card p-6 flex flex-col items-center justify-center text-center">
            <div className="text-5xl font-black text-[#744210] mb-2">4</div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#718096]">Investigating</div>
          </motion.div>
          <motion.div className="clay-card p-6 flex flex-col items-center justify-center text-center">
            <div className="text-5xl font-black text-[#22543D] mb-2">12</div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#718096]">Resolved Today</div>
          </motion.div>
          <motion.div className="clay-card p-6 flex flex-col items-center justify-center text-center">
            <div className="text-5xl font-black text-[#2A4365] mb-2">2m</div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#718096]">Avg Response Time</div>
          </motion.div>
        </div>

        <div className="flex-1 clay-card p-6 md:p-8">
          <h3 className="font-display font-black text-xl text-[#2D3748] mb-6 flex items-center gap-2">
            <Clock className="w-6 h-6 text-[#7F9CF5]" /> Incident Log
          </h3>
          
          <div className="space-y-4">
            {incidents.map((incident, i) => (
              <motion.div 
                key={incident.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`p-5 rounded-3xl ${incident.color} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
              >
                <div className="flex items-center gap-4">
                  <div className="bg-white/40 p-3 rounded-full">
                    <incident.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-black text-lg">{incident.type}</h4>
                    <p className="text-sm font-bold opacity-80">{incident.id} • {incident.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm font-bold">
                  <span className="bg-white/40 px-4 py-2 rounded-full shadow-sm">{incident.status}</span>
                  <span className="opacity-70">{incident.time}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
