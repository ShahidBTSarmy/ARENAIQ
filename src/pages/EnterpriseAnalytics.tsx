import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart2, TrendingUp, DollarSign, ArrowLeft, Sliders, PieChart, Users, ShoppingBag, Crown, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EnterpriseAnalytics() {
  const [ticketPrice, setTicketPrice] = useState(150);
  const [marketingBudget, setMarketingBudget] = useState(50); // in thousands
  const [vipPrice, setVipPrice] = useState(400);
  const [merchConversion, setMerchConversion] = useState(25); // %

  // Advanced Fake revenue calculation
  const baseDemand = 60000;
  const marketingMultiplier = 1 + (marketingBudget * 0.008);
  const demandFactor = Math.max(0.1, 1 - ((ticketPrice - 100) * 0.003));
  
  const attendance = Math.floor(baseDemand * demandFactor * marketingMultiplier);
  
  const ticketRev = attendance * ticketPrice;
  const vipRev = (attendance * 0.15) * vipPrice; // 15% buy VIP
  const merchRev = (attendance * (merchConversion / 100)) * 55; // average merch spend $55
  const sponsorRev = marketingBudget * 1500; // sponsors match/exceed marketing somewhat
  
  const totalRev = ticketRev + vipRev + merchRev + sponsorRev;
  
  const formattedRevenue = (totalRev / 1000000).toFixed(2);
  const formattedAttendance = (attendance / 1000).toFixed(1);
  const arpu = attendance > 0 ? (totalRev / attendance).toFixed(0) : '0';

  // Generate bar heights dynamically
  const bars = Array.from({ length: 8 }).map((_, i) => {
    // some fake growth curve
    const growth = 1 + (i * 0.1);
    const value = (totalRev / 15000000) * 30 * growth + (Math.sin(i * 1.5) * 10);
    return Math.min(100, Math.max(15, value));
  });

  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-yellow flex items-center justify-center shadow-sm">
            <BarChart2 className="w-5 h-5 text-[#744210]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Enterprise Analytics</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Scenario Planner</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar">
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 min-h-full">
          
          {/* Variables Sidebar */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white/80 backdrop-blur-xl p-6 rounded-3xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-full">
              <div className="flex items-center gap-3 mb-8">
                 <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center">
                    <Sliders className="w-4 h-4 text-indigo-600" />
                 </div>
                 <h3 className="font-display font-black text-xl text-[#2D3748]">Model Inputs</h3>
              </div>
              
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-xs text-[#718096] uppercase tracking-widest">Ticket Price</span>
                    <span className="font-black text-lg text-[#2A4365]">${ticketPrice}</span>
                  </div>
                  <input type="range" min="50" max="300" step="5" value={ticketPrice} onChange={e => setTicketPrice(Number(e.target.value))} className="w-full h-2 bg-[#EDF2F7] rounded-full appearance-none cursor-pointer accent-[#3182CE] shadow-inner" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-xs text-[#718096] uppercase tracking-widest">VIP Pass Price</span>
                    <span className="font-black text-lg text-[#805AD5]">${vipPrice}</span>
                  </div>
                  <input type="range" min="200" max="1000" step="25" value={vipPrice} onChange={e => setVipPrice(Number(e.target.value))} className="w-full h-2 bg-[#EDF2F7] rounded-full appearance-none cursor-pointer accent-[#805AD5] shadow-inner" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-xs text-[#718096] uppercase tracking-widest">Marketing Spend</span>
                    <span className="font-black text-lg text-[#38A169]">${marketingBudget}k</span>
                  </div>
                  <input type="range" min="10" max="200" step="10" value={marketingBudget} onChange={e => setMarketingBudget(Number(e.target.value))} className="w-full h-2 bg-[#EDF2F7] rounded-full appearance-none cursor-pointer accent-[#38A169] shadow-inner" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-xs text-[#718096] uppercase tracking-widest">Merch Conversion</span>
                    <span className="font-black text-lg text-[#DD6B20]">{merchConversion}%</span>
                  </div>
                  <input type="range" min="5" max="60" step="5" value={merchConversion} onChange={e => setMerchConversion(Number(e.target.value))} className="w-full h-2 bg-[#EDF2F7] rounded-full appearance-none cursor-pointer accent-[#DD6B20] shadow-inner" />
                </div>
              </div>
            </div>
          </div>

          {/* Main Dashboard Area */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            
            {/* Top Metrics Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div key={formattedRevenue} initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="clay-card p-6 flex items-start gap-4 rounded-3xl">
                 <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center shrink-0 shadow-sm border border-emerald-200">
                    <DollarSign className="w-6 h-6 text-emerald-600" />
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-[#718096] uppercase tracking-widest mb-1">Projected Revenue</p>
                    <h3 className="text-3xl font-display font-black text-[#22543D]">${formattedRevenue}M</h3>
                 </div>
              </motion.div>
              
              <motion.div key={formattedAttendance} initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="clay-card p-6 flex items-start gap-4 rounded-3xl">
                 <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center shrink-0 shadow-sm border border-blue-200">
                    <Users className="w-6 h-6 text-blue-600" />
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-[#718096] uppercase tracking-widest mb-1">Est. Attendance</p>
                    <h3 className="text-3xl font-display font-black text-[#2A4365]">{formattedAttendance}k</h3>
                 </div>
              </motion.div>
              
              <motion.div key={arpu} initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="clay-card p-6 flex items-start gap-4 rounded-3xl">
                 <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center shrink-0 shadow-sm border border-purple-200">
                    <TrendingUp className="w-6 h-6 text-purple-600" />
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-[#718096] uppercase tracking-widest mb-1">Avg Rev Per User</p>
                    <h3 className="text-3xl font-display font-black text-[#44337A]">${arpu}</h3>
                 </div>
              </motion.div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-[400px]">
               
               {/* Bar Chart */}
               <div className="clay-card p-6 flex flex-col relative overflow-hidden group rounded-3xl">
                  <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                    <BarChart2 className="w-32 h-32" />
                  </div>
                  <h3 className="font-display font-black text-xl text-[#2D3748] mb-2 relative z-10">Revenue Timeline</h3>
                  <p className="text-xs font-bold text-[#718096] mb-8 relative z-10">Quarterly projections based on selected model.</p>
                  
                  <div className="flex-1 flex items-end justify-between gap-3 pt-6 px-2 relative z-10">
                    {bars.map((height, i) => (
                      <div key={i} className="w-full flex flex-col items-center gap-3">
                        <motion.div 
                          initial={{ height: 0 }} 
                          animate={{ height: `${height}%` }} 
                          transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                          className={`w-full rounded-t-xl shadow-inner border-t border-white/50 relative group-hover:opacity-80 transition-opacity hover:!opacity-100 cursor-pointer ${
                            height > 80 ? 'bg-gradient-to-t from-[#38A169] to-[#48BB78]' : 
                            height > 50 ? 'bg-gradient-to-t from-[#3182CE] to-[#4299E1]' : 
                            'bg-gradient-to-t from-[#805AD5] to-[#9F7AEA]'
                          }`}
                        >
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg pointer-events-none">
                             {Math.round(height)}%
                          </div>
                        </motion.div>
                        <span className="text-[10px] sm:text-xs font-bold text-[#718096]">Q{i+1}</span>
                      </div>
                    ))}
                  </div>
               </div>
               
               {/* Revenue Breakdown */}
               <div className="clay-card p-6 flex flex-col relative overflow-hidden rounded-3xl">
                  <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                    <PieChart className="w-32 h-32" />
                  </div>
                  <h3 className="font-display font-black text-xl text-[#2D3748] mb-2 relative z-10">Revenue Streams</h3>
                  <p className="text-xs font-bold text-[#718096] mb-8 relative z-10">Capital distribution analysis.</p>
                  
                  <div className="flex-1 flex flex-col justify-center gap-4 relative z-10">
                     {[
                       { label: 'General Admission', value: ticketRev, color: 'bg-[#4299E1]', icon: Users },
                       { label: 'VIP Experiences', value: vipRev, color: 'bg-[#9F7AEA]', icon: Crown },
                       { label: 'Merchandise', value: merchRev, color: 'bg-[#ED8936]', icon: ShoppingBag },
                       { label: 'Sponsorships', value: sponsorRev, color: 'bg-[#48BB78]', icon: Zap },
                     ].sort((a, b) => b.value - a.value).map((item, i) => {
                       const percentage = totalRev > 0 ? ((item.value / totalRev) * 100).toFixed(1) : '0.0';
                       const Icon = item.icon;
                       return (
                         <div key={i} className="flex items-center gap-4 bg-white/40 p-3 rounded-2xl hover:bg-white/60 transition-colors border border-white/50">
                            <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center text-white shadow-sm shrink-0 border border-white/20`}>
                               <Icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                               <div className="flex justify-between items-center mb-1.5">
                                  <span className="font-bold text-sm text-[#2D3748]">{item.label}</span>
                                  <span className="font-black text-sm text-[#4A5568]">{percentage}%</span>
                               </div>
                               <div className="w-full h-2 bg-[#EDF2F7] rounded-full overflow-hidden shadow-inner">
                                  <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${percentage}%` }}
                                    transition={{ type: "spring", delay: i * 0.1 }}
                                    className={`h-full ${item.color}`}
                                  />
                               </div>
                            </div>
                         </div>
                       )
                     })}
                  </div>
               </div>

            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
