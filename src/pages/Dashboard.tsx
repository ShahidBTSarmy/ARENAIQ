import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, ReferenceLine, Cell
} from 'recharts';
import { 
  Terminal, Activity, Users, AlertTriangle, Car, CloudRain, Leaf, 
  BrainCircuit, ShieldAlert, Cpu, Network, Zap, Clock, Bell, ChevronRight, Menu, X, ArrowLeft
} from 'lucide-react';

const crowdData = [
  { time: '10:00', density: 30, expected: 25 },
  { time: '11:00', density: 45, expected: 40 },
  { time: '12:00', density: 70, expected: 65 },
  { time: '13:00', density: 85, expected: 80 },
  { time: '14:00', density: 92, expected: 85 },
  { time: '15:00', density: 75, expected: 70 },
  { time: '16:00', density: 50, expected: 55 },
];

const trafficData = [
  { zone: 'North Gate', vehicles: 450, capacity: 500, color: '#90CDF4' },
  { zone: 'South Gate', vehicles: 380, capacity: 400, color: '#FBB6CE' },
  { zone: 'East Pkg', vehicles: 890, capacity: 1000, color: '#9AE6B4' },
  { zone: 'West Pkg', vehicles: 210, capacity: 600, color: '#FAF089' },
];

const aiRecommendations = [
  { id: 1, type: 'critical', msg: 'Reroute Sector 4 traffic: Crowd density > 92%.', time: 'LIVE', icon: <Users className="w-5 h-5 text-[#702459]" />, colorClass: 'clay-pink' },
  { id: 2, type: 'warning', msg: 'HVAC anomaly in VIP Lounge. Adjusting sync.', time: '-2m', icon: <Zap className="w-5 h-5 text-[#744210]" />, colorClass: 'clay-yellow' },
  { id: 3, type: 'info', msg: 'Volunteer shift changeover in 15 min.', time: '-15m', icon: <Cpu className="w-5 h-5 text-[#2A4365]" />, colorClass: 'clay-blue' },
  { id: 4, type: 'success', msg: 'Carbon score optimal. Solar arrays at 98%.', time: '-45m', icon: <Leaf className="w-5 h-5 text-[#22543D]" />, colorClass: 'clay-green' },
];

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const kpiCards = [
    { label: "VISITORS", value: "84,291", trend: "+12%", color: "clay-blue", icon: Users },
    { label: "DENSITY", value: "92%", trend: "CRITICAL", color: "clay-pink", icon: Activity },
    { label: "INCIDENTS", value: "3", trend: "-2", color: "clay-yellow", icon: ShieldAlert },
    { label: "PARKING", value: "85%", trend: "FILLING", color: "clay-purple", icon: Car },
    { label: "WEATHER", value: "24°C", trend: "CLEAR", color: "clay-blue", icon: CloudRain },
    { label: "CARBON", value: "98/100", trend: "OPTIMAL", color: "clay-green", icon: Leaf },
  ];

  return (
    <div className="h-full flex relative bg-[#E0E5EC] text-[#2D3748] font-sans">
      
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }} transition={{ duration: 20, repeat: Infinity }} className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-gradient-to-br from-[#90CDF4]/40 to-transparent blur-3xl" />
        <motion.div animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }} transition={{ duration: 25, repeat: Infinity }} className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-tl from-[#FBB6CE]/40 to-transparent blur-3xl" />
      </div>

      {/* Main Content */}
      <div className="flex-1 h-full overflow-hidden flex flex-col relative z-10">
        
        {/* Header */}
        <header className="h-16 md:h-20 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-30">
          <div className="flex items-center gap-4 ml-10 md:ml-0">
            <motion.div 
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              className="flex items-center gap-3 clay-card px-4 py-2"
            >
              <div className="w-3 h-3 rounded-full bg-[#38A169] animate-bounce"></div>
              <span className="text-xs font-bold text-[#22543D] tracking-wide">SYSTEM LIVE</span>
            </motion.div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-2 text-sm font-bold text-[#4A5568] clay-card px-4 py-2">
              <Clock className="w-4 h-4 text-[#7F9CF5]" />
              <span>{currentTime.toLocaleTimeString('en-US', { hour12: false })}</span>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3 clay-card px-4 py-2 cursor-pointer">
              <div className="w-8 h-8 rounded-full clay-purple flex items-center justify-center">
                <span className="text-white font-bold text-xs">EA</span>
              </div>
              <span className="text-sm font-bold text-[#44337A] hidden sm:block">EXEC_ADMIN</span>
            </motion.div>
          </div>
        </header>

        {/* Dashboard Canvas */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-8 custom-scrollbar">
          
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl md:text-5xl font-display font-black text-[#2D3748] tracking-tight">Overview</h1>
              <p className="text-[#718096] font-medium mt-1 text-lg">Arena Operations Command</p>
            </div>
          </div>

          {/* Top KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {kpiCards.map((kpi, i) => (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 12, delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                key={i}
                className="clay-card p-5 relative overflow-hidden group cursor-pointer flex flex-col justify-between h-40"
                role="button"
                tabIndex={0}
                aria-label={`${kpi.label} KPI: ${kpi.value}, Trend: ${kpi.trend}`}
              >
                <div className="flex justify-between items-start">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${kpi.color} mb-2`}>
                    <kpi.icon className="w-5 h-5" />
                  </div>
                  <div className="bg-white/50 px-2 py-1 rounded-xl text-[10px] font-bold text-[#4A5568]">
                    {kpi.trend}
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-display font-black text-[#2D3748] tracking-tighter">{kpi.value}</div>
                  <span className="text-xs text-[#718096] font-bold tracking-widest uppercase">{kpi.label}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            
            {/* Main Chart Area */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
              className="xl:col-span-2 clay-card p-6 md:p-8 flex flex-col h-[450px]"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                  <h3 className="text-xl font-display font-black text-[#2D3748]">Crowd Density Analysis</h3>
                  <p className="text-sm font-medium text-[#718096]">Sectors 1-12 Aggregated Volume</p>
                </div>
                <div className="flex gap-4 bg-white/40 px-4 py-2 rounded-2xl">
                  <span className="flex items-center gap-2 text-xs font-bold text-[#2A4365]"><div className="w-3 h-3 rounded-full bg-[#90CDF4]"></div> ACTUAL</span>
                  <span className="flex items-center gap-2 text-xs font-bold text-[#4A5568]"><div className="w-3 h-3 rounded-full bg-[#CBD5E0]"></div> PREDICTED</span>
                </div>
              </div>
              
              <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={crowdData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorDensity" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#90CDF4" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#90CDF4" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E0" vertical={false} />
                    <XAxis dataKey="time" stroke="#718096" tick={{ fill: '#718096', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} dy={10} />
                    <YAxis stroke="#718096" tick={{ fill: '#718096', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} dx={-10} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#E0E5EC', borderRadius: '16px', border: 'none', boxShadow: '10px 10px 20px #BEC3C9, -10px -10px 20px #FFFFFF', color: '#2D3748', fontWeight: 'bold' }}
                      itemStyle={{ color: '#2A4365' }}
                    />
                    <ReferenceLine y={90} stroke="#FBB6CE" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'CRITICAL', fill: '#702459', fontSize: 12, fontWeight: 'bold' }} />
                    <Area type="monotone" dataKey="expected" stroke="#A0AEC0" strokeWidth={3} fill="none" strokeDasharray="5 5" />
                    <Area type="monotone" dataKey="density" stroke="#3182CE" strokeWidth={4} fillOpacity={1} fill="url(#colorDensity)" activeDot={{ r: 8, fill: '#90CDF4', stroke: '#fff', strokeWidth: 3 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* AI Recommendations */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
              className="clay-card p-6 md:p-8 flex flex-col h-[450px]"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full clay-yellow flex items-center justify-center">
                    <BrainCircuit className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-display font-black text-[#2D3748]">AI Insights</h3>
                </div>
                <div className="bg-[#FAF089] text-[#744210] px-3 py-1 rounded-full text-xs font-black shadow-sm">4 NEW</div>
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                {aiRecommendations.map((rec, i) => (
                  <motion.div 
                    key={rec.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-3xl ${rec.colorClass} flex flex-col gap-2 cursor-pointer`}
                    role="button"
                    tabIndex={0}
                    aria-label={`View details for recommendation: ${rec.msg}`}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="bg-white/50 p-1.5 rounded-full">
                          {rec.icon}
                        </div>
                        <span className="text-xs font-black opacity-70">{rec.time}</span>
                      </div>
                      <button aria-label="Take action" className="text-[10px] font-black bg-white/40 px-3 py-1.5 rounded-full hover:bg-white/60 transition-colors uppercase tracking-widest">
                        Action
                      </button>
                    </div>
                    <p className="text-sm font-bold leading-snug">
                      {rec.msg}
                    </p>
                  </motion.div>
                ))}
              </div>
              
            </motion.div>
          </div>

          {/* Lower Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 pb-10">
            
            {/* Traffic Control */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.6 }}
              className="clay-card p-6 md:p-8 h-[380px] flex flex-col"
            >
               <div className="flex items-center gap-3 mb-6">
                 <div className="w-10 h-10 rounded-full clay-blue flex items-center justify-center">
                   <Network className="w-5 h-5" />
                 </div>
                 <div>
                   <h3 className="text-xl font-display font-black text-[#2D3748]">Traffic Flow</h3>
                   <p className="text-sm font-medium text-[#718096]">Vehicles per hour by zone</p>
                 </div>
              </div>
              <div className="flex-1 w-full mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trafficData} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E0" horizontal={false} />
                    <XAxis type="number" stroke="#718096" tick={{ fill: '#718096', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} />
                    <YAxis dataKey="zone" type="category" stroke="#4A5568" tick={{ fill: '#4A5568', fontSize: 12, fontWeight: 700 }} axisLine={false} tickLine={false} width={90} />
                    <Tooltip 
                      cursor={{ fill: 'rgba(255,255,255,0.4)' }}
                      contentStyle={{ backgroundColor: '#E0E5EC', borderRadius: '16px', border: 'none', boxShadow: '5px 5px 15px #BEC3C9', color: '#2D3748', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="capacity" fill="#CBD5E0" radius={[0, 10, 10, 0]} barSize={16} />
                    <Bar dataKey="vehicles" radius={[0, 10, 10, 0]} barSize={16}>
                      {trafficData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Sector Heatmap Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.7 }}
              className="clay-card p-6 md:p-8 h-[380px] flex flex-col"
            >
               <div className="flex items-center gap-3 mb-6">
                 <div className="w-10 h-10 rounded-full clay-pink flex items-center justify-center">
                   <Activity className="w-5 h-5" />
                 </div>
                 <div>
                   <h3 className="text-xl font-display font-black text-[#2D3748]">Sector Status</h3>
                   <p className="text-sm font-medium text-[#718096]">Live area condition monitor</p>
                 </div>
              </div>
              
              <div className="flex-1 grid grid-cols-4 grid-rows-3 gap-3 md:gap-4">
                {Array.from({ length: 12 }).map((_, i) => {
                  const isHot = i === 4 || i === 5 || i === 9;
                  const isWarm = i === 1 || i === 6 || i === 10;
                  
                  let colorClass = 'clay-card';
                  let textColor = 'text-[#718096]';
                  
                  if (isHot) {
                    colorClass = 'clay-pink';
                    textColor = 'text-[#702459]';
                  } else if (isWarm) {
                    colorClass = 'clay-yellow';
                    textColor = 'text-[#744210]';
                  }

                  return (
                    <motion.div 
                      key={i}
                      whileHover={{ scale: 1.05, rotate: isHot ? [-2, 2, -2, 0] : 0 }}
                      whileTap={{ scale: 0.95 }}
                      animate={isHot ? { y: [0, -4, 0] } : {}}
                      transition={isHot ? { duration: 2, repeat: Infinity } : {}}
                      className={`${colorClass} flex flex-col items-center justify-center rounded-2xl cursor-pointer`}
                      role="button"
                      tabIndex={0}
                      aria-label={`Sector ${i+1} status: ${isHot ? 'Critical' : isWarm ? 'Warning' : 'Normal'}`}
                    >
                      <span className={`text-xs md:text-sm font-black ${textColor}`}>SEC {i+1}</span>
                      {isHot && <div className="w-2 h-2 rounded-full bg-[#D53F8C] mt-1 animate-ping"></div>}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </div>
  );
}
