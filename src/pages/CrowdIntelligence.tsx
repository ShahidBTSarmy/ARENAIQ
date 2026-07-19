import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Activity, Crosshair, ArrowLeft, AlertTriangle, Clock, Play, Pause, FastForward, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CrowdIntelligence() {
  const [timeOffset, setTimeOffset] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setTimeOffset(prev => {
          if (prev >= 6) {
            setIsPlaying(false);
            return 6;
          }
          return prev + 0.05;
        });
      }, 50 / playbackSpeed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed]);

  const formatTime = (offset: number) => {
    const hours = Math.floor(offset);
    const mins = Math.round((offset % 1) * 60);
    return `+${hours}h ${mins > 0 ? mins + 'm' : '00m'}`.trim();
  };

  const timelineEvents = [
    { time: 0, label: 'Now' },
    { time: 2, label: 'Event Start' },
    { time: 4, label: 'Peak Flow' },
    { time: 6, label: 'Dispersal' }
  ];

  const baseSectors = [
    { name: 'North Fan Zone', base: 8500, max: 10000, color: 'bg-[#90CDF4]' },
    { name: 'South Concourse', base: 14200, max: 15000, color: 'bg-[#FBB6CE]' },
    { name: 'East Plaza', base: 4000, max: 12000, color: 'bg-[#9AE6B4]' },
    { name: 'West Food Court', base: 7800, max: 8000, color: 'bg-[#FAF089]' },
  ];

  const projectedSectors = baseSectors.map((s, index) => {
    let factor = 1 + (timeOffset * 0.12);
    // Add some non-linear variance based on time
    if (s.name === 'South Concourse') factor = 1 - (timeOffset * 0.08) + Math.sin(timeOffset) * 0.1;
    if (s.name === 'East Plaza') factor = 1 + (timeOffset * 0.2) - Math.cos(timeOffset) * 0.15;
    if (s.name === 'West Food Court') factor = 1 + Math.sin(timeOffset * 1.5) * 0.2;
    let current = Math.min(s.max, Math.round(s.base * factor));
    
    // Assign structural coordinates for the heatmap overlay
    const coords = [
      { x: '30%', y: '20%' }, // North Fan Zone
      { x: '70%', y: '80%' }, // South Concourse
      { x: '80%', y: '40%' }, // East Plaza
      { x: '20%', y: '60%' }  // West Food Court
    ];

    return { ...s, current, ...coords[index] };
  });

  const totalCurrent = projectedSectors.reduce((acc, s) => acc + s.current, 0);
  const totalMax = projectedSectors.reduce((acc, s) => acc + s.max, 0);
  const avgDensity = Math.round((totalCurrent / totalMax) * 100);

  const handleReset = () => {
    setIsPlaying(false);
    setTimeOffset(0);
  };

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
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Predictive Flow Analytics</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col gap-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div className="clay-card p-6 flex flex-col justify-between relative overflow-hidden group">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 clay-blue">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <motion.h3 key={totalCurrent} initial={{ scale: 1.2, color: '#3182CE' }} animate={{ scale: 1, color: '#2D3748' }} className="text-4xl font-display font-black tracking-tighter mb-1">
                {totalCurrent.toLocaleString()}
              </motion.h3>
              <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Projected Attendance</p>
            </div>
          </motion.div>
          <motion.div className="clay-card p-6 flex flex-col justify-between relative overflow-hidden group">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 clay-purple">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <motion.h3 key={avgDensity} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className={`text-4xl font-display font-black tracking-tighter mb-1 ${avgDensity > 85 ? 'text-[#D53F8C]' : ''}`}>
                {avgDensity}%
              </motion.h3>
              <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Avg Density</p>
            </div>
          </motion.div>
          <motion.div className="clay-card p-6 flex flex-col justify-between relative overflow-hidden group">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 clay-pink">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-4xl font-display font-black tracking-tighter mb-1">
                {projectedSectors.filter(s => s.current / s.max > 0.9).length}
              </h3>
              <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">High Risk Zones</p>
            </div>
          </motion.div>
        </div>

        <motion.div className="clay-card p-0 flex flex-col md:flex-row relative overflow-hidden">
          {/* Controls sidebar */}
          <div className="bg-[#CBD5E0]/30 p-6 md:w-64 flex flex-col justify-between border-r border-white/40">
             <div className="flex flex-col gap-2">
                 <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full clay-yellow flex items-center justify-center shrink-0">
                       <Clock className="w-5 h-5 text-[#744210]" />
                    </div>
                    <span className="text-sm font-black uppercase tracking-widest text-[#2D3748]">Simulator</span>
                 </div>
                 <motion.div 
                    key={formatTime(timeOffset)}
                    initial={{ opacity: 0.5, y: -5 }} animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-display font-black text-[#D69E2E] tracking-tighter"
                 >
                    {formatTime(timeOffset)}
                 </motion.div>
             </div>
             
             <div className="flex items-center gap-2 mt-8 bg-white/40 p-2 rounded-2xl shadow-inner">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)} 
                  className={`flex-1 h-10 rounded-xl flex items-center justify-center transition-all ${isPlaying ? 'clay-pink text-white' : 'bg-white text-[#2A4365] hover:scale-95 shadow-sm'}`}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                <button 
                  onClick={() => setPlaybackSpeed(s => s === 1 ? 2 : s === 2 ? 4 : 1)}
                  className="w-12 h-10 rounded-xl flex items-center justify-center bg-white/50 hover:bg-white text-[#4A5568] text-xs font-black shadow-sm transition-all"
                >
                  {playbackSpeed}x
                </button>
                <button 
                  onClick={handleReset}
                  className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/50 hover:bg-white text-[#4A5568] shadow-sm transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
             </div>
          </div>
          
          {/* Timeline and Status */}
          <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
            
            {/* Timeline */}
            <div className="relative mb-12 mt-4">
              <input 
                type="range" 
                min="0" max="6" step="0.05" 
                value={timeOffset} 
                onChange={(e) => {
                  setTimeOffset(parseFloat(e.target.value));
                  setIsPlaying(false);
                }}
                className="w-full h-3 bg-white/50 rounded-full appearance-none cursor-pointer accent-[#D69E2E] shadow-inner relative z-10" 
              />
              
              {/* Timeline Track & Markers */}
              <div className="absolute top-5 left-0 right-0 h-10 pointer-events-none">
                {timelineEvents.map((evt, i) => (
                  <div 
                    key={i} 
                    className="flex flex-col items-center"
                    style={{ position: 'absolute', left: `${(evt.time / 6) * 100}%`, transform: 'translateX(-50%)' }}
                  >
                    <div className={`w-0.5 h-4 rounded-full mb-2 ${timeOffset >= evt.time ? 'bg-[#D69E2E]' : 'bg-[#A0AEC0] opacity-50'}`}></div>
                    <span className={`text-[10px] font-black uppercase tracking-widest whitespace-nowrap px-2 py-1 rounded-full ${timeOffset >= evt.time ? 'bg-[#D69E2E]/20 text-[#744210]' : 'text-[#718096]'}`}>
                      {evt.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Dynamic Event Log */}
            <div className="mt-auto p-4 bg-white/40 rounded-2xl border border-white/60 flex items-start gap-4 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#D69E2E]"></div>
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                 <div className="w-2.5 h-2.5 rounded-full bg-[#D69E2E] animate-pulse"></div>
              </div>
              <div>
                <h4 className="text-xs font-black uppercase tracking-widest text-[#744210] mb-1">Live Simulation Status</h4>
                <p className="text-sm font-bold text-[#4A5568]">
                  {timeOffset < 1 ? "System Initialized. Steady ingress detected at main gates." :
                   timeOffset < 2.5 ? "Pre-show phase. High density forming in concourse areas." :
                   timeOffset < 4.5 ? "Main event active. Corridors clear, monitoring concessions." :
                   timeOffset < 5.5 ? "Event concluding. Preparing dispersal routing protocols." :
                   "Dispersal phase. High traffic volume on all egress routes."}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div className="clay-card p-6 md:p-8 flex flex-col min-h-[400px]">
            <h3 className="font-display font-black text-xl text-[#2D3748] mb-6 flex items-center gap-2">
              <Crosshair className="w-6 h-6 text-[#7F9CF5]" /> Predictive Heatmap
            </h3>
            <div className="flex-1 bg-[#F7FAFC] rounded-3xl border border-white/50 relative overflow-hidden flex items-center justify-center shadow-inner">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-multiply"></div>
               
               {/* Structural Venue Map */}
               <svg viewBox="0 0 800 600" className="w-full h-full absolute inset-0 z-0">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" strokeWidth="1"/>
                    </pattern>
                  </defs>
                  
                  {/* Grid background */}
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  
                  {/* Main Arena Structure */}
                  <rect x="150" y="100" width="500" height="400" rx="60" fill="none" stroke="#CBD5E0" strokeWidth="12" />
                  <rect x="170" y="120" width="460" height="360" rx="45" fill="none" stroke="#E2E8F0" strokeWidth="4" />
                  
                  {/* Center Pitch/Stage */}
                  <ellipse cx="400" cy="300" rx="120" ry="70" fill="#EDF2F7" stroke="#A0AEC0" strokeWidth="2" strokeDasharray="10 10" />
                  <ellipse cx="400" cy="300" rx="60" ry="35" fill="none" stroke="#A0AEC0" strokeWidth="2" />
                  <circle cx="400" cy="300" r="4" fill="#A0AEC0" />
                  
                  {/* Entry/Exit Gates */}
                  <path d="M 400 100 L 400 60" stroke="#718096" strokeWidth="8" strokeLinecap="round" />
                  <path d="M 400 500 L 400 540" stroke="#718096" strokeWidth="8" strokeLinecap="round" />
                  <path d="M 150 300 L 110 300" stroke="#718096" strokeWidth="8" strokeLinecap="round" />
                  <path d="M 650 300 L 690 300" stroke="#718096" strokeWidth="8" strokeLinecap="round" />

                  {/* Flow Arrows (Dynamic) */}
                  <motion.g animate={{ opacity: timeOffset > 1 ? 0.6 : 0.2 }}>
                    <path d="M 430 200 Q 550 200 550 280" fill="none" stroke="#A0AEC0" strokeWidth="3" strokeDasharray="5 5" markerEnd="url(#arrow)" />
                    <path d="M 250 400 Q 250 300 370 300" fill="none" stroke="#A0AEC0" strokeWidth="3" strokeDasharray="5 5" markerEnd="url(#arrow)" />
                  </motion.g>

                  <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#A0AEC0" />
                    </marker>
                  </defs>
               </svg>

               {/* Heatmap Overlays */}
               {projectedSectors.map((sector, i) => {
                 const density = sector.current / sector.max;
                 const color = density > 0.9 ? '#F56565' : density > 0.7 ? '#ECC94B' : '#4299E1';
                 const size = 120 + (density * 120);
                 
                 return (
                   <div 
                     key={i}
                     className="absolute flex items-center justify-center"
                     style={{
                       left: sector.x,
                       top: sector.y,
                       transform: 'translate(-50%, -50%)'
                     }}
                   >
                     <motion.div 
                       animate={{ 
                         scale: [1, 1.1, 1], 
                         opacity: [0.4, 0.2, 0.4],
                       }}
                       transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
                       className="rounded-full blur-3xl absolute"
                       style={{
                         width: size,
                         height: size,
                         backgroundColor: color
                       }}
                     />
                     <div className="relative z-10 bg-white/90 backdrop-blur-md shadow-sm rounded-full px-3 py-1.5 flex flex-col items-center justify-center border border-white">
                        <span className="text-[10px] font-bold text-[#718096] uppercase tracking-widest">{sector.name}</span>
                        <span className="text-sm font-black" style={{ color }}>{Math.round(density * 100)}%</span>
                     </div>
                   </div>
                 );
               })}
               
               <div className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-md px-4 py-2 rounded-xl text-[#4A5568] font-bold text-xs shadow-sm flex items-center gap-2 border border-white">
                 <span className="w-2 h-2 rounded-full bg-[#D69E2E] animate-pulse"></span>
                 STRUCTURAL OVERLAY
               </div>
            </div>
          </motion.div>

          <motion.div className="clay-card p-6 md:p-8">
            <h3 className="font-display font-black text-xl text-[#2D3748] mb-6">Sector Capacity (T+{timeOffset}h)</h3>
            <div className="space-y-6">
              {projectedSectors.map((sector, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-[#4A5568]">{sector.name}</span>
                    <span className={`transition-colors ${sector.current / sector.max > 0.9 ? 'text-[#D53F8C]' : 'text-[#718096]'}`}>
                      {sector.current.toLocaleString()} / {sector.max.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-4 bg-white/50 rounded-full overflow-hidden shadow-inner relative">
                    <motion.div 
                      layout
                      initial={{ width: 0 }} 
                      animate={{ width: `${(sector.current / sector.max) * 100}%` }} 
                      transition={{ type: "spring", stiffness: 50 }}
                      className={`absolute top-0 bottom-0 left-0 ${sector.current / sector.max > 0.9 ? 'bg-[#FBB6CE]' : sector.color}`} 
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
