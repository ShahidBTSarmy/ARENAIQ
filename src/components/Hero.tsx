import { motion } from 'motion/react';
import { ArrowRight, Zap, Crosshair, Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [density, setDensity] = useState(94.2);

  useEffect(() => {
    const interval = setInterval(() => {
       setDensity(prev => {
          const jitter = (Math.random() * 0.4) - 0.2;
          return Number((prev + jitter).toFixed(1));
       });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden pt-32 pb-20 px-6">
      {/* Top Content */}
      <div className="container mx-auto relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-6 py-3 clay-yellow mb-8"
        >
          <Zap className="w-5 h-5 text-[#744210] fill-current" />
          <span className="text-sm font-black uppercase tracking-widest text-[#744210]">ArenaIQ v2.0 // FW26</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-[120px] font-display font-black tracking-tighter mb-6 leading-[0.85] text-[#2D3748] uppercase"
        >
          THE AI OS <br className="hidden md:block" />
          <span className="text-clay-accent">FOR TOURNAMENTS</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-xl md:text-2xl text-[#4A5568] font-bold max-w-4xl mx-auto mb-10 clay-card p-6"
        >
          A unified GenAI-enabled platform optimizing Crowd Management, Volunteer Coordination, Accessibility, Smart Transport, and real-time Emergency Response.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button aria-label="Deploy ArenaIQ" className="clay-btn text-lg w-full sm:w-auto">
            Deploy Operations <ArrowRight className="w-6 h-6" />
          </button>
          <button aria-label="View Architecture" className="clay-btn clay-blue text-lg w-full sm:w-auto">
            View Capabilities
          </button>
        </motion.div>
      </div>

      {/* MASSIVE AI STADIUM VISUAL WITH ANIMATIONS */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        className="w-full max-w-[1400px] mt-16 mx-auto relative h-[50vh] md:h-[65vh] clay-card overflow-hidden p-2"
      >
        <div className="relative w-full h-full rounded-[24px] overflow-hidden">
           {/* Stadium Image Background */}
           <div
             className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
             style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1577223625816-7546f13df25d?q=80&w=2560&auto=format&fit=crop)' }}
           />

           {/* UI Overlays on the Image (Heads up display) */}
           <div className="absolute top-6 left-6 z-30 flex flex-col gap-4">
              <div className="clay-pink px-4 py-2 font-bold text-sm uppercase flex items-center gap-3">
                 <div className="w-3 h-3 rounded-full bg-white animate-pulse" />
                 Live Feed: Sector 4A
              </div>
              <div className="clay-card px-4 py-3 font-bold text-sm uppercase inline-block w-48 bg-white/40 backdrop-blur-md">
                 <div className="text-gray-600 mb-1">Crowd Density</div>
                 <div className="text-3xl font-display font-black text-clay-accent">{density}%</div>
              </div>
           </div>

           <div className="absolute bottom-6 right-6 z-30 flex flex-col gap-4 items-end hidden md:flex">
              <div className="clay-green px-4 py-3 font-bold text-sm uppercase text-right">
                 <div className="mb-1 flex items-center justify-end gap-2"><Cpu className="w-4 h-4"/> System Status</div>
                 <div className="text-2xl font-display font-black">OPTIMAL</div>
              </div>
           </div>

           {/* Animated Tracking Boxes (simulating computer vision) - Soft frosted glass style */}
           <motion.div
              animate={{ x: [0, 150, 80, 0], y: [0, 80, -40, 0] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[35%] left-[25%] w-32 h-32 border-4 border-white/50 rounded-3xl bg-white/10 backdrop-blur-sm z-20 shadow-lg"
           >
              <div className="absolute -top-10 -left-4 clay-yellow text-xs font-bold px-3 py-1">ID: 4829</div>
              <Crosshair className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-80 w-12 h-12" />
           </motion.div>

           <motion.div
              animate={{ x: [0, -100, -50, 0], y: [0, -50, 60, 0] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-[55%] right-[20%] w-40 h-24 border-4 border-white/50 rounded-3xl bg-white/10 backdrop-blur-sm z-20 shadow-lg"
           >
              <div className="absolute -top-10 -left-4 clay-pink text-xs font-bold px-3 py-1">THREAT: 0%</div>
           </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="w-full max-w-[1400px] mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
      >
        {[
          { label: "Latency", value: "14ms", color: "clay-green" },
          { label: "Active Nodes", value: "12,842", color: "clay-pink" },
          { label: "Energy Saved", value: "32%", color: "clay-yellow" },
          { label: "Uptime", value: "99.999%", color: "clay-blue" }
        ].map((stat, i) => (
          <div key={i} className={`${stat.color} p-6 flex flex-col items-center`}>
            <span className="text-4xl md:text-5xl font-display font-black">{stat.value}</span>
            <span className="text-sm font-bold mt-2 uppercase tracking-widest text-center opacity-80">{stat.label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
