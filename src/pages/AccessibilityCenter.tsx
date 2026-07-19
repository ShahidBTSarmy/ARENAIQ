import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Ear, Eye, ArrowLeft, Map, Play, ShieldAlert, Navigation, Pause, RotateCcw, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

const ROUTES = [
  { id: 'wheelchair', label: 'Wheelchair / Step-Free', icon: Activity, color: 'clay-blue', pathColor: '#3182CE' },
  { id: 'sensory', label: 'Low Sensory / Quiet', icon: Ear, color: 'clay-yellow', pathColor: '#D69E2E' },
  { id: 'visual', label: 'High Contrast / Tactile', icon: Eye, color: 'clay-pink', pathColor: '#D53F8C' },
];

export default function AccessibilityCenter() {
  const [activeRoute, setActiveRoute] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [obstacles, setObstacles] = useState<{x: number, y: number, id: number}[]>([]);
  let obstacleIdCounter = 0;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 0.5; // adjust speed here
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleStart = (routeId: string) => {
    setActiveRoute(routeId);
    setProgress(0);
    setIsPlaying(true);
    setObstacles([]); // clear obstacles on new route
  };

  const handleMapClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!activeRoute) return;
    
    // Get click coordinates relative to SVG
    const svg = e.currentTarget;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM()?.inverse());
    
    setObstacles(prev => [...prev, { x: svgP.x, y: svgP.y, id: Date.now() }]);
  };

  const getPathDefinition = (routeId: string) => {
    if (routeId === 'wheelchair') return "M 100 500 Q 150 400 300 400 T 500 200 Q 600 100 700 100";
    if (routeId === 'sensory') return "M 100 300 Q 300 300 400 150 T 700 100";
    if (routeId === 'visual') return "M 100 500 L 250 350 L 250 200 L 450 200 L 700 100";
    return "";
  };

  const activeRouteData = ROUTES.find(r => r.id === activeRoute);

  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-yellow flex items-center justify-center shadow-sm">
            <Activity className="w-5 h-5 text-[#744210]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Accessibility</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Dynamic Route Simulator</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar flex flex-col lg:flex-row gap-8">
        
        {/* Route Selector & Controls */}
        <div className="w-full lg:w-[340px] flex flex-col gap-6 shrink-0 z-20">
          <div className="bg-white/80 backdrop-blur-xl p-6 flex flex-col h-full relative rounded-3xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <div className="flex items-center gap-3 mb-2">
               <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                  <Navigation className="w-4 h-4 text-blue-600" />
               </div>
               <h3 className="font-display font-black text-xl text-[#2D3748]">Routing Engine</h3>
            </div>
            <p className="text-xs font-bold text-[#718096] mb-8 leading-relaxed">Select a profile to calculate optimal routing through the venue.</p>
            
            <div className="space-y-3">
              {ROUTES.map(route => (
                <button
                  key={route.id}
                  onClick={() => handleStart(route.id)}
                  className={`w-full p-4 rounded-2xl flex items-center gap-4 transition-all duration-500 relative overflow-hidden group border ${
                    activeRoute === route.id 
                      ? 'bg-white border-transparent shadow-[0_8px_30px_rgb(0,0,0,0.08)] scale-[1.02]' 
                      : 'bg-[#F7FAFC] border-[#E2E8F0] hover:bg-white hover:border-gray-200 hover:shadow-sm'
                  }`}
                >
                  {activeRoute === route.id && (
                     <motion.div 
                        layoutId="active-bg"
                        className="absolute inset-0 opacity-10"
                        style={{ backgroundColor: route.pathColor }}
                     />
                  )}
                  <div className={`p-2.5 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 relative z-10 ${
                    activeRoute === route.id ? 'bg-white shadow-sm' : 'bg-[#EDF2F7] group-hover:bg-white'
                  }`}>
                    <route.icon className="w-5 h-5" style={{ color: activeRoute === route.id ? route.pathColor : '#718096' }} />
                  </div>
                  <div className="text-left relative z-10">
                     <span className={`font-black text-sm block tracking-wide transition-colors ${
                       activeRoute === route.id ? 'text-[#2D3748]' : 'text-[#4A5568]'
                     }`}>{route.label}</span>
                     <span className={`text-[10px] font-bold uppercase tracking-widest mt-0.5 block transition-colors ${
                       activeRoute === route.id ? 'text-[#718096]' : 'text-[#A0AEC0]'
                     }`}>
                        {activeRoute === route.id ? 'Active Profile' : 'Select Profile'}
                     </span>
                  </div>
                  
                  {activeRoute === route.id && (
                     <div className="absolute right-4 w-2 h-2 rounded-full animate-pulse shadow-[0_0_8px_currentColor]" style={{ backgroundColor: route.pathColor, color: route.pathColor }} />
                  )}
                </button>
              ))}
            </div>

            <AnimatePresence>
              {activeRoute && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, y: 20 }} 
                  animate={{ opacity: 1, height: 'auto', y: 0 }} 
                  exit={{ opacity: 0, height: 0, y: -20 }}
                  className="mt-6 pt-6 border-t border-gray-100 relative flex-1 flex flex-col"
                >
                  <h4 className="text-xs font-black uppercase tracking-widest text-[#718096] mb-5 flex items-center gap-2">
                     <Activity className="w-4 h-4 text-emerald-500 animate-pulse" /> Live Telemetry
                  </h4>
                  
                  <div className="space-y-5 text-sm font-bold flex-1">
                    <div>
                       <div className="flex justify-between text-[#4A5568] mb-2 text-xs uppercase tracking-widest font-black">
                         <span>Traversal Progress</span> 
                         <span style={{ color: activeRouteData?.pathColor }}>{Math.round(progress)}%</span>
                       </div>
                       <div className="w-full h-2.5 bg-[#EDF2F7] rounded-full overflow-hidden shadow-inner relative">
                          <motion.div 
                             className="h-full rounded-full relative"
                             style={{ backgroundColor: activeRouteData?.pathColor, width: `${progress}%` }}
                             transition={{ type: "tween", ease: "linear", duration: 0.1 }}
                          >
                             <div className="absolute inset-0 bg-white/20 w-full h-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent" style={{ backgroundSize: '200% 100%' }}></div>
                          </motion.div>
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                       <div className="bg-[#F7FAFC] p-3.5 rounded-2xl flex flex-col border border-gray-100">
                          <span className="text-[10px] text-[#A0AEC0] uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                             <Map className="w-3 h-3" /> Est. Time
                          </span>
                          <span className="text-xl font-black text-[#2D3748]">
                             {activeRoute === 'wheelchair' ? '12m' : activeRoute === 'sensory' ? '8m' : '15m'}
                          </span>
                       </div>
                       <div className="bg-[#F7FAFC] p-3.5 rounded-2xl flex flex-col border border-gray-100">
                          <span className="text-[10px] text-[#A0AEC0] uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                             <AlertTriangle className="w-3 h-3" /> Obstacles
                          </span>
                          <span className={`text-xl font-black ${obstacles.length > 0 ? 'text-[#E53E3E] animate-pulse drop-shadow-sm' : 'text-[#38A169]'}`}>
                             {obstacles.length} <span className="text-xs text-[#A0AEC0] font-bold">detected</span>
                          </span>
                       </div>
                    </div>
                    
                    <div className="p-3.5 rounded-xl bg-orange-50 border border-orange-100 flex items-start gap-3">
                       <ShieldAlert className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                       <p className="text-[10px] font-bold text-orange-800 leading-relaxed uppercase tracking-wide">
                          Click map to inject dynamic obstacles. Engine will visualize hazard zones.
                       </p>
                    </div>
                  </div>
                  
                  {/* Playback Controls */}
                  <div className="mt-4 flex items-center justify-center gap-4">
                     <button 
                       onClick={() => setIsPlaying(!isPlaying)}
                       className="w-14 h-14 rounded-full flex items-center justify-center shadow-[0_8px_20px_rgb(0,0,0,0.12)] transition-all hover:scale-105 active:scale-95 text-white relative group"
                       style={{ backgroundColor: activeRouteData?.pathColor }}
                     >
                       {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                       <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                     </button>
                     <button 
                       onClick={() => { setProgress(0); setIsPlaying(true); }}
                       className="w-12 h-12 rounded-full bg-[#F7FAFC] hover:bg-gray-100 text-[#4A5568] flex items-center justify-center shadow-sm transition-all hover:scale-105 active:scale-95 border border-gray-200"
                     >
                       <RotateCcw className="w-5 h-5" />
                     </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Dynamic Map Canvas - Blueprint Style */}
        <div className="flex-1 rounded-3xl p-0 flex flex-col relative min-h-[500px] overflow-hidden bg-[#0F172A] shadow-[inset_0_0_100px_rgba(0,0,0,0.5)] border border-white/10">
           
           {/* Blueprint Grid Background */}
           <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
             <defs>
               <pattern id="blueprintGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                 <rect width="40" height="40" fill="none" stroke="#38BDF8" strokeWidth="0.5"/>
                 <path d="M 40 0 L 0 40" fill="none" stroke="#38BDF8" strokeWidth="0.2" opacity="0.5"/>
               </pattern>
               <pattern id="blueprintGridLarge" width="200" height="200" patternUnits="userSpaceOnUse">
                 <rect width="200" height="200" fill="none" stroke="#38BDF8" strokeWidth="1"/>
               </pattern>
               <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                 <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.15" />
                 <stop offset="100%" stopColor="transparent" stopOpacity="0" />
               </radialGradient>
             </defs>
             <rect width="100%" height="100%" fill="url(#blueprintGrid)" />
             <rect width="100%" height="100%" fill="url(#blueprintGridLarge)" />
             <rect width="100%" height="100%" fill="url(#glow)" />
           </svg>

           {/* Scanning Line Effect */}
           <motion.div 
             className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent opacity-30 blur-[2px] pointer-events-none"
             animate={{ top: ['0%', '100%'] }}
             transition={{ duration: 4, ease: "linear", repeat: Infinity }}
           />

           {/* Map Header */}
           <div className="absolute top-6 left-6 z-30 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#1E293B] shadow-[0_0_15px_rgba(56,189,248,0.2)] flex items-center justify-center border border-[#334155]">
                 <Map className="w-5 h-5 text-[#38BDF8]" />
              </div>
              <div className="bg-[#1E293B]/80 backdrop-blur-md px-5 py-2.5 rounded-xl border border-[#334155] shadow-lg flex items-center gap-3">
                 <span className="w-2.5 h-2.5 rounded-full bg-[#34D399] animate-pulse shadow-[0_0_8px_#34D399]"></span>
                 <span className="text-xs font-black uppercase tracking-widest text-[#F1F5F9] font-mono">Terminal 4 Floorplan</span>
              </div>
           </div>
           
           <svg viewBox="0 0 800 600" className="w-full h-full relative z-10 cursor-crosshair" onClick={handleMapClick}>
             {/* Base Map Structures - Blueprint Neon Style */}
             <g opacity="0.6">
               <rect x="50" y="50" width="700" height="500" rx="40" fill="rgba(15,23,42,0.5)" stroke="#38BDF8" strokeWidth="3" filter="drop-shadow(0 0 8px rgba(56,189,248,0.4))" />
               <rect x="80" y="80" width="640" height="440" rx="20" fill="none" stroke="#64748B" strokeWidth="2" strokeDasharray="10 5" />
             </g>
             
             {/* Internal Rooms / Zones */}
             <g stroke="#38BDF8" strokeWidth="1.5" opacity="0.4" fill="rgba(56,189,248,0.05)">
               <path d="M 50 250 L 300 250 L 300 550" />
               <path d="M 500 50 L 500 400 L 750 400" />
               <circle cx="400" cy="300" r="100" />
               <circle cx="400" cy="300" r="40" strokeDasharray="4 4" fill="none" />
               <rect x="120" y="120" width="100" height="80" rx="10" />
               <rect x="550" y="450" width="120" height="60" rx="10" />
               <rect x="550" y="120" width="80" height="150" rx="10" />
             </g>
             
             {/* Dynamic Nodes (Gates) */}
             <g className="font-mono uppercase text-[10px] font-bold" fill="#94A3B8">
               {/* Gate A */}
               <g transform="translate(100, 500)">
                 <circle r="20" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" filter="drop-shadow(0 0 5px rgba(56,189,248,0.5))" />
                 <circle r="6" fill="#38BDF8" className="animate-pulse" />
                 <text y="35" textAnchor="middle">Gate A</text>
               </g>
               
               {/* Gate B */}
               <g transform="translate(100, 300)">
                 <circle r="20" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" filter="drop-shadow(0 0 5px rgba(56,189,248,0.5))" />
                 <circle r="6" fill="#38BDF8" className="animate-pulse" />
                 <text y="35" textAnchor="middle">Gate B</text>
               </g>

               {/* VIP Exit */}
               <g transform="translate(700, 100)">
                 <circle r="20" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" filter="drop-shadow(0 0 5px rgba(245,158,11,0.5))" />
                 <circle r="6" fill="#F59E0B" className="animate-pulse" />
                 <text y="-30" textAnchor="middle" fill="#FCD34D">VIP Exit</text>
               </g>
             </g>
             
             {/* Injected Obstacles */}
             <AnimatePresence>
                {obstacles.map(obs => (
                  <motion.g 
                     key={obs.id}
                     initial={{ scale: 0, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     exit={{ scale: 0, opacity: 0 }}
                  >
                     <circle cx={obs.x} cy={obs.y} r="40" fill="url(#glow)" opacity="0.5" />
                     <circle cx={obs.x} cy={obs.y} r="25" fill="#EF4444" opacity="0.15" className="animate-ping" />
                     <circle cx={obs.x} cy={obs.y} r="12" fill="#1E293B" stroke="#EF4444" strokeWidth="3" filter="drop-shadow(0 0 8px rgba(239,68,68,0.8))" />
                     <path d={`M ${obs.x - 5} ${obs.y - 5} L ${obs.x + 5} ${obs.y + 5} M ${obs.x + 5} ${obs.y - 5} L ${obs.x - 5} ${obs.y + 5}`} stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
                     <text x={obs.x} y={obs.y + 25} fill="#EF4444" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle" filter="drop-shadow(0 0 2px rgba(0,0,0,0.8))">HAZARD</text>
                  </motion.g>
                ))}
             </AnimatePresence>

             {/* Active Route Path Layer */}
             {activeRoute && (
               <g>
                 <defs>
                   <filter id="pathGlow">
                     <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                     <feMerge>
                       <feMergeNode in="coloredBlur"/>
                       <feMergeNode in="SourceGraphic"/>
                     </feMerge>
                   </filter>
                 </defs>

                 {/* Background Path (Ghost) */}
                 <path 
                    d={getPathDefinition(activeRoute)}
                    fill="none" stroke={activeRouteData?.pathColor} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" 
                    opacity="0.1"
                 />
                 <path 
                    d={getPathDefinition(activeRoute)}
                    fill="none" stroke={activeRouteData?.pathColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                    opacity="0.3" strokeDasharray="4 8"
                 />
                 
                 {/* Animated Progress Path */}
                 <motion.path 
                    d={getPathDefinition(activeRoute)}
                    fill="none" stroke={activeRouteData?.pathColor} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"
                    filter="url(#pathGlow)"
                    initial={{ pathLength: 0 }} 
                    animate={{ pathLength: progress / 100 }} 
                    transition={{ type: "tween", ease: "linear", duration: 0.1 }}
                 />
                 
                 {/* Start Node Pulsing */}
                 <circle cx="100" cy={activeRoute === 'sensory' ? "300" : "500"} r="8" fill={activeRouteData?.pathColor} filter="url(#pathGlow)" />
                 <circle cx="100" cy={activeRoute === 'sensory' ? "300" : "500"} r="20" fill="none" stroke={activeRouteData?.pathColor} strokeWidth="2" className="animate-ping" />
                 
                 {/* End Node Pulsing (appears when complete) */}
                 {progress >= 100 && (
                   <motion.g initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }}>
                     <circle cx="700" cy="100" r="30" fill={activeRouteData?.pathColor} opacity="0.1" className="animate-ping" />
                     <circle cx="700" cy="100" r="10" fill="#1E293B" stroke={activeRouteData?.pathColor} strokeWidth="4" filter="url(#pathGlow)" />
                     <text x="700" y="70" fill={activeRouteData?.pathColor} fontSize="12" fontFamily="monospace" fontWeight="bold" textAnchor="middle" filter="url(#pathGlow)">ARRIVED</text>
                   </motion.g>
                 )}
               </g>
             )}
           </svg>

           {!activeRoute && (
             <div className="absolute inset-0 bg-[#0F172A]/70 backdrop-blur-md flex items-center justify-center z-40 transition-all duration-700">
               <motion.div 
                 initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                 className="bg-[#1E293B]/90 backdrop-blur-xl px-10 py-8 rounded-[2rem] shadow-[0_0_50px_rgba(56,189,248,0.15)] border border-[#334155] flex flex-col items-center gap-4 text-center max-w-sm"
               >
                 <div className="w-16 h-16 rounded-2xl bg-[#0F172A] border border-[#334155] shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] flex items-center justify-center mb-2 relative overflow-hidden">
                    <div className="absolute inset-0 bg-blue-500/20 blur-xl animate-pulse"></div>
                    <Navigation className="w-8 h-8 text-[#38BDF8] relative z-10" />
                 </div>
                 <h4 className="font-display font-black text-2xl text-white tracking-tight">Routing Engine Offline</h4>
                 <p className="text-sm font-bold text-[#94A3B8] leading-relaxed">
                    Select an accessibility profile from the control panel to initiate pathfinding simulation.
                 </p>
               </motion.div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}

